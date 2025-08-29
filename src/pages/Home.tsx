import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  Shield, 
  Camera, 
  Clock, 
  MapPin, 
  Calendar,
  CheckCircle2,
  Star,
  ArrowRight,
  Sparkles,
  Zap,
  Award
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import heroImage from '@/assets/hero-boarding.jpg';

const Home = () => {
  const features = [
    {
      icon: Shield,
      title: "Vaccinated Dogs Only",
      description: "Safe environment with vaccination verification required"
    },
    {
      icon: Camera,
      title: "Daily Photo Updates",
      description: "Receive photos and updates of your furry friend every day"
    },
    {
      icon: Heart,
      title: "Limited Slots",
      description: "Personal attention with maximum 6 dogs at any time"
    },
    {
      icon: Clock,
      title: "Flexible Timing",
      description: "Check-in: 8-11 AM, Check-out: 4-7 PM daily"
    }
  ];

  interface TestimonialRecord {
    id: string;
    customer_name: string;
    rating: number;
    review_text: string;
    created_at: string;
  }

  const [testimonials, setTestimonials] = useState<TestimonialRecord[]>([]);

  useEffect(() => {
    const fetchTestimonials = async () => {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_approved', true)
        .order('created_at', { ascending: false })
        .limit(6);

      if (!error && data) setTestimonials(data as TestimonialRecord[]);
    };

    fetchTestimonials();
  }, []);

  const howItWorks = [
    {
      step: "1",
      title: "Select Dates",
      description: "Choose your travel dates and see instant pricing"
    },
    {
      step: "2", 
      title: "Dog Details",
      description: "Share your dog's info and vaccination records"
    },
    {
      step: "3",
      title: "Drop & Go",
      description: "Drop off between 8-11 AM and enjoy your trip worry-free"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-primary/5 to-background py-20 lg:py-32 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute -top-20 -right-20 w-96 h-96 bg-gradient-primary opacity-10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-20 -left-20 w-96 h-96 bg-gradient-hero opacity-10 rounded-full blur-3xl"
          />
          
          {/* Floating Sparkles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.7,
              }}
              className={`absolute ${
                i % 2 === 0 ? 'text-primary' : 'text-yellow-400'
              }`}
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + i * 8}%`
              }}
            >
              <Sparkles className="h-4 w-4" />
            </motion.div>
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div className="space-y-8">
              <motion.div variants={itemVariants} className="space-y-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 150 }}
                >
                  <Badge variant="secondary" className="text-sm bg-gradient-primary text-primary-foreground shadow-glow">
                    <Zap className="mr-1 h-3 w-3" />
                    ₹1000/day • No Hidden Charges
                  </Badge>
                </motion.div>
                
                <motion.h1 
                  variants={itemVariants}
                  className="text-4xl lg:text-6xl font-bold leading-tight"
                >
                  <span className="text-foreground">A Safe & Loving Home for Your</span>{" "}
                  <motion.span 
                    className="text-gradient inline-block"
                    animate={{ 
                      backgroundPosition: ["0%", "100%", "0%"] 
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    Dog
                  </motion.span>
                  <br />
                  <motion.span 
                    className="text-gradient"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                  >
                    While You're Away
                  </motion.span>
                </motion.h1>
                
                <motion.p 
                  variants={itemVariants}
                  className="text-xl text-muted-foreground leading-relaxed"
                >
                  Professional dog boarding with flat ₹1000/day pricing. Vaccinated dogs only. 
                  Limited slots ensure personalized care and daily photo updates.
                </motion.p>
              </motion.div>
              
              {/* Trust Indicators */}
              <motion.div 
                variants={itemVariants}
                className="flex flex-wrap gap-4 text-sm"
              >
                {[
                  { icon: CheckCircle2, text: "Vaccinated Dogs Only" },
                  { icon: CheckCircle2, text: "Daily Photo Updates" },
                  { icon: CheckCircle2, text: "Limited Slots" }
                ].map((item, index) => (
                  <motion.div
                    key={item.text}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    className="flex items-center gap-2 group"
                  >
                    <item.icon className="h-4 w-4 text-success group-hover:scale-110 transition-transform" />
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                      {item.text}
                    </span>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div 
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="xl" variant="hero" asChild className="shadow-button">
                    <Link to="/booking">
                      Book Now
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="xl" variant="outline" asChild>
                    <Link to="/services">
                      <Calendar className="mr-2 h-5 w-5" />
                      Check Availability
                    </Link>
                  </Button>
                </motion.div>
              </motion.div>

              <motion.p 
                variants={itemVariants}
                className="text-sm text-muted-foreground"
              >
                📍 <strong>Located in:</strong> Indiranagar, Bangalore • Most weekends fill fast — book early
              </motion.p>
            </div>

            {/* Hero Image */}
            <motion.div 
              variants={itemVariants}
              className="relative"
            >
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden shadow-card"
              >
                <img 
                  src={heroImage} 
                  alt="Happy dogs playing in our safe boarding facility"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              {/* Floating price card */}
              <motion.div
                initial={{ opacity: 0, scale: 0, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 1.2, type: "spring", stiffness: 150 }}
                whileHover={{ scale: 1.05, rotate: 2 }}
              >
                <Card className="absolute -bottom-6 -left-6 lg:-bottom-8 lg:-left-8 bg-background shadow-card">
                  <CardContent className="p-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">₹1000</div>
                      <div className="text-sm text-muted-foreground">per day</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4 mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold">How It Works</h2>
            <p className="text-xl text-muted-foreground">Simple 3-step process to book your dog's stay</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <Card className="text-center shadow-soft hover:shadow-card transition-all duration-300 glass">
                  <CardContent className="p-8">
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.3, type: "spring", stiffness: 150 }}
                      className="w-16 h-16 bg-gradient-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-glow"
                    >
                      {step.step}
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4 mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold">Why Choose PawCare?</h2>
            <p className="text-xl text-muted-foreground">Professional care your dog deserves</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <Card className="text-center shadow-soft hover:shadow-card transition-all duration-300 glass h-full">
                    <CardContent className="p-6">
                      <motion.div 
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                        className="w-12 h-12 bg-gradient-primary text-primary-foreground rounded-lg flex items-center justify-center mx-auto mb-4 shadow-glow"
                      >
                        <Icon className="h-6 w-6" />
                      </motion.div>
                      <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4 mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold">Happy Pet Parents</h2>
            <p className="text-xl text-muted-foreground">See what our customers say about us</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, rotateY: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Card className="shadow-soft hover:shadow-card transition-all duration-300 glass h-full">
                  <CardContent className="p-6">
                    <motion.div 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.3 }}
                      className="flex items-center mb-4"
                    >
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0, rotate: -180 }}
                          whileInView={{ scale: 1, rotate: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.2 + 0.4 + i * 0.1, type: "spring", stiffness: 200 }}
                        >
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        </motion.div>
                      ))}
                    </motion.div>
                    <p className="text-muted-foreground mb-4 italic">"{testimonial.review_text}"</p>
                    <div>
                      <p className="font-semibold">{testimonial.customer_name}</p>
                      <p className="text-sm text-muted-foreground">Verified Customer</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary-hover to-primary opacity-90" />
        
        {/* Animated background elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -100, 0],
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                delay: i * 0.8,
                
              }}
              className="absolute text-white/20"
              style={{
                left: `${10 + i * 12}%`,
                top: `${20 + (i % 3) * 20}%`
              }}
            >
              <Heart className="h-8 w-8" />
            </motion.div>
          ))}
        </div>
        
        <div className="container mx-auto px-4 text-center space-y-8 relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl lg:text-4xl font-bold"
          >
            Ready to Book Your Dog's Stay?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl opacity-90 max-w-2xl mx-auto"
          >
            Join hundreds of happy pet parents who trust us with their furry family members
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="xl" variant="secondary" asChild className="shadow-xl">
                <Link to="/booking">
                  Book Now - ₹1000/day
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="xl" variant="outline" className="border-white text-white hover:bg-white hover:text-primary shadow-xl" asChild>
                <Link to="/gallery">
                  View Our Facility
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;