import { supabase } from "../lib/supabase";

// Save a message sent from the Contact Us page
// (table: contact_messages — see supabase-contact-messages.sql)
export async function sendContactMessage({ fullName, email, subject, message }) {
  const { error } = await supabase.from("contact_messages").insert([
    {
      full_name: fullName,
      email,
      subject,
      message,
    },
  ]);

  if (error) {
    throw error;
  }
}
