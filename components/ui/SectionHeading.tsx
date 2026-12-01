type SectionHeadingProps = {
  children: React.ReactNode;
  subtitle?: string;
  className?: string;
  align?: "center" | "left";
};

export function SectionHeading({
  children,
  subtitle,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <h2 className="display-lg text-bone">{children}</h2>
      {subtitle && <p className="lede mt-6">{subtitle}</p>}
    </div>
  );
}
