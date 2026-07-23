import logo from "@/assets/logo.png";
import clsx from "clsx";
import { Link } from "react-router";

type LogoProps = {
  variant?: "default" | "footer";
};

export default function Logo({ variant = "default" }: LogoProps) {
  return (
    <div>
      <Link to="/" className=" flex flex-row gap-3 items-center">
        <img
          src={logo}
          alt="Logo Centre Médical Saint-Martin"
          className={clsx(
            "w-auto",
            variant === "default" ? "h-10 md:h-12" : "h-10",
          )}
        />
        <div className="flex flex-col items-start">
          <span
            className={clsx(
              "font-heading font-bold text-dark",
              variant === "default" ? "text-xl" : "text-lg",
            )}
          >
            {variant === "default"
              ? "Centre Médical"
              : "Centre Médical Saint-Martin"}
          </span>
          <span
            className={clsx(
              "uppercase text-xs mb-1",
              variant === "footer" && "tracking-wide",
            )}
          >
            {variant === "default"
              ? "Saint-Martin"
              : "Marcinelle • Depuis 2020"}
          </span>
        </div>
      </Link>
    </div>
  );
}
