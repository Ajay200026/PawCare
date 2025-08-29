import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useState, useMemo } from 'react';

const Gallery = () => {
  // Mock gallery data - in a real app, these would come from a CMS or API
  const galleryImages = useMemo(() => ([
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&h=600&fit=crop&crop=center",
      caption: "Spacious indoor play area with comfortable seating",
      category: "Indoor Spaces"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&h=600&fit=crop&crop=center",
      caption: "Happy dogs playing together in our supervised environment",
      category: "Playtime"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&h=600&fit=crop&crop=center",
      caption: "Clean and comfortable sleeping areas",
      category: "Rest Areas"
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=800&h=600&fit=crop&crop=center",
      caption: "Individual feeding stations for meal times",
      category: "Feeding"
    },
    {
      id: 5,
      url: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=600&fit=crop&crop=center",
      caption: "Safe outdoor exercise area with natural lighting",
      category: "Outdoor"
    },
    {
      id: 6,
      url: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&h=600&fit=crop&crop=center",
      caption: "Professional grooming and hygiene facilities",
      category: "Care"
    },
    {
      id: 7,
      url: "https://images.unsplash.com/photo-1534361960057-19889db9621e?w=800&h=600&fit=crop&crop=center",
      caption: "Dogs of all sizes welcome in our inclusive environment",
      category: "Playtime"
    },
    {
      id: 8,
      url: "https://images.unsplash.com/photo-1601758174114-e711c0cbaa69?w=800&h=600&fit=crop&crop=center",
      caption: "Supervised social interaction and exercise",
      category: "Activities"
    }
  ]), []);

  const categories = ["All", "Indoor Spaces", "Playtime", "Rest Areas", "Feeding", "Outdoor", "Care", "Activities"];

  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredImages = useMemo(() => {
    if (selectedCategory === "All") return galleryImages;
    return galleryImages.filter((img) => img.category === selectedCategory);
  }, [selectedCategory, galleryImages]);

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Video Section */}
        <section className="mb-16">
          <Badge variant="secondary" className="text-sm mb-3">Facility Video</Badge>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Take a Quick Look</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            We’ll showcase a short video here. Add your video file at <code>/public/gallery-intro.mp4</code>.
          </p>
          <div className="aspect-video rounded-xl overflow-hidden bg-muted">
            <video controls className="w-full h-full" poster="/placeholder.svg">
              <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </section>
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="text-sm">
            Our Facilities
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold">
            See Our Safe & Clean Facilities
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Take a virtual tour of our dog boarding facility. Every photo shows our commitment 
            to providing a safe, clean, and loving environment for your furry friend.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setSelectedCategory(category)}
              variant={category === selectedCategory ? "default" : "outline"}
              size="sm"
              className="mb-2"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredImages.map((image) => (
            <Card key={image.id} className="group overflow-hidden shadow-soft hover:shadow-card transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src={image.url}
                  alt={image.caption}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="text-xs">
                    {image.category}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {image.caption}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Section */}
        <section className="mb-16">
          <Card className="bg-muted/30 border-none shadow-soft">
            <CardContent className="p-8 text-center space-y-6">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                <Heart className="h-8 w-8" />
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Transparency & Trust</h3>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  We believe in complete transparency. These real photos show exactly where your dog will stay, 
                  play, eat, and rest. We maintain the same high standards every single day.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Real Photos</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-primary">Daily</div>
                  <div className="text-sm text-muted-foreground">Deep Cleaning</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Supervision</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Virtual Tour CTA */}
        <section className="text-center space-y-8">
          <Card className="bg-gradient-to-r from-primary to-primary-hover text-white border-none shadow-card">
            <CardContent className="p-12 space-y-6">
              <h2 className="text-3xl font-bold">Want to Visit in Person?</h2>
              <p className="text-xl opacity-90 max-w-xl mx-auto">
                Schedule a visit to see our facility firsthand. We're proud to show you where your dog will stay 
                and meet our caring team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="xl" variant="secondary" asChild>
                  <Link to="/contact">
                    Schedule Visit
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="xl" variant="outline" className="border-white text-white hover:bg-white hover:text-primary" asChild>
                  <Link to="/booking">
                    Book Now
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Gallery;