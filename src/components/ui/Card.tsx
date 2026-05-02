export default function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-white rounded-lg border border-muted p-4 ${className || ""}`}
    >
      {children}
    </div>
  );
}
