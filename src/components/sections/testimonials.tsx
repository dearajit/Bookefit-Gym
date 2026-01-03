import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { StarRating } from '@/components/star-rating';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    name: 'Aarav Sharma',
    image: PlaceHolderImages.find(p => p.id === 'testimonial-1')?.imageUrl,
    imageHint: PlaceHolderImages.find(p => p.id === 'testimonial-1')?.imageHint,
    rating: 5,
    review: 'By far the best gym in Brookefield. The trainers are knowledgeable, and the equipment is top-notch. The vibe is super motivating!',
  },
  {
    name: 'Priya Patel',
    image: PlaceHolderImages.find(p => p.id === 'testimonial-2')?.imageUrl,
    imageHint: PlaceHolderImages.find(p => p.id === 'testimonial-2')?.imageHint,
    rating: 5,
    review: "I've achieved results I never thought possible, thanks to their personal training. Clean, spacious, and very welcoming. Highly recommend!",
  },
  {
    name: 'Rohan Reddy',
    image: PlaceHolderImages.find(p => p.id === 'testimonial-3')?.imageUrl,
    imageHint: PlaceHolderImages.find(p => p.id === 'testimonial-3')?.imageHint,
    rating: 5,
    review: 'The body transformation plan is a game-changer. The community is amazing and it feels like a second home. Worth every penny for a premium experience.',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-secondary">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">
            What Our <span className="text-primary">Members</span> Say
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Real stories from real people who transformed their lives with us.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full bg-card border-border/60">
                    <CardContent className="flex flex-col items-start gap-4 p-6">
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.imageHint} />
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <StarRating rating={testimonial.rating} />
                        </div>
                      </div>
                      <p className="text-muted-foreground italic">"{testimonial.review}"</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:inline-flex" />
          <CarouselNext className="hidden md:inline-flex" />
        </Carousel>
      </div>
    </section>
  );
}
