import { HomeDesignPage } from "@/components/sections/HomeDesignPage";
import { DESIGNS } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Double Storey Home Designs",
  description:
    "Explore double storey home designs by AMP Custom Homes — contemporary, Hamptons and classic facades customised to suit your block and lifestyle.",
  path: "/double-story",
  image: DESIGNS.double[2].src,
});

export default function DoubleStoryPage() {
  return (
    <HomeDesignPage
      label="Double Storey"
      path="/double-story"
      title={
        <>
          Double <em className="text-bronze-light">storey.</em>
        </>
      }
      intro="Room to grow, upstairs and down — contemporary, Hamptons and classic facades built to your brief."
      designs={DESIGNS.double}
      heroIndex={2}
    />
  );
}
