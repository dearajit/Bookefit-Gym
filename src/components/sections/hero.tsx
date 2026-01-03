import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

  return (
    <section id="home" className="relative h-[calc(100vh-var(--header-height))] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="container max-w-7xl text-center text-white">
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter !leading-[1.1] text-balance">
            Train <span className="text-primary">Premium</span>.
            <br />
            Transform <span className="text-primary">Faster</span>.
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-neutral-300 text-balance">
            State-of-the-art fitness center with professional trainers & world-class equipment.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Button asChild size="lg" className="font-bold text-lg">
              <Link href="#contact">Join Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-bold text-lg border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground">
              <Link href="#contact">Book Free Trial</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
