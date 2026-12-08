import React from "react";
import { ShieldCheck } from "lucide-react";
import { useGetGalleryQuery } from "../../services/api";
import { PageMeta } from "../../components/Sections";
import { PageIntro } from "../../components/PageSections";
import { GalleryGridSkeleton } from "../../components/Skeleton";
import galleryPageContent from "../../data/pages/gallery.json";

const moments = galleryPageContent.fallbackMoments;

export default function Gallery() {
  const { data: photos = [], isLoading } = useGetGalleryQuery();

  const items =
    photos.length > 0
      ? photos.map((photo, index) => ({
          src: photo.src || photo.image,
          alt: photo.title || `Gallery moment ${index + 1}`,
        }))
      : moments;

  return (
    <div className="w-full bg-white">
      <PageMeta
        title={galleryPageContent.meta.title}
        description={galleryPageContent.meta.description}
        canonicalPath="/gallery"
      />

      <PageIntro
        eyebrow={galleryPageContent.hero.eyebrow}
        title={galleryPageContent.hero.title}
        description={galleryPageContent.hero.description}
        Icon={ShieldCheck}
      />

      <section className="w-full py-12 md:py-16">
        <div className="site-container">
          {isLoading ? (
            <GalleryGridSkeleton count={4} />
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8">
              {items.map((moment, index) => (
                <div
                  key={`${moment.src}-${index}`}
                  className="overflow-hidden rounded-[19.2px] bg-white p-3 shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
                >
                  <img
                    src={moment.src}
                    alt={moment.alt}
                    className="aspect-[4/3] w-full rounded-[14.4px] object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
