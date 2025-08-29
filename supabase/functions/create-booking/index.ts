import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface BookingRequest {
  checkIn: string;
  checkOut: string;
  dogName: string;
  breed?: string;
  age?: string;
  weight?: string;
  temperament?: string;
  foodInstructions?: string;
  medicalNotes?: string;
  vaccinationExpiry: string;
  ownerName: string;
  phone: string;
  email: string;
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

    const bookingData: BookingRequest = await req.json();

    // Calculate total amount
    const checkInDate = new Date(bookingData.checkIn);
    const checkOutDate = new Date(bookingData.checkOut);
    const diffTime = Math.abs(checkOutDate.getTime() - checkInDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const totalAmount = diffDays * 100000; // ₹1000 = 100000 paise

    // Check availability
    const { data: existingBookings } = await supabase
      .from('bookings')
      .select('*')
      .or(`check_in_date.lte.${bookingData.checkOut},check_out_date.gte.${bookingData.checkIn}`)
      .not('status', 'eq', 'cancelled');

    // For now, assume max 5 dogs per day - this can be configurable later
    const maxCapacity = 5;
    if (existingBookings && existingBookings.length >= maxCapacity) {
      return new Response(
        JSON.stringify({ error: "No availability for selected dates" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Create or find customer
    let customer;
    const { data: existingCustomer } = await supabase
      .from('customers')
      .select('*')
      .eq('email', bookingData.email)
      .single();

    if (existingCustomer) {
      customer = existingCustomer;
      // Update customer info
      await supabase
        .from('customers')
        .update({
          name: bookingData.ownerName,
          phone: bookingData.phone,
        })
        .eq('id', customer.id);
    } else {
      const { data: newCustomer, error: customerError } = await supabase
        .from('customers')
        .insert({
          name: bookingData.ownerName,
          email: bookingData.email,
          phone: bookingData.phone,
        })
        .select()
        .single();

      if (customerError) throw customerError;
      customer = newCustomer;
    }

    // Create or update dog
    let dog;
    const { data: existingDog } = await supabase
      .from('dogs')
      .select('*')
      .eq('customer_id', customer.id)
      .eq('name', bookingData.dogName)
      .single();

    if (existingDog) {
      dog = existingDog;
      // Update dog info
      await supabase
        .from('dogs')
        .update({
          breed: bookingData.breed,
          age: bookingData.age,
          weight: bookingData.weight,
          temperament: bookingData.temperament,
          food_instructions: bookingData.foodInstructions,
          medical_notes: bookingData.medicalNotes,
          vaccination_expiry: bookingData.vaccinationExpiry,
        })
        .eq('id', dog.id);
    } else {
      const { data: newDog, error: dogError } = await supabase
        .from('dogs')
        .insert({
          customer_id: customer.id,
          name: bookingData.dogName,
          breed: bookingData.breed,
          age: bookingData.age,
          weight: bookingData.weight,
          temperament: bookingData.temperament,
          food_instructions: bookingData.foodInstructions,
          medical_notes: bookingData.medicalNotes,
          vaccination_expiry: bookingData.vaccinationExpiry,
        })
        .select()
        .single();

      if (dogError) throw dogError;
      dog = newDog;
    }

    // Create booking
    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .insert({
        customer_id: customer.id,
        dog_id: dog.id,
        check_in_date: bookingData.checkIn,
        check_out_date: bookingData.checkOut,
        total_amount: totalAmount,
        status: 'confirmed',
        payment_status: 'paid', // For now, assuming payment is handled elsewhere
      })
      .select()
      .single();

    if (bookingError) throw bookingError;

    // Send WhatsApp confirmation (call another function)
    try {
      await supabase.functions.invoke('send-whatsapp', {
        body: {
          bookingId: booking.id,
          customerName: customer.name,
          phone: customer.phone,
          dogName: dog.name,
          checkIn: bookingData.checkIn,
          checkOut: bookingData.checkOut,
          totalAmount: totalAmount / 100, // Convert back to rupees
        }
      });
    } catch (whatsappError) {
      console.error('WhatsApp sending failed:', whatsappError);
      // Continue even if WhatsApp fails
    }

    return new Response(
      JSON.stringify({
        success: true,
        bookingId: booking.id,
        message: "Booking confirmed successfully!"
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error('Error creating booking:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});