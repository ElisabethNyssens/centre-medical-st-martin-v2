import Container from "@/components/layout/Container";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Section({ children, className = "" }: ContainerProps) {
  return (
    <Container className={`py-4 lg:py-18 ${className}`}>{children}</Container>
  );
}
