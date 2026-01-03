import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dumbbell, HeartPulse, ClipboardList, Scale, Repeat, Flame } from 'lucide-react';

const services = [
  {
    icon: <Dumbbell className="w-8 h-8 text-primary" />,
    title: 'Strength Training',
    description: 'Build muscle and power with our extensive range of free weights and resistance machines.',
  },
  {
    icon: <HeartPulse className="w-8 h-8 text-primary" />,
    title: 'Cardio & Advanced Machines',
    description: 'Improve your endurance with our state-of-the-art treadmills, ellipticals, and more.',
  },
  {
    icon: <ClipboardList className="w-8 h-8 text-primary" />,
    title: 'Personal Training',
    description: 'Get one-on-one guidance from our expert trainers to achieve your goals faster.',
  },
  {
    icon: <Scale className="w-8 h-8 text-primary" />,
    title: 'Weight Loss Programs',
    description: 'Customized plans combining diet and exercise for effective and sustainable weight loss.',
  },
  {
    icon: <Repeat className="w-8 h-8 text-primary" />,
    title: 'Functional Training',
    description: 'Enhance your daily movements and core stability in our dedicated functional zone.',
  },
  {
    icon: <Flame className="w-8 h-8 text-primary" />,
    title: 'Body Transformation',
    description: 'Comprehensive programs designed to completely reshape your physique and lifestyle.',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-secondary">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">
            Our Elite <span className="text-primary">Services</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            World-class programs tailored to help you achieve any fitness goal.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="bg-card border-border/60 hover:border-primary transition-colors duration-300 transform hover:-translate-y-2">
              <CardHeader className="flex flex-row items-center gap-4">
                {service.icon}
                <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
