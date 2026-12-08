import { supabase } from "../lib/supabase";

// Save a stay request (table: stay_requests — see supabase-stay-requests.sql)
export async function addStayRequest(requestData) {
  const { error } = await supabase.from("stay_requests").insert([requestData]);

  if (error) {
    throw error;
  }
}
