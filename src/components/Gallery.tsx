import { useMemo, useState } from 'react';
import { Camera, ZoomIn } from 'lucide-react';
import { GALLERY, GALLERY_CATEGORIES } from '@/data/bakery';
import type { GalleryFilter, GalleryItem } from '@/data/bakery';
import { Lightbox } from '@/components/Lightbox';
import { useReveal } from '@/hooks/useReveal';

interface GalleryTileProps {
  item: GalleryItem;
  onOpen: () => void;
}

function GalleryTile({ item, onOpen }: GalleryTileProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View larger image: ${item.caption}`}
      className="group relative block overflow-hidden rounded-2xl shadow-md shadow-cocoa-900/5 ring-1 ring-cream-300 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cocoa-900/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel-500"
    >
      <img
        src={item.src}
        alt={item.alt}
        width="800"
        height="600"
        loading="lazy"
        className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-cocoa-900/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-cream-50/90 text-cocoa-800 opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        <ZoomIn className="h-4.5 w-4.5" aria-hidden="true" />
      </span>
      <span className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-left text-sm font-bold text-cream-50 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        {item.caption}
      </span>
    </button>
  );
}

export function Gallery() {
  const { ref, visible } = useReveal();
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(
    () => (filter === 'All' ? GALLERY : GALLERY.filter((item) => item.category === filter)),
    [filter]
  );

  const handleFilter = (next: GalleryFilter) => {
    setFilter(next);
    setLightboxIndex(null);
  };

  return (
    <section id="gallery" className="scroll-mt-24 bg-cream-50 py-20 lg:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl-2 px-4 sm:px-6 lg:px-8 transition-all duration-700 ease-out ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4 inline-flex items-center gap-2">
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            Gallery
          </p>
          <h2 className="section-title">A feast for the eyes first.</h2>
          <p className="mt-4 leading-relaxed text-cocoa-500">
            Browse our cakes, cupcakes, pastries and cookies — click any photo
            for a closer look.
          </p>
        </div>

        <div
          className="mt-10 flex flex-wrap justify-center gap-3"
          role="group"
          aria-label="Filter gallery by category"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleFilter(category)}
                aria-pressed={isActive}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel-500 ${
                  isActive
                    ? 'bg-cocoa-700 text-cream-50 shadow-md'
                    : 'bg-cream-200 text-cocoa-700 hover:bg-caramel-100 hover:text-caramel-600'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {filteredItems.map((item) => (
            <GalleryTile key={item.src} item={item} onOpen={() => setLightboxIndex(filteredItems.indexOf(item))} />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <p className="mt-10 text-center text-sm font-semibold text-cocoa-400">
            No photos in this category yet.
          </p>
        )}
      </div>

      <Lightbox
        images={filteredItems}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
