"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const galleryImages = [
  { src: "/salon/galerija-logo.jpg", alt: "Svetleći znak RS Barbershop na zidu salona" },
  { src: "/salon/galerija-salon.jpg", alt: "Enterijer salona sa berberskim stolicama" },
  { src: "/salon/galerija-masinica.jpg", alt: "Berber uzima mašinicu za šišanje" },
  { src: "/salon/galerija-makaze.jpg", alt: "Berberske makaze na stalku" },
  { src: "/salon/galerija-depot.jpg", alt: "Depot proizvodi za negu na polici" },
  { src: "/salon/galerija-cetka.jpg", alt: "Četka i pribor na radnom stolu" },
  { src: "/salon/galerija-britva.jpg", alt: "Britva i češalj na radnoj podlozi" },
  { src: "/salon/galerija-stolice.jpg", alt: "Berberske stolice ispod LED rasvete" },
  { src: "/salon/galerija-pomade.jpg", alt: "Depot pomade za kosu" },
  { src: "/salon/galerija-priprema.jpg", alt: "Berber sprejom čisti mašinicu" },
  { src: "/salon/galerija-nastavak.jpg", alt: "Postavljanje nastavka na mašinicu" },
  { src: "/salon/galerija-alat.jpg", alt: "Nastavci za mašinicu, češljevi i britva" },
];

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="galerija"
      className="bg-[#1a1a1a] py-16 md:py-20 overflow-hidden"
      aria-labelledby="gallery-heading"
    >
      {/* Heading */}
      <div className="text-center mb-8 md:mb-10 px-5">
        <h2
          id="gallery-heading"
          className="font-heading text-[28px] text-white/80 leading-[1.3] sm:text-[32px] md:text-[42px] lg:text-[52px]"
        >
          LET YOUR HAIRSTYLE<br />
          DO THE TALKING
        </h2>
        <span className="block h-[3px] w-16 bg-white mt-4 mx-auto" />
      </div>

      {/* Image grid - staggered reveals + hover zoom */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1">
        {galleryImages.map((image, index) => (
          <div
            key={image.src}
            className={`relative aspect-square overflow-hidden group cursor-pointer transition-all duration-700 ${
              inView ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
            style={{
              transitionDelay: `${200 + index * 120}ms`,
              transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              sizes="(max-width: 640px) 50vw, 33vw"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
