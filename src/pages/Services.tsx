import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Truck, Package, Route, Clock, Shield, BarChart3 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Services = () => {
  const services = [
    {
      icon: Truck,
      title: "Fleet Management",
      description: "Optimize your entire fleet with real-time tracking, route planning, and vehicle utilization analytics.",
      features: ["GPS tracking", "Fuel monitoring", "Maintenance scheduling"]
    },
    {
      icon: Package,
      title: "Return Trip Booking",
      description: "Maximize revenue by filling empty return trips. Connect with shippers who need the same route back.",
      features: ["Smart matching", "Instant booking", "Flexible pricing"]
    },
    {
      icon: Route,
      title: "Route Optimization",
      description: "AI-powered routing that saves time, fuel, and money while ensuring on-time deliveries.",
      features: ["Multi-stop planning", "Traffic avoidance", "Cost calculation"]
    },
    {
      icon: Clock,
      title: "Real-time Tracking",
      description: "Keep customers informed with live shipment tracking and accurate delivery time estimates.",
      features: ["Live GPS updates", "SMS notifications", "Delivery proof"]
    },
    {
      icon: Shield,
      title: "Cargo Insurance",
      description: "Protect your shipments with comprehensive insurance coverage and instant claims processing.",
      features: ["Full coverage", "Quick claims", "24/7 support"]
    },
    {
      icon: BarChart3,
      title: "Analytics & Insights",
      description: "Make data-driven decisions with detailed reports on performance, costs, and efficiency.",
      features: ["Custom reports", "KPI tracking", "Trend analysis"]
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              Complete logistics solutions designed to streamline your transportation 
              operations and maximize efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-background">
        <div className="container px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/50">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of transporters and businesses who are already optimizing 
              their logistics with TransportHub.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/signup">Create Free Account</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/tracking">Track a Shipment</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
