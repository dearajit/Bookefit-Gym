"use server";

import * as z from "zod";

const formSchema = z.object({
  name: z.string(),
  phone: z.string(),
  goal: z.string(),
  time: z.string(),
});

type ConsultationForm = z.infer<typeof formSchema>;

export async function bookConsultation(data: ConsultationForm) {
  const validation = formSchema.safeParse(data);

  if (!validation.success) {
    return {
      success: false,
      message: "Invalid data provided.",
    };
  }

  try {
    // Here you would typically save the data to a database like Firestore
    console.log("Booking consultation with data:", validation.data);

    // Simulate a network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, you might use Firebase Admin SDK to write to Firestore:
    // import { db } from "@/lib/firebase-admin"; // (needs to be created)
    // await db.collection("consultations").add(validation.data);

    return {
      success: true,
      message: "Consultation booked successfully!",
    };
  } catch (error) {
    console.error("Error booking consultation:", error);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again later.",
    };
  }
}
