import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/Sheet";

export const metadata: Metadata = {
  title: "Welcome to The Briefing",
  description: "Your subscription is confirmed. Here is The Monday Hour.",
  robots: { index: false, follow: true },
};

export default function WelcomePage() {
  return (
    <section className="pt-36 pb-24">
      <div className="wrap grid lg:grid-cols-2 gap-x-20 gap-y-10 items-center">
        <div className="relative z-10">
          <h1 className="display-xl text-bone">
            You&rsquo;re <em className="text-gold-light">in.</em>
          </h1>
          <p className="lede mt-7 max-w-md">
            The Briefing starts the next Monday. Until then, print The Monday
            Hour and keep it on your desk.
          </p>
          <div className="mt-9">
            <Button href="/the-monday-hour.pdf" external>
              Open The Monday Hour
            </Button>
          </div>
          <p className="mt-10 text-ash">
            Came for the five disciplines?{" "}
            <a href="/the-savage-advantage-playbook.pdf" className="arrow-link">
              Open The Savage Advantage Playbook
            </a>
          </p>
        </div>
        <Sheet />
      </div>
    </section>
  );
}
