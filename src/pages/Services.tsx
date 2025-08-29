import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  Clock, 
  Heart, 
  Camera, 
  Utensils,
  Activity,
  CheckCircle2,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const inclusions = [
    {
      icon: Utensils,
      title: "Daily Meals",
      description: "Regular feeding schedule with your dog's preferred food or premium kibble"
    },
    {
      icon: Activity,
      title: "Exercise & Walks",
      description: "Multiple walks and playtime sessions throughout the day"
    },
    {
      icon: Heart,
      title: "Personal Attention",
      description: "Individual care and bonding time with our experienced staff"
    },
    {
      icon: Camera,
      title: "Daily Updates",
      description: "Photos and videos sent to your WhatsApp every day"
    }
  ];

  const policies = [
    {
      icon: Shield,
      title: "Vaccination Requirements",
      description: "Current vaccination certificate required. Must be valid throughout the stay period.",
      type: "requirement"
    },
    {
      icon: Clock,
      title: "Check-in/Check-out Times",
      description: "Check-in: 8:00 AM - 11:00 AM | Check-out: 4:00 PM - 7:00 PM",
      type: "timing"
    },
    {
      icon: AlertCircle,
      title: "Cancellation Policy",
      description: "Free cancellation up to 48 hours before check-in. No refunds for same-day cancellations.",
      type: "policy"
    }
  ];

  const whatToBring = [
    "Your dog's regular food (enough for the entire stay)",
    "Leash and collar with ID tag",
    "Vaccination record (photo is acceptable)",
    "Favorite toy or blanket (optional, for comfort)",
    "Any medications with clear instructions",
    "Emergency contact information"
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="text-sm">
            Professional Dog Boarding Services
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold">
            Safe & Loving Care for Your Dog
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Flat ₹1000/day pricing with no hidden charges. Your dog will receive professional care 
            in a safe, loving environment while you're away.
          </p>
        </div>

        {/* Pricing Card */}
        <Card className="max-w-md mx-auto mb-16 shadow-card border-primary/20">
          <CardContent className="p-8 text-center">
            <div className="space-y-4">
              <div className="text-5xl font-bold text-primary">₹1000</div>
              <div className="text-muted-foreground">per day</div>
              <div className="space-y-2">
                <div className="flex items-center justify-center text-sm text-success">
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  No hidden charges
                </div>
                <div className="flex items-center justify-center text-sm text-success">
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  All services included
                </div>
              </div>
              <Button size="lg" variant="hero" className="w-full" asChild>
                <Link to="/booking">
                  Book Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* What's Included */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What's Included</h2>
            <p className="text-xl text-muted-foreground">Everything your dog needs for a comfortable stay</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {inclusions.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={index} className="text-center shadow-soft hover:shadow-card transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Policies */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Important Policies</h2>
            <p className="text-xl text-muted-foreground">Please review these requirements before booking</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {policies.map((policy, index) => {
              const Icon = policy.icon;
              return (
                <Card key={index} className="shadow-soft">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        policy.type === 'requirement' ? 'bg-warning/10 text-warning' :
                        policy.type === 'timing' ? 'bg-primary/10 text-primary' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">{policy.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{policy.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* What to Bring */}
        <section className="mb-16">
          <div className="max-w-2xl mx-auto">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-center">What to Bring</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {whatToBring.map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Emergency Care */}
        <section className="mb-16">
          <Card className="bg-muted/30 border-none shadow-soft">
            <CardContent className="p-8 text-center space-y-4">
              <div className="w-16 h-16 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold">Emergency Care</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                In case of any medical emergency, we will immediately contact our trusted veterinarian 
                and notify you. Your dog's safety and well-being is our top priority.
              </p>
              <div className="text-sm text-muted-foreground">
                24/7 emergency vet contact available
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="text-center space-y-8 bg-gradient-to-r from-primary to-primary-hover rounded-2xl py-16 px-8 text-white">
          <h2 className="text-3xl font-bold">Ready to Book Your Dog's Stay?</h2>
          <p className="text-xl opacity-90 max-w-xl mx-auto">
            Give your dog a safe, loving home away from home while you travel with peace of mind.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="xl" variant="secondary" asChild>
              <Link to="/booking">
                Book Now - ₹1000/day
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="xl" variant="outline" className="border-white text-white hover:bg-white hover:text-primary" asChild>
              <Link to="/contact">
                Have Questions?
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;