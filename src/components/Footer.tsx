const links = [
  { href: "#about", label: "درباره ما" },
  { href: "#contact", label: "تماس با ما" },
  { href: "#terms", label: "قوانین" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border/80 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center sm:flex-row sm:justify-between sm:text-start">
        <p className="font-mono text-sm text-muted">
          <span dir="ltr">
            Open<span className="text-primary">Code</span>
          </span>{" "}
          &mdash; یادگیری برنامه‌نویسی، رایگان برای همه.
        </p>
        <ul className="flex items-center gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-foreground/70 transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted">
          &copy; {new Date().getFullYear()} OpenCode. تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
