import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar, ArrowLeft, ArrowRight, CheckCircle2, Clock, Shield, Heart, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

type BookingStep = 'dates' | 'dog' | 'owner' | 'review';

interface BookingData {
  checkIn: string;
  checkOut: string;
  dogName: string;
  breed: string;
  age: string;
  weight: string;
  temperament: string;
  foodInstructions: string;
  medicalNotes: string;
  vaccinationExpiry: string;
  ownerName: string;
  phone: string;
  email: string;
  agreedToPolicy: boolean;
}

const Booking = () => {
  const [currentStep, setCurrentStep] = useState<BookingStep>('dates');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const [bookingData, setBookingData] = useState<BookingData>({
    checkIn: '',
    checkOut: '',
    dogName: '',
    breed: '',
    age: '',
    weight: '',
    temperament: '',
    foodInstructions: '',
    medicalNotes: '',
    vaccinationExpiry: '',
    ownerName: '',
    phone: '',
    email: '',
    agreedToPolicy: false
  });

  const calculateTotal = () => {
    if (!bookingData.checkIn || !bookingData.checkOut) return 0;
    const checkIn = new Date(bookingData.checkIn);
    const checkOut = new Date(bookingData.checkOut);
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays * 1000;
  };

  const steps = [
    { id: 'dates', title: 'Select Dates', icon: Calendar },
    { id: 'dog', title: 'Dog Details', icon: Shield },
    { id: 'owner', title: 'Your Details', icon: CheckCircle2 },
    { id: 'review', title: 'Review & Pay', icon: CheckCircle2 }
  ];

  const currentStepIndex = steps.findIndex(step => step.id === currentStep);
  const canProceedFromDates = bookingData.checkIn && bookingData.checkOut;
  const canProceedFromDog = bookingData.dogName && bookingData.vaccinationExpiry;
  const canProceedFromOwner = bookingData.ownerName && bookingData.phone && bookingData.email && bookingData.agreedToPolicy;

  const handleNext = () => {
    const stepOrder: BookingStep[] = ['dates', 'dog', 'owner', 'review'];
    const currentIndex = stepOrder.indexOf(currentStep);
    if (currentIndex < stepOrder.length - 1) {
      setCurrentStep(stepOrder[currentIndex + 1]);
    }
  };

  const handleBack = () => {
    const stepOrder: BookingStep[] = ['dates', 'dog', 'owner', 'review'];
    const currentIndex = stepOrder.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(stepOrder[currentIndex - 1]);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke('create-booking', {
        body: {
          checkIn: bookingData.checkIn,
          checkOut: bookingData.checkOut,
          dogName: bookingData.dogName,
          breed: bookingData.breed,
          age: bookingData.age,
          weight: bookingData.weight,
          temperament: bookingData.temperament,
          foodInstructions: bookingData.foodInstructions,
          medicalNotes: bookingData.medicalNotes,
          vaccinationExpiry: bookingData.vaccinationExpiry,
          ownerName: bookingData.ownerName,
          phone: bookingData.phone,
          email: bookingData.email,
        }
      });

      if (error) throw error;

      toast({
        title: "Booking Confirmed! 🎉",
        description: "You'll receive a WhatsApp confirmation shortly with all the details.",
      });

      // Navigate to success page or home
      navigate('/', { state: { bookingSuccess: true, bookingId: data.bookingId } });
    } catch (error: any) {
      toast({
        title: "Booking Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/5 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Book Your Dog's Stay
            </h1>
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <p className="text-lg text-muted-foreground">Premium care with love and attention</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Booking Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Steps */}
            <Card className="border-2 border-primary/10 shadow-xl bg-gradient-to-r from-card to-card/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  {steps.map((step, index) => {
                    const Icon = step.icon;
                    const isActive = step.id === currentStep;
                    const isCompleted = index < currentStepIndex;
                    
                    return (
                      <div key={step.id} className="flex items-center">
                        <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                          isActive ? 'bg-primary text-primary-foreground' :
                          isCompleted ? 'bg-success text-success-foreground' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="ml-3 hidden sm:block">
                          <p className={`text-sm font-medium ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>
                            {step.title}
                          </p>
                        </div>
                        {index < steps.length - 1 && (
                          <div className={`w-8 h-px mx-4 ${isCompleted ? 'bg-success' : 'bg-border'}`} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Step Content */}
            {currentStep === 'dates' && (
              <Card className="border-2 border-primary/20 shadow-xl bg-gradient-to-br from-card to-card/90">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10">
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    Select Your Dates
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="checkIn">Check-in Date</Label>
                      <Input
                        id="checkIn"
                        type="date"
                        min={today}
                        value={bookingData.checkIn}
                        onChange={(e) => setBookingData({...bookingData, checkIn: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="checkOut">Check-out Date</Label>
                      <Input
                        id="checkOut"
                        type="date"
                        min={bookingData.checkIn || today}
                        value={bookingData.checkOut}
                        onChange={(e) => setBookingData({...bookingData, checkOut: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="mr-2 h-4 w-4" />
                      <span>Check-in: 8-11 AM • Check-out: 4-7 PM</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {currentStep === 'dog' && (
              <Card className="border-2 border-primary/20 shadow-xl bg-gradient-to-br from-card to-card/90">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10">
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    Tell Us About Your Dog
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="dogName">Dog's Name *</Label>
                      <Input
                        id="dogName"
                        value={bookingData.dogName}
                        onChange={(e) => setBookingData({...bookingData, dogName: e.target.value})}
                        placeholder="Enter your dog's name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="breed">Breed</Label>
                      <Input
                        id="breed"
                        value={bookingData.breed}
                        onChange={(e) => setBookingData({...bookingData, breed: e.target.value})}
                        placeholder="e.g., Golden Retriever"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="age">Age</Label>
                      <Input
                        id="age"
                        value={bookingData.age}
                        onChange={(e) => setBookingData({...bookingData, age: e.target.value})}
                        placeholder="e.g., 2 years"
                      />
                    </div>
                    <div>
                      <Label htmlFor="weight">Weight</Label>
                      <Input
                        id="weight"
                        value={bookingData.weight}
                        onChange={(e) => setBookingData({...bookingData, weight: e.target.value})}
                        placeholder="e.g., 25 kg"
                      />
                    </div>
                    <div>
                      <Label htmlFor="temperament">Temperament</Label>
                      <Select value={bookingData.temperament} onValueChange={(value) => setBookingData({...bookingData, temperament: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="friendly">Friendly</SelectItem>
                          <SelectItem value="calm">Calm</SelectItem>
                          <SelectItem value="energetic">Energetic</SelectItem>
                          <SelectItem value="shy">Shy</SelectItem>
                          <SelectItem value="aggressive">Needs Special Attention</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="vaccinationExpiry">Vaccination Expiry Date *</Label>
                    <Input
                      id="vaccinationExpiry"
                      type="date"
                      min={today}
                      value={bookingData.vaccinationExpiry}
                      onChange={(e) => setBookingData({...bookingData, vaccinationExpiry: e.target.value})}
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      Vaccination must be valid during the stay period
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="foodInstructions">Food Instructions</Label>
                    <Textarea
                      id="foodInstructions"
                      value={bookingData.foodInstructions}
                      onChange={(e) => setBookingData({...bookingData, foodInstructions: e.target.value})}
                      placeholder="Please specify feeding schedule, food type, treats, allergies, etc."
                    />
                  </div>

                  <div>
                    <Label htmlFor="medicalNotes">Medical Notes</Label>
                    <Textarea
                      id="medicalNotes"
                      value={bookingData.medicalNotes}
                      onChange={(e) => setBookingData({...bookingData, medicalNotes: e.target.value})}
                      placeholder="Any medications, health conditions, or special care instructions"
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {currentStep === 'owner' && (
              <Card className="border-2 border-primary/20 shadow-xl bg-gradient-to-br from-card to-card/90">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10">
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    Your Contact Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="ownerName">Full Name *</Label>
                    <Input
                      id="ownerName"
                      value={bookingData.ownerName}
                      onChange={(e) => setBookingData({...bookingData, ownerName: e.target.value})}
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">WhatsApp Phone Number *</Label>
                    <Input
                      id="phone"
                      value={bookingData.phone}
                      onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                      placeholder="+91 98765 43210"
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      We'll send daily updates and booking confirmation on WhatsApp
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={bookingData.email}
                      onChange={(e) => setBookingData({...bookingData, email: e.target.value})}
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div className="bg-muted/50 p-4 rounded-lg space-y-3">
                    <h4 className="font-medium">Booking Policy</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Vaccination proof required (must be valid during stay)</li>
                      <li>• Check-in: 8-11 AM, Check-out: 4-7 PM</li>
                      <li>• Free cancellation up to 48 hours before check-in</li>
                      <li>• Emergency vet will be contacted if needed</li>
                    </ul>
                    <div className="flex items-start space-x-2 pt-2">
                      <Checkbox
                        id="policy"
                        checked={bookingData.agreedToPolicy}
                        onCheckedChange={(checked) => setBookingData({...bookingData, agreedToPolicy: checked as boolean})}
                      />
                      <Label htmlFor="policy" className="text-sm leading-relaxed">
                        I confirm my dog's vaccinations are up to date and I agree to the check-in (8-11 AM) & check-out (4-7 PM) timings and cancellation policy.
                      </Label>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {currentStep === 'review' && (
              <Card className="border-2 border-success/30 shadow-xl bg-gradient-to-br from-card to-success/5">
                <CardHeader className="bg-gradient-to-r from-success/10 to-success/20">
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-success" />
                    Review Your Booking
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Booking Details</h4>
                      <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                        <div className="flex justify-between">
                          <span>Check-in:</span>
                          <span>{new Date(bookingData.checkIn).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Check-out:</span>
                          <span>{new Date(bookingData.checkOut).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Duration:</span>
                          <span>{Math.ceil((new Date(bookingData.checkOut).getTime() - new Date(bookingData.checkIn).getTime()) / (1000 * 60 * 60 * 24))} days</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Dog Information</h4>
                      <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                        <div className="flex justify-between">
                          <span>Name:</span>
                          <span>{bookingData.dogName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Breed:</span>
                          <span>{bookingData.breed || 'Not specified'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Temperament:</span>
                          <span>{bookingData.temperament || 'Not specified'}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Contact Information</h4>
                      <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                        <div className="flex justify-between">
                          <span>Owner:</span>
                          <span>{bookingData.ownerName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Phone:</span>
                          <span>{bookingData.phone}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Email:</span>
                          <span>{bookingData.email}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button 
                    className="w-full bg-gradient-to-r from-success to-success/80 hover:from-success/90 hover:to-success/70 text-white shadow-lg hover:shadow-xl transition-all duration-300" 
                    size="lg" 
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>Processing... ⏳</>
                    ) : (
                      <>Confirm Booking & Pay ₹{calculateTotal().toLocaleString()} 🐾</>
                    )}
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Navigation */}
            <div className="flex justify-between">
              <Button 
                variant="outline" 
                onClick={handleBack}
                disabled={currentStep === 'dates'}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              
              {currentStep !== 'review' && (
                <Button 
                  onClick={handleNext}
                  disabled={
                    (currentStep === 'dates' && !canProceedFromDates) ||
                    (currentStep === 'dog' && !canProceedFromDog) ||
                    (currentStep === 'owner' && !canProceedFromOwner)
                  }
                >
                  Continue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 border-2 border-primary/20 shadow-2xl bg-gradient-to-br from-card to-primary/5">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-primary/20">
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Sparkles className="h-5 w-5" />
                  Booking Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {bookingData.checkIn && bookingData.checkOut ? (
                  <>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Check-in:</span>
                        <span>{new Date(bookingData.checkIn).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Check-out:</span>
                        <span>{new Date(bookingData.checkOut).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Duration:</span>
                        <span>{Math.ceil((new Date(bookingData.checkOut).getTime() - new Date(bookingData.checkIn).getTime()) / (1000 * 60 * 60 * 24))} days</span>
                      </div>
                    </div>
                    
                    <hr />
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Rate per day:</span>
                        <span>₹1,000</span>
                      </div>
                      <div className="flex justify-between font-semibold text-lg">
                        <span>Total:</span>
                        <span>₹{calculateTotal().toLocaleString()}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-muted-foreground text-center py-8">
                    Select dates to see pricing
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;