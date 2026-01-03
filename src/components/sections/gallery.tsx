import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function GallerySection() {
  const galleryImages = PlaceHolderImages.filter(p => p.id.startsWith('gallery-'));

  return (
    <section id="gallery" className="py-20 lg:py-32 bg-background">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">
            A Glimpse Inside Our <span className="text-primary">Elite</span> Space
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our premium facility, designed for performance and comfort.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative overflow-hidden rounded-lg shadow-lg ${
                index === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <Image
                src={image.imageUrl}
                alt={image.description}
                width={index === 0 ? 1200 : 600}
                height={index === 0 ? 800 : 400}
                className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-110"
                data-ai-hint={image.imageHint}
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
