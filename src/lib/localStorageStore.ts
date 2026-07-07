export function createLocalStorageStore<T>(key: string, defaultValue: T) {
  let cache = defaultValue;
  let hydrated = false;
  const listeners = new Set<() => void>();

  function read(): T {
    if (typeof window === "undefined") return defaultValue;
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : defaultValue;
    } catch {
      return defaultValue;
    }
  }

  function getSnapshot(): T {
    if (!hydrated) {
      cache = read();
      hydrated = true;
    }
    return cache;
  }

  function getServerSnapshot(): T {
    return defaultValue;
  }

  function subscribe(callback: () => void) {
    listeners.add(callback);
    function handleStorage(event: StorageEvent) {
      if (event.key === key) {
        hydrated = false;
        callback();
      }
    }
    window.addEventListener("storage", handleStorage);
    return () => {
      listeners.delete(callback);
      window.removeEventListener("storage", handleStorage);
    };
  }

  function set(value: T) {
    cache = value;
    hydrated = true;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage failures (e.g. private browsing)
    }
    listeners.forEach((listener) => listener());
  }

  return { getSnapshot, getServerSnapshot, subscribe, set };
}
