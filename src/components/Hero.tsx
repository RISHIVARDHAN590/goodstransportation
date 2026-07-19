import { Button } from "@/components/ui/button";
import { ArrowRight, Truck, Package, Route } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-transportation.jpg";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/75 to-accent/80" />
      </div>

      {/* Content */}
      <div className="relative">
        <div className="container px-4 py-24 md:py-32 lg:py-40">
          <div className="mx-auto max-w-3xl text-center text-white">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
                Optimize Your
                <span className="block text-accent"> Transportation </span>
                Network
              </h1>
            </div>
            
            <div className="animate-fade-in-up-delay">
              <p className="mt-6 text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
                Eliminate empty return trips and maximize vehicle utilization. 
                Connect transporters, businesses, and customers on our intelligent logistics platform.
              </p>
            </div>

            <div className="mt-8 flex flex-col lg:flex-row gap-8 justify-center items-center animate-fade-in-up-delay">
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex flex-col gap-2">
                  <span className="text-sm text-white/70 font-medium text-center">New Customer?</span>
                  <Button size="lg" variant="secondary" asChild className="text-lg px-8 hover:scale-105 transition-transform duration-300">
                    <Link to="/signup">
                      Start Shipping
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-sm text-white/70 font-medium text-center">Existing Order?</span>
                  <Button size="lg" variant="outline" asChild className="text-lg px-8 border-white/30 text-white hover:bg-white/10 hover:scale-105 transition-transform duration-300">
                    <Link to="/tracking">
                      Track Shipment
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-6 lg:ml-6 lg:pl-6 lg:border-l lg:border-white/20">
                <div className="text-center group">
                  <div className="text-2xl font-bold text-accent group-hover:scale-110 transition-transform duration-300">98%</div>
                  <div className="text-xs text-white/80">On-Time</div>
                </div>
                <div className="text-center group">
                  <div className="text-2xl font-bold text-accent group-hover:scale-110 transition-transform duration-300">4.9★</div>
                  <div className="text-xs text-white/80">Rating</div>
                </div>
                <div className="text-center group">
                  <div className="text-2xl font-bold text-accent group-hover:scale-110 transition-transform duration-300">24/7</div>
                  <div className="text-xs text-white/80">Support</div>
                </div>
              </div>
            </div>

            {/* Feature Icons */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center animate-fade-in-up-delay group cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300">
                  <Truck className="h-8 w-8 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors duration-300">Smart Routing</h3>
                <p className="text-white/80 text-sm">
                  AI-powered route optimization for maximum efficiency
                </p>
              </div>

              <div className="flex flex-col items-center text-center animate-fade-in-up-delay group cursor-pointer" style={{ animationDelay: '0.3s' }}>
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300">
                  <Package className="h-8 w-8 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors duration-300">Return Trip Booking</h3>
                <p className="text-white/80 text-sm">
                  Utilize empty return trips to reduce costs
                </p>
              </div>

              <div className="flex flex-col items-center text-center animate-fade-in-up-delay group cursor-pointer" style={{ animationDelay: '0.4s' }}>
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300">
                  <Route className="h-8 w-8 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors duration-300">Real-time Tracking</h3>
                <p className="text-white/80 text-sm">
                  Complete visibility throughout the journey
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;