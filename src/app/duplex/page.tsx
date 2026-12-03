import { HomeDesignPage } from "@/components/sections/HomeDesignPage";
import { DESIGNS } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Duplex Home Designs",
  description:
    "Explore duplex and dual-living home designs by AMP Custom Homes — investment-ready builds that make the most of every inch of your land.",
  path: "/duplex",
  image: DESIGNS.duplex[3].src,
});

export default function DuplexPage() {
  return (
    <HomeDesignPage
      label="Duplex"
      path="/duplex"
      title={
        <>
          Duplex <em className="text-bronze-light">living.</em>
        </>
      }
      intro="Dual-living and investment builds that make the most of every inch of your block, from planning to handover."
      designs={DESIGNS.duplex}
      heroIndex={3}
    />
  );
}
