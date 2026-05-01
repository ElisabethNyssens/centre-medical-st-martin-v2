import { Link } from "react-router";

const baseClasses =
  "text-sm px-5 py-3 font-medium rounded-lg transition flex gap-2 items-center justify-center";
const variants = {
  primary: "bg-primary text-white hover:opacity-90",
  accent: "bg-accent text-white hover:opacity-90",
  outline: "bg-white border border-muted text-dark hover:bg-muted",
};

export default function Button({
  children,
  variant = "primary",
  link,
}: {
  children: React.ReactNode;
  variant?: "primary" | "accent" | "outline";
  link?: string;
}) {
  return link ? (
    <Link to={link} className={`${baseClasses} ${variants[variant]}`}>
      {children}
    </Link>
  ) : (
    <button className={`${baseClasses} ${variants[variant]}`}>
      {children}
    </button>
  );
}
