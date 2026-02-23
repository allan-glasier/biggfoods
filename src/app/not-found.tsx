import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-charcoal-950 pt-20">
      <Container className="text-center">
        <h1 className="font-display text-8xl text-amber sm:text-9xl">404</h1>
        <p className="mt-4 font-display text-2xl text-charcoal-200 sm:text-3xl">
          Nothin&apos; here but smoke
        </p>
        <p className="mt-2 text-charcoal-400">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8">
          <Button href="/" variant="primary" size="lg">
            Back to Home
          </Button>
        </div>
      </Container>
    </section>
  );
}
