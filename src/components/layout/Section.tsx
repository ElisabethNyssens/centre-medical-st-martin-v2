import Container from "@/components/layout/Container";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Section({ children, className = "" }: ContainerProps) {
  return (
    <Container
      className={`py-4 lg:py-14 lg:min-h-[calc(100vh-76.5px)] ${className}`}
    >
      {children}
    </Container>
  );
}
