import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Star, Heart, Sparkles, MessageCircle, PawPrint } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface Testimonial {
  id: string;
  customer_name: string;
  rating: number;
  review_text: string;
  created_at: string;
}

interface ReviewForm {
  customerName: string;
  customerEmail: string;
  rating: number;
  reviewText: string;
}

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const { toast } = useToast();
  const [reviewForm, setReviewForm] = useState<ReviewForm>({
    customerName: '',
    customerEmail: '',
    rating: 5,
    reviewText: ''
  });

  useEffect(() => {
    fetchTestimonials();
    
    const channel = supabase
      .channel('testimonials-changes')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'testimonials',
          filter: 'is_approved=eq.true'
        },
        (payload) => {
          setTestimonials(prev => [payload.new as Testimonial, ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchTestimonials = async () => {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_approved', true)
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      setTestimonials(data || []);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    }
  };

  const handleSubmitReview = async () => {
    if (!reviewForm.customerName || !reviewForm.reviewText) {
      toast({
        title: "Missing Information",
        description: "Please fill in your name and review.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke('submit-review', {
        body: {
          customerName: reviewForm.customerName,
          customerEmail: reviewForm.customerEmail,
          rating: reviewForm.rating,
          reviewText: reviewForm.reviewText,
        }
      });

      if (error) throw error;

      toast({
        title: "Review Submitted! 🎉",
        description: "Thank you for your feedback!",
      });

      setReviewForm({
        customerName: '',
        customerEmail: '',
        rating: 5,
        reviewText: ''
      });
      setShowForm(false);
      fetchTestimonials();
    } catch (error: any) {
      toast({
        title: "Submission Failed",
        description: error.message || "Something went wrong.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/5 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Heart className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              What Pet Parents Say
            </h1>
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Real experiences from our beloved pet parents
          </p>
          
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white shadow-lg hover:shadow-xl transition-all duration-300"
            size="lg"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Share Your Experience
          </Button>
        </div>

        {showForm && (
          <Card className="max-w-2xl mx-auto mb-16 border-2 border-primary/20 shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PawPrint className="h-5 w-5" />
                Share Your Experience
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="customerName">Your Name *</Label>
                  <Input
                    id="customerName"
                    value={reviewForm.customerName}
                    onChange={(e) => setReviewForm({...reviewForm, customerName: e.target.value})}
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <Label htmlFor="customerEmail">Email (optional)</Label>
                  <Input
                    id="customerEmail"
                    type="email"
                    value={reviewForm.customerEmail}
                    onChange={(e) => setReviewForm({...reviewForm, customerEmail: e.target.value})}
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <Label className="block mb-2">Rating</Label>
                <div className="flex gap-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setReviewForm({...reviewForm, rating: i + 1})}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`h-8 w-8 ${
                          i < reviewForm.rating 
                            ? 'fill-yellow-400 text-yellow-400' 
                            : 'text-muted-foreground hover:text-yellow-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="reviewText">Your Review *</Label>
                <Textarea
                  id="reviewText"
                  value={reviewForm.reviewText}
                  onChange={(e) => setReviewForm({...reviewForm, reviewText: e.target.value})}
                  placeholder="Tell us about your experience..."
                  className="min-h-[120px]"
                />
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={handleSubmitReview}
                  disabled={isSubmitting}
                  className="flex-1"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Review'}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowForm(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card 
              key={testimonial.id} 
              className="h-full border-2 border-primary/10 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    {renderStars(testimonial.rating)}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {new Date(testimonial.created_at).toLocaleDateString()}
                  </span>
                </div>
                
                <blockquote className="text-foreground leading-relaxed">
                  "{testimonial.review_text}"
                </blockquote>
                
                <div className="flex items-center gap-2 pt-4 border-t">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                    <Heart className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.customer_name}</p>
                    <p className="text-sm text-muted-foreground">Verified Customer</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {testimonials.length === 0 && (
          <div className="text-center py-16">
            <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-xl text-muted-foreground">
              Be the first to share your experience with PawCare!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Testimonials;