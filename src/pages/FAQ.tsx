import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQ = () => {
  const faqCategories = [
    {
      title: "Booking & Pricing",
      faqs: [
        {
          question: "How much does dog boarding cost?",
          answer: "Our boarding service costs a flat ₹1000 per day with no hidden charges. This includes accommodation, meals, walks, playtime, and daily photo updates. There are no additional fees for different dog sizes or breeds."
        },
        {
          question: "How do I book a stay for my dog?",
          answer: "You can book online through our simple 4-step process: select dates, provide dog details, enter your contact information, and confirm payment. The entire process takes just a few minutes."
        },
        {
          question: "Can I cancel or modify my booking?",
          answer: "Yes, you can cancel your booking free of charge up to 48 hours before the check-in date. For modifications, please contact us via WhatsApp or phone as early as possible."
        },
        {
          question: "Do you accept same-day bookings?",
          answer: "We accept same-day bookings subject to availability. However, we recommend booking in advance, especially for weekends and holidays, as our slots fill up quickly due to limited capacity."
        }
      ]
    },
    {
      title: "Health & Safety",
      faqs: [
        {
          question: "What vaccination requirements do you have?",
          answer: "All dogs must have current vaccinations including Rabies, DHPP (Distemper, Hepatitis, Parvovirus, Parainfluenza), and Bordetella. Vaccination certificates must be valid throughout the entire stay period. This ensures the safety of all dogs in our care."
        },
        {
          question: "What if my dog gets sick or injured?",
          answer: "We have a trusted veterinarian on call 24/7 for emergencies. In case of any health issues, we will immediately contact the vet and notify you. We maintain detailed records of each dog's health and behavior during their stay."
        },
        {
          question: "Do you accept dogs with medical conditions?",
          answer: "Yes, we can accommodate dogs with medical conditions if they are stable and we receive detailed care instructions. Please inform us about any medications, special dietary needs, or health considerations during booking."
        },
        {
          question: "How do you handle aggressive or anxious dogs?",
          answer: "We have experience with dogs of all temperaments. During booking, please inform us about your dog's personality and any behavioral concerns. We provide individual attention and can separate anxious dogs if needed to ensure everyone's comfort."
        }
      ]
    },
    {
      title: "Daily Care",
      faqs: [
        {
          question: "What are the check-in and check-out times?",
          answer: "Check-in is between 8:00 AM - 11:00 AM, and check-out is between 4:00 PM - 7:00 PM. These times ensure we can properly settle your dog in the morning and have enough time for final care before pickup."
        },
        {
          question: "What should I bring for my dog?",
          answer: "Please bring your dog's regular food (enough for the entire stay), leash and collar with ID tag, vaccination records, and any medications. You may also bring a favorite toy or blanket for comfort, though this is optional."
        },
        {
          question: "How often do you send updates?",
          answer: "We send photo and video updates to your WhatsApp daily, usually in the afternoon. Updates include photos of your dog playing, eating, resting, and interacting with our team and other dogs."
        },
        {
          question: "What if my dog has special dietary requirements?",
          answer: "We can accommodate special diets if you provide the food and detailed feeding instructions. Please inform us about any allergies, portion sizes, feeding schedule, and any treats or foods to avoid."
        }
      ]
    },
    {
      title: "Facility & Environment",
      faqs: [
        {
          question: "How many dogs do you accommodate at once?",
          answer: "We maintain a maximum of 6 dogs at any given time to ensure personalized attention and a stress-free environment. This limited capacity allows us to provide individual care and monitor each dog closely."
        },
        {
          question: "Do dogs stay together or separately?",
          answer: "Dogs are supervised during playtime and meals, with compatible dogs allowed to socialize. We have separate areas for rest and can isolate dogs if they prefer solitude or have specific needs. All interactions are carefully monitored."
        },
        {
          question: "Is someone present 24/7?",
          answer: "Yes, we have staff present around the clock to ensure your dog's safety and comfort. Night supervision ensures dogs are secure and comfortable throughout their stay."
        },
        {
          question: "Can I visit the facility before booking?",
          answer: "Absolutely! We encourage visits so you can see our facility and meet our team. Please contact us to schedule a visit. We're proud to show you where your dog will stay and answer any questions in person."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="text-sm">
            Frequently Asked Questions
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold">
            Everything You Need to Know
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our dog boarding services, policies, 
            and what to expect during your dog's stay.
          </p>
        </div>

        {/* FAQ Sections */}
        <div className="space-y-12 mb-16">
          {faqCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="space-y-6">
              <h2 className="text-2xl font-bold text-center">{category.title}</h2>
              
              <Card className="shadow-soft">
                <CardContent className="p-6">
                  <Accordion type="single" collapsible className="w-full">
                    {category.faqs.map((faq, faqIndex) => (
                      <AccordionItem key={faqIndex} value={`${categoryIndex}-${faqIndex}`}>
                        <AccordionTrigger className="text-left font-medium">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Emergency Contact Info */}
        <section className="mb-16">
          <Card className="bg-warning/10 border-warning/20 shadow-soft">
            <CardContent className="p-8 text-center space-y-4">
              <h3 className="text-2xl font-bold">Emergency Procedures</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-4xl mx-auto">
                <div className="space-y-2">
                  <h4 className="font-semibold">Medical Emergency</h4>
                  <p className="text-sm text-muted-foreground">
                    Immediate veterinary care with our 24/7 on-call vet. You will be contacted 
                    immediately with full details and treatment plans.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Behavioral Issues</h4>
                  <p className="text-sm text-muted-foreground">
                    Experienced handlers trained to manage stress, anxiety, or aggressive 
                    behavior with proven de-escalation techniques.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Natural Disasters</h4>
                  <p className="text-sm text-muted-foreground">
                    Comprehensive disaster protocols to ensure all dogs are safe and secure 
                    with emergency supplies and evacuation procedures.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Contact Protocol</h4>
                  <p className="text-sm text-muted-foreground">
                    Multiple contact methods including WhatsApp, phone calls, and emergency 
                    contacts to ensure we can always reach you.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Still Have Questions CTA */}
        <section className="text-center space-y-8">
          <Card className="bg-gradient-to-r from-primary to-primary-hover text-white border-none shadow-card">
            <CardContent className="p-12 space-y-6">
              <h2 className="text-3xl font-bold">Still Have Questions?</h2>
              <p className="text-xl opacity-90 max-w-xl mx-auto">
                Our friendly team is here to help! Contact us via WhatsApp, phone, or email. 
                We're happy to answer any specific questions about your dog's needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="xl" variant="secondary" asChild>
                  <a 
                    href="https://wa.me/919999999999?text=Hi! I have questions about dog boarding services."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    WhatsApp Us
                  </a>
                </Button>
                <Button size="xl" variant="outline" className="border-white text-white hover:bg-white hover:text-primary" asChild>
                  <Link to="/contact">
                    Contact Details
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
              
              <div className="pt-6 border-t border-white/20">
                <p className="text-sm opacity-75">
                  📞 Phone: +91 99999 99999 | 📧 Email: hello@pawcare.com<br />
                  📍 Location: Indiranagar, Bangalore | ⏰ Hours: 8 AM - 8 PM Daily
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default FAQ;