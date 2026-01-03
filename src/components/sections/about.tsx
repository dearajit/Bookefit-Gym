import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Star, Dumbbell, Sparkles, Users, Heart } from "lucide-react";

const features = [
  {
    icon: <div className="flex items-center"><Star className="w-5 h-5 fill-accent text-accent" /><Star className="w-5 h-5 fill-accent text-accent" /><Star className="w-5 h-5 fill-accent text-accent" /><Star className="w-5 h-5 fill-accent text-accent" /><Star className="w-5 h-5 fill-accent text-accent" /></div>,
    title: "5-Star Rating",
    description: "83+ glowing reviews from our happy members.",
  },
  {
    icon: <Dumbbell className="w-6 h-6 text-primary" />,
    title: "Premium Equipment",
    description: "Top-of-the-line machines for the best workout experience.",
  },
  {
    icon: <Sparkles className="w-6 h-6 text-primary" />,
    title: "Clean & Spacious",
    description: "Immaculate interiors providing a comfortable and motivating atmosphere.",
  },
  {
    icon: <Users className="w-6 h-6 text-primary" />,
    title: "Expert Trainers",
    description: "Friendly, certified professionals dedicated to your success.",
  },
  {
    icon: <Heart className="w-6 h-6 text-primary" />,
    title: "LGBTQ+ Friendly",
    description: "A welcoming and inclusive space for everyone.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">
            Why <span className="text-primary">BrookeFit</span>?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We are more than just a gym; we're a community dedicated to excellence and transformation.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card border-border/60 hover:border-primary transition-colors duration-300 flex flex-col items-center text-center">
              <CardHeader className="items-center">
                <div className="p-4 bg-secondary rounded-full mb-4">
                  {feature.icon}
                </div>
                <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
