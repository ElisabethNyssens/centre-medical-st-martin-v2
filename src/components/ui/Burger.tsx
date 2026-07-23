export default function Burger({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="lg:hidden relative flex h-10 w-10 items-center justify-center"
      aria-label="Menu"
    >
      <div className="relative h-5 w-6">
        <span
          className={`absolute left-0 h-0.5 w-6 rounded-full bg-dark transition-all duration-300 ease-in-out
            ${isOpen ? "top-2 rotate-45" : "top-0"}`}
        />
        <span
          className={`absolute left-0 top-2 h-0.5 w-6 rounded-full bg-dark transition-all duration-200 ease-in-out
            ${isOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"}`}
        />
        <span
          className={`absolute left-0 h-0.5 w-6 rounded-full bg-dark transition-all duration-300 ease-in-out
            ${isOpen ? "top-2 -rotate-45" : "top-4"}`}
        />
      </div>
    </button>
  );
}
