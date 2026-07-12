import { Link } from "react-router";

const baseClasses =
  "text-sm px-4 py-2 font-medium rounded-lg transition flex gap-2 items-center justify-center cursor-pointer w-fit";

const variants = {
  primary: "bg-primary-mid text-white hover:opacity-90",
  accent: "bg-accent text-white hover:opacity-90",
  outline:
    "bg-white border border-muted text-dark hover:bg-muted hover:border-muted",
  neutral:
    "bg-muted border border-muted text-dark hover:bg-muted hover:border-muted",
};

export default function Button({
  children,
  variant = "primary",
  link,
  external = false,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  variant?: "primary" | "accent" | "outline" | "neutral";
  link?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const classes = `${baseClasses} ${variants[variant]} ${className}`;

  if (link) {
    const isExternalLink =
      link.startsWith("http://") ||
      link.startsWith("https://") ||
      link.startsWith("mailto:") ||
      link.startsWith("tel:");

    return isExternalLink ? (
      <a
        href={link}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    ) : (
      <Link to={link} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
