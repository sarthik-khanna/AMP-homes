import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ProjectGallery } from "@/components/gallery/ProjectGallery";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Projects Gallery",
  description:
    "See AMP Custom Homes on site across Sydney — recent house construction projects in Box Hill, Campbelltown, Colebee and Hebersham.",
  path: "/gallery",
  image: "/images/gallery/site-07.jpg",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects gallery"
        title={
          <>
            Built from the <em className="text-bronze-light">ground up.</em>
          </>
        }
        intro="A look behind the hoarding at our recent house construction projects — from set-out and slab to frame."
        image="/images/gallery/site-15.jpg"
        imageAlt="Finished concrete slab on a new home site"
        crumbs={[{ name: "Projects", path: "/gallery" }]}
      />
      <section className="container-luxe py-20 lg:py-28">
        <ProjectGallery />
      </section>
      <CtaBanner title={<>Your project could be <em className="text-bronze-light">next.</em></>} />
    </>
  );
}
