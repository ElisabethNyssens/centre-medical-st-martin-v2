export default function Badge({
  children,
  className,
  variant = "primary",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "accent";
}) {
  return (
    <span
      className={`${variant === "primary" ? "bg-primary-light text-primary" : "bg-accent-light text-accent"} uppercase font-bold rounded-full px-3 py-1 text-xs ${className || ""}`}
    >
      {children}
    </span>
  );
}
