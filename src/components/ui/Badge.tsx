const baseClasses = "uppercase font-bold rounded-full px-3 py-1 text-xs";
const variants = {
  primary: "bg-primary-light text-primary",
  accent: "bg-accent-light text-accent",
  neutral: "bg-muted text-dark",
};

export default function Badge({
  children,
  className,
  variant = "primary",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "accent" | "neutral";
}) {
  return (
    <span className={`${variants[variant]} ${baseClasses} ${className || ""}`}>
      {children}
    </span>
  );
}
