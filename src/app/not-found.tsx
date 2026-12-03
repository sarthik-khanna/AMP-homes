import Image from "next/image";
import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden bg-ink text-bone">
      <Image src="/images/site/framing.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20" />
      <div className="container-luxe pt-32">
        <p className="eyebrow mb-6 text-bronze-light">Error 404</p>
        <h1 className="max-w-3xl text-6xl leading-[0.95] sm:text-8xl">
          This page is still <em className="text-bronze-light">under construction.</em>
        </h1>
        <p className="mt-8 max-w-lg text-lg text-bone/70">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has moved. Let&rsquo;s get you back on solid ground.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <LinkButton href="/" variant="light">
            Back to home
          </LinkButton>
          <LinkButton href="/contact" variant="ghost-light">
            Contact us
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
