
import { supabase } from "../lib/supabase";

// Fetch approved testimonials
export async function getTestimonials() {
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .eq("is_approved", true)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data;
}

// Submit a new testimonial

export async function addTestimonial(testimonialData) {
  const { error } = await supabase
    .from("testimonials")
    .insert([
      {
        traveler_name: testimonialData.traveler_name,
        traveler_origin: testimonialData.traveler_origin,
        trip_name: testimonialData.trip_name,
        rating: testimonialData.rating,
        review: testimonialData.review,
        is_approved: false,
        is_featured: false,
      },
    ]);

  if (error) {
    throw error;
  }
}