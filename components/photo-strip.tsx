import Image from "next/image";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1585320806297-9794b3e4aaae?w=800&auto=format&fit=crop&q=80",
    alt: "Lawn mowing stripes",
    bg: "#1a3a12",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop&q=80",
    alt: "Lawn mower",
    bg: "#0f2a08",
  },
  {
    src: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=800&auto=format&fit=crop&q=80",
    alt: "Lawn care",
    bg: "#1e3f0e",
  },
  {
    src: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&auto=format&fit=crop&q=80",
    alt: "Green yard",
    bg: "#152e0a",
  },
];

export default function PhotoStrip() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 h-[260px]">
      {photos.map((photo, index) => (
        <div
          key={index}
          className="relative overflow-hidden flex items-center justify-center cursor-pointer group"
          style={{ backgroundColor: photo.bg }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="object-cover opacity-85 group-hover:scale-[1.06] group-hover:opacity-100 transition-all duration-400"
          />
        </div>
      ))}
    </div>
  );
}
