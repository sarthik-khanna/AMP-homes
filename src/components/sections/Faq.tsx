import { Plus } from "lucide-react";
import { FAQS } from "@/lib/content";
import { JsonLd } from "@/components/seo/JsonLd";

/** Native <details> accordion — accessible and works without JavaScript. */
export function Faq() {
  return (
    <>
      <div className="border-t border-ink/10">
        {FAQS.map((item) => (
          <details key={item.q} className="group border-b border-ink/10">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 [&::-webkit-details-marker]:hidden">
              <span className="font-display text-2xl sm:text-3xl">{item.q}</span>
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/15 transition-all duration-500 ease-luxe group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-bone">
                <Plus aria-hidden className="size-4" />
              </span>
            </summary>
            <p className="max-w-2xl pb-8 leading-relaxed text-ink/65">{item.a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </>
  );
}
