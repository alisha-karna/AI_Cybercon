import Section from "../Components/Section";
import Heading from "../Components/Heading";
import Button from "../Components/Button";

import { gradient } from "../assets";
import { ImageModal } from "../Components/ImageModal";
import { useState } from "react";

const galleryItems = [
  { id: 1, src: "/gallery/1.avif", height: 320 },
  { id: 2, src: "/gallery/2.avif", height: 220 },
  { id: 3, src: "/gallery/3.avif", height: 380 },
  { id: 4, src: "/gallery/4.avif", height: 280 },
  { id: 5, src: "/gallery/5.avif", height: 400 },
  { id: 6, src: "/gallery/6.avif", height: 240 },
  { id: 7, src: "/gallery/7.avif", height: 360 },
  { id: 8, src: "/gallery/8.avif", height: 410 },
  { id: 9, src: "/gallery/9.avif", height: 260 },
  { id: 10, src: "/gallery/10.avif", height: 370 },
  { id: 11, src: "/gallery/11.avif", height: 290 },
  { id: 12, src: "/gallery/12.avif", height: 390 },
  { id: 13, src: "/gallery/13.avif", height: 230 },
  { id: 14, src: "/gallery/14.avif", height: 340 },
  { id: 15, src: "/gallery/15.avif", height: 210 },
  { id: 16, src: "/gallery/16.avif", height: 350 },
  { id: 17, src: "/gallery/17.avif", height: 270 },
  { id: 18, src: "/gallery/18.avif", height: 420 },
  { id: 19, src: "/gallery/19.avif", height: 250 },
  { id: 20, src: "/gallery/20.avif", height: 330 },
  { id: 21, src: "/gallery/21.avif", height: 220 },
  { id: 22, src: "/gallery/22.avif", height: 370 },
  { id: 23, src: "/gallery/23.avif", height: 280 },
  { id: 24, src: "/gallery/24.avif", height: 400 },
  { id: 25, src: "/gallery/25.avif", height: 310 },
  { id: 26, src: "/gallery/26.avif", height: 230 },
  { id: 27, src: "/gallery/27.avif", height: 390 },
  { id: 28, src: "/gallery/28.avif", height: 250 },
  { id: 29, src: "/gallery/29.avif", height: 420 },
];
const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  return (
    <>
      <Section className="pt-[10rem] overflow-hidden" crosses>
        <div className="container relative">
          <Heading
            tag="Event Gallery"
            title="Immersive Moments"
            text="Experience the visual journey of AI Cybercon Summit's groundbreaking moments and connections."
          />

          <div className="masonry-gallery columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className="break-inside-avoid group relative overflow-hidden rounded-2xl bg-gradient-to-b from-n-1/10 to-n-1/5 p-0.5 hover:from-color-1/40 hover:to-color-2/40 transition-all duration-300"
              >
                <div className="relative bg-n-8 rounded-[1.4rem] overflow-hidden">
                  <div className="aspect-auto overflow-hidden">
                    <img
                      src={item.src}
                      alt={`Gallery image ${item.id}`}
                      style={{ height: item.height }}
                      className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-n-8/80 via-n-8/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-6 w-full">
                      <div className="flex items-center justify-between">
                        <Button onClick={() => setSelectedImage(item.src)}>
                          View
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Gradient background effect */}
          <div className="absolute top-[20%] -left-[10rem] w-[56.625rem] opacity-50 mix-blend-color-dodge pointer-events-none">
            <img
              className="absolute top-1/2 left-1/2 w-[79.5625rem] max-w-[79.5625rem] h-[88.5625rem] -translate-x-1/2 -translate-y-1/2"
              src={gradient}
              width={1417}
              height={1417}
              alt="Gradient"
              loading="lazy"
            />
          </div>
        </div>
      </Section>
      {selectedImage && (
        <ImageModal
          selectedImage={selectedImage}
          isOpen={true}
          onOpenChange={setSelectedImage}
        />
      )}
    </>
  );
};

export default Gallery;
