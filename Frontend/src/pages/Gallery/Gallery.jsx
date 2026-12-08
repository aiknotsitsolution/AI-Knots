import React, { useState } from "react";
import { CalendarDays, Expand, ShieldCheck } from "lucide-react";
import { useGetGalleryQuery } from "../../services/api";
import { Modal } from "../../components/Modal";
import { PageMeta } from "../../components/Sections";
import { PageIntro } from "../../components/PageSections";
import { GalleryGridSkeleton } from "../../components/Skeleton";
import galleryPageContent from "../../data/pages/gallery.json";

const moments = galleryPageContent.fallbackMoments;

export default function Gallery() {
  const { data: photos = [], isLoading } = useGetGalleryQuery();
  const [selectedMoment, setSelectedMoment] = useState(null);

  const items =
    photos.length > 0
      ? photos.map((photo, index) => ({
          src: photo.src || photo.image,
          title: photo.title || `Gallery moment ${index + 1}`,
          alt: photo.title || `Gallery moment ${index + 1}`,
          date: photo.date || "",
        }))
      : moments.map((moment) => ({
          ...moment,
          title: moment.title || "",
          date: moment.date || "",
        }));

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
                <article
                  key={`${moment.src}-${index}`}
                  className="group overflow-hidden rounded-[19.2px] border border-slate-200/70 bg-white p-3 shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedMoment(moment)}
                    aria-label={`View ${moment.title || moment.alt}`}
                    className="relative block w-full cursor-pointer overflow-hidden rounded-[14.4px] bg-slate-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b4f4a]"
                  >
                    <img
                      src={moment.src}
                      alt={moment.alt}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <span className="pointer-events-none absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
                      <Expand size={14} aria-hidden="true" />
                    </span>
                  </button>

                  {(moment.title || moment.date) && (
                    <div className="flex flex-wrap items-center justify-between gap-2 px-1.5 pb-1 pt-3">
                      {moment.title && (
                        <h2 className="font-['Manrope'] text-base font-bold capitalize text-black">
                          {moment.title}
                        </h2>
                      )}
                      {moment.date && (
                        <span className="inline-flex items-center gap-1.5 font-['Inter'] text-xs font-medium text-[#475569]">
                          <CalendarDays size={13} className="text-[#0b4f4a]" aria-hidden="true" />
                          <span>{moment.date}</span>
                        </span>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Modal
        open={Boolean(selectedMoment)}
        onClose={() => setSelectedMoment(null)}
        title={selectedMoment?.title || "Life at AI Knots"}
        description={selectedMoment?.date || ""}
        maxWidthClass="max-w-4xl"
      >
        {selectedMoment && (
          <div className="overflow-hidden rounded-2xl bg-slate-50">
            <img
              src={selectedMoment.src}
              alt={selectedMoment.alt}
              className="max-h-[72vh] w-full object-contain"
            />
          </div>
        )}
      </Modal>
    </div>
  );
}
