const baseClasses = "rounded-xl";
const variants = {
  muted: "bg-muted/60",
  accent: "bg-accent-light border border-accent-mid",
  default: "bg-white border border-muted",
};
const sizes = {
  default: "p-4",
  large: "p-6",
};

export default function Card({
  children,
  className,
  variant = "default",
  size = "default",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "muted" | "accent";
  size?: "default" | "large";
}) {
  return (
    <div
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className || ""}`}
    >
      {children}
    </div>
  );
}
