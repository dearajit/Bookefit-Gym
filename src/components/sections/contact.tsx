"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { MapPin, Phone, MessageCircle, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { bookConsultation } from "@/app/actions/consultation";
import Map from "@/components/map";
import { APIProvider } from "@vis.gl/react-google-maps";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  phone: z.string().regex(/^\d{10}$/, "Please enter a valid 10-digit phone number."),
  goal: z.string().min(1, "Please select a fitness goal."),
  time: z.string().min(1, "Please select a preferred time."),
});

export default function ContactSection() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      goal: "",
      time: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const result = await bookConsultation(values);
    if (result.success) {
      toast({
        title: "Success!",
        description: "Your consultation has been booked. We'll be in touch shortly.",
      });
      form.reset();
    } else {
      toast({
        title: "Error",
        description: result.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  }

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  return (
    <section id="contact" className="py-20 lg:py-32 bg-background">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">
            Start Your <span className="text-primary">Transformation</span> Today
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Book a free consultation or visit us at our premium facility in Brookefield.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="p-6 rounded-lg bg-card border">
              <h3 className="font-headline text-2xl mb-4">Get a Free Consultation</h3>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="9876543210" type="tel" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="goal"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Fitness Goal</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a goal" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="weight-loss">Weight Loss</SelectItem>
                              <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
                              <SelectItem value="transformation">Body Transformation</SelectItem>
                              <SelectItem value="general-fitness">General Fitness</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="time"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preferred Time</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a time slot" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="morning">Morning (6am-10am)</SelectItem>
                              <SelectItem value="afternoon">Afternoon (12pm-4pm)</SelectItem>
                              <SelectItem value="evening">Evening (5pm-9pm)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <Button type="submit" className="w-full font-bold text-lg" size="lg" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? "Booking..." : "Get a Free Consultation"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
          <div className="space-y-8">
            <div className="relative h-80 w-full rounded-lg overflow-hidden border">
                {apiKey ? (
                  <APIProvider apiKey={apiKey}>
                      <Map />
                  </APIProvider>
                ) : (
                  <div className="w-full h-full bg-muted flex flex-col items-center justify-center p-4 text-center">
                    <AlertTriangle className="w-10 h-10 text-destructive mb-4" />
                    <h4 className="font-bold text-lg mb-2">Google Maps API Key is Missing</h4>
                    <p className="text-sm text-muted-foreground">To display the map, please get an API key from the Google Cloud Console, enable the "Maps JavaScript API", and add it to the `.env.local` file as `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`.</p>
                  </div>
                )}
            </div>
            <div className="space-y-4 text-lg">
                <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 mt-1 text-primary"/>
                    <p>1st Floor, ASK Tower, ITPL Main Rd, <br />Brookefield, Bengaluru, Karnataka 560037</p>
                </div>
                <div className="flex items-center gap-4">
                    <Phone className="h-6 w-6 text-primary"/>
                    <a href="tel:+919876543210" className="hover:text-primary transition-colors">+91 98765 43210</a>
                </div>
                 <div className="flex items-center gap-4">
                    <MessageCircle className="h-6 w-6 text-primary"/>
                    <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Chat on WhatsApp</a>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
