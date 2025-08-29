import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Phone, 
  MessageCircle, 
  Mail, 
  MapPin, 
  Clock, 
  ArrowRight,
  Send,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dogName: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert('Message sent! We will get back to you within 24 hours.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      dogName: '',
      message: ''
    });
  };

  const contactMethods = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      description: "Quick responses, daily updates",
      contact: "+91 99999 99999",
      action: "Chat Now",
      href: "https://wa.me/919999999999?text=Hi! I'd like to know more about dog boarding services.",
      primary: true
    },
    {
      icon: Phone,
      title: "Phone",
      description: "Direct calls for urgent queries",
      contact: "+91 99999 99999",
      action: "Call Now",
      href: "tel:+919999999999",
      primary: false
    },
    {
      icon: Mail,
      title: "Email",
      description: "Detailed queries and information",
      contact: "hello@pawcare.com",
      action: "Send Email",
      href: "mailto:hello@pawcare.com",
      primary: false
    }
  ];

  const locationInfo = {
    address: "123 Pet Care Lane, Indiranagar, Bangalore 560038",
    hours: [
      { day: "Check-in Hours", time: "8:00 AM - 11:00 AM" },
      { day: "Check-out Hours", time: "4:00 PM - 7:00 PM" },
      { day: "Office Hours", time: "8:00 AM - 8:00 PM" },
      { day: "Emergency Support", time: "24/7 Available" }
    ],
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.036255799133!2d77.64078991533938!3d12.97244289085657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15d1f35d1a1f%3A0xabcdef1234567890!2sIndiranagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1645123456789!5m2!1sen!2sin"
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="text-sm">
            Get In Touch
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold">
            Contact Our Caring Team
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have questions about our services? Want to schedule a facility visit? 
            We're here to help make your dog's boarding experience perfect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Methods */}
          <div className="lg:col-span-1 space-y-6">
            <h2 className="text-2xl font-bold mb-6">Ways to Reach Us</h2>
            
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <Card key={index} className={`shadow-soft hover:shadow-card transition-shadow ${
                  method.primary ? 'bg-primary/5 border-primary/20' : ''
                }`}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        method.primary ? 'bg-green-500 text-white' : 'bg-primary/10 text-primary'
                      }`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1 flex items-center">
                          {method.title}
                          {method.primary && (
                            <Badge variant="secondary" className="ml-2 text-xs">
                              Preferred
                            </Badge>
                          )}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-2">{method.description}</p>
                        <p className="font-medium text-sm mb-3">{method.contact}</p>
                        <Button 
                          size="sm" 
                          variant={method.primary ? "default" : "outline"} 
                          className="w-full"
                          asChild
                        >
                          <a href={method.href} target="_blank" rel="noopener noreferrer">
                            {method.action}
                          </a>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            {/* Quick Actions */}
            <Card className="bg-muted/30 border-none">
              <CardContent className="p-6 space-y-4">
                <h3 className="font-semibold">Quick Actions</h3>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                    <Link to="/booking">
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Book a Stay
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                    <Link to="/gallery">
                      <MapPin className="mr-2 h-4 w-4" />
                      Virtual Tour
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                    <Link to="/faq">
                      <ArrowRight className="mr-2 h-4 w-4" />
                      View FAQ
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Send Us a Message</CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Your Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <Label htmlFor="dogName">Dog's Name</Label>
                      <Input
                        id="dogName"
                        value={formData.dogName}
                        onChange={(e) => setFormData({...formData, dogName: e.target.value})}
                        placeholder="Your dog's name (optional)"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Tell us about your inquiry, special requirements, or any questions you have..."
                      rows={5}
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full" variant="hero">
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Location & Hours */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Location */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="mr-2 h-5 w-5" />
                Our Location
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">{locationInfo.address}</p>
              
              {/* Embedded Map */}
              <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                <iframe
                  src={locationInfo.mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="PawCare Location"
                ></iframe>
              </div>

              <Button variant="outline" className="w-full" asChild>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(locationInfo.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </CardContent>
          </Card>

          {/* Hours */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="mr-2 h-5 w-5" />
                Operating Hours
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {locationInfo.hours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                    <span className="font-medium">{schedule.day}</span>
                    <span className="text-muted-foreground">{schedule.time}</span>
                  </div>
                ))}
                
                <div className="bg-success/10 p-4 rounded-lg mt-6">
                  <p className="text-sm text-success-foreground">
                    <strong>24/7 Emergency Support:</strong> We're always available for emergencies 
                    and urgent situations involving dogs in our care.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <section className="text-center space-y-8">
          <Card className="bg-gradient-to-r from-primary to-primary-hover text-white border-none shadow-card">
            <CardContent className="p-12 space-y-6">
              <h2 className="text-3xl font-bold">Ready to Book Your Dog's Stay?</h2>
              <p className="text-xl opacity-90 max-w-xl mx-auto">
                Contact us today or book online to secure your dates. We look forward to 
                caring for your furry family member!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="xl" variant="secondary" asChild>
                  <Link to="/booking">
                    Book Online Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="xl" variant="outline" className="border-white text-white hover:bg-white hover:text-primary" asChild>
                  <a
                    href="https://wa.me/919999999999?text=Hi! I'd like to schedule a facility visit before booking."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Schedule Visit
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Contact;