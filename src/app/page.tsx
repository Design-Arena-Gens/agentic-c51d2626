import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <section className="text-center">
      <h1 className="text-4xl font-bold mt-20">
        Track Progress, Achieve Goals
      </h1>
      <p className="text-lg text-muted-foreground mt-4">
        A flexible platform for coaches, therapists, and teachers to help their
        clients succeed.
      </p>
      <div className="mt-8">
        <Link href="/signup">
          <Button size="lg">Get Started</Button>
        </Link>
      </div>
    </section>
  );
}
