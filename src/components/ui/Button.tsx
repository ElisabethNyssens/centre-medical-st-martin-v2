import { Link } from "react-router";

const baseClasses =
  "text-sm px-4 py-2 font-medium rounded-lg transition flex gap-2 items-center justify-center";
const variants = {
  primary: "bg-primary-mid text-white hover:opacity-90",
  accent: "bg-accent text-white hover:opacity-90",
  outline: "bg-white border border-muted text-dark hover:bg-muted",
};

export default function Button({
  children,
  variant = "primary",
  link,
  external = false,
}: {
  children: React.ReactNode;
  variant?: "primary" | "accent" | "outline";
  link?: string;
  external?: boolean;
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
    <button className={`${baseClasses} ${variants[variant]}`}>
      {children}
    </button>
  );
}
