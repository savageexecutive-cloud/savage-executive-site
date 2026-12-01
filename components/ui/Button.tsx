import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "dark" | "text";
  external?: boolean;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 transition-colors duration-300";

  const variants = {
    primary: "px-8 py-4 border border-gold/70 text-gold-light hover:bg-bone hover:border-bone hover:text-primary",
    outline:
      "px-7 py-3.5 border border-border-light text-bone hover:border-gold hover:text-gold-light",
    dark: "px-7 py-3.5 bg-primary text-bone hover:bg-primary-light",
    text: "arrow-link",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  const arrow = null;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
        {arrow}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {arrow}
    </Link>
  );
}
