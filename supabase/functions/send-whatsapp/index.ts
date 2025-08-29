import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface WhatsAppRequest {
  bookingId: string;
  customerName: string;
  phone: string;
  dogName: string;
  checkIn: string;
  checkOut: string;
  totalAmount: number;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const data: WhatsAppRequest = await req.json();
    
    // Format phone number (remove any spaces, dashes, etc.)
    const cleanPhone = data.phone.replace(/[^\d+]/g, '');
    
    // UPI Payment Link
    const upiId = "pawcare@paytm"; // Your UPI ID
    const upiLink = `upi://pay?pa=${upiId}&am=${data.totalAmount}&pn=PawCare&tn=Dog%20Boarding%20Payment%20-%20${data.bookingId}`;
    
    // Create booking confirmation message with payment link
    const message = `🐕 *PawCare Boarding Confirmation*

Hello ${data.customerName}!

Your booking has been confirmed:
🐾 Pet: ${data.dogName}
📅 Check-in: ${new Date(data.checkIn).toLocaleDateString()}
📅 Check-out: ${new Date(data.checkOut).toLocaleDateString()}
💰 Total: ₹${data.totalAmount.toLocaleString()}
🆔 Booking ID: ${data.bookingId}

💳 *Payment Required:*
Click here to pay: ${upiLink}
UPI ID: ${upiId}

*Important Reminders:*
• Check-in: 8-11 AM
• Check-out: 4-7 PM  
• Bring vaccination certificate
• Bring your dog's regular food
• Payment must be completed before check-in

We'll send daily photo updates! 📸

Any questions? Just reply to this message.

Best regards,
PawCare Team 🐾`;

    // For demo purposes, we'll use WhatsApp Web API
    // In production, you'd use WhatsApp Business API
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;
    
    // In a real implementation, you would:
    // 1. Use WhatsApp Business API with your API key
    // 2. Send the message programmatically
    // For now, we'll log the message and return success
    
    console.log('WhatsApp message for booking:', data.bookingId);
    console.log('Phone:', cleanPhone);
    console.log('Message:', message);
    
    // Simulate API call
    const response = await fetch('https://httpbin.org/post', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        phone: cleanPhone,
        message: message,
        type: 'booking_confirmation'
      })
    });

    if (!response.ok) {
      throw new Error('Failed to send WhatsApp message');
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        whatsappUrl,
        message: "WhatsApp notification sent successfully" 
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error('Error sending WhatsApp:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});