import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ReviewRequest {
  customerName: string;
  customerEmail: string;
  rating: number;
  reviewText: string;
  bookingId?: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const reviewData: ReviewRequest = await req.json();

    // Validate rating
    if (reviewData.rating < 1 || reviewData.rating > 5) {
      return new Response(
        JSON.stringify({ error: "Rating must be between 1 and 5" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Find customer by email
    let customerId = null;
    if (reviewData.customerEmail) {
      const { data: customer } = await supabase
        .from('customers')
        .select('id')
        .eq('email', reviewData.customerEmail)
        .single();
      
      if (customer) {
        customerId = customer.id;
      }
    }

    // If no customer found, create a temporary one for the review
    if (!customerId) {
      const { data: newCustomer, error: customerError } = await supabase
        .from('customers')
        .insert({
          name: reviewData.customerName,
          email: reviewData.customerEmail || `temp_${Date.now()}@example.com`,
          phone: 'Not provided',
        })
        .select('id')
        .single();

      if (customerError) {
        console.error('Error creating customer:', customerError);
        customerId = null; // Will handle gracefully
      } else {
        customerId = newCustomer.id;
      }
    }

    // Create testimonial (auto-approved for demo, in production would need admin approval)
    const { data: testimonial, error: testimonialError } = await supabase
      .from('testimonials')
      .insert({
        customer_id: customerId,
        booking_id: reviewData.bookingId || null,
        rating: reviewData.rating,
        review_text: reviewData.reviewText,
        customer_name: reviewData.customerName,
        is_approved: true, // Auto-approve for demo
      })
      .select()
      .single();

    if (testimonialError) {
      throw testimonialError;
    }

    return new Response(
      JSON.stringify({
        success: true,
        testimonialId: testimonial.id,
        message: "Thank you for your review! It will appear on our website shortly."
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error('Error submitting review:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});