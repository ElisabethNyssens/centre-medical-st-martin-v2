import { Link } from "react-router";

const baseClasses =
  "text-sm px-4 py-2 font-medium rounded-lg transition flex gap-2 items-center justify-center cursor-pointer";
const variants = {
  primary: "bg-primary-mid text-white hover:opacity-90",
  accent: "bg-accent text-white hover:opacity-90",
  outline:
    "bg-white border border-muted text-dark hover:bg-muted/70 hover:border-muted/70",
  neutral:
    "bg-muted border border-muted text-dark hover:bg-muted/70 hover:border-muted/70",
};

export default function Button({
  children,
  variant = "primary",
  link,
  external = false,
  onClick,
}: {
  children: React.ReactNode;
  variant?: "primary" | "accent" | "outline" | "neutral";
  link?: string;
  external?: boolean;
  onClick?: () => void;
}) {
  return link ? (
    <Link
      to={link}
      className={`${baseClasses} ${variants[variant]}`}
      target={link && external ? "_blank" : undefined}
    >
      {children}
    </Link>
  ) : (
    <button
      type="button"
      className={`${baseClasses} ${variants[variant]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
