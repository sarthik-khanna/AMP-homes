import { HomeDesignPage } from "@/components/sections/HomeDesignPage";
import { DESIGNS } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Single Storey Home Designs",
  description:
    "Explore single storey home designs by AMP Custom Homes — customised to suit your land size, with an extensive range of floor plans, facades and colour schemes.",
  path: "/single-story",
  image: DESIGNS.single[0].src,
});

export default function SingleStoryPage() {
  return (
    <HomeDesignPage
      label="Single Storey"
      path="/single-story"
      title={
        <>
          Single <em className="text-bronze-light">storey.</em>
        </>
      }
      intro="Effortless single-level living, designed around the way you live and built with top-grade materials."
      designs={DESIGNS.single}
    />
  );
}
