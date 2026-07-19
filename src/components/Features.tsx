import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Package, Route, Shield, Clock, DollarSign, Users, BarChart } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const Features = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);
  const features = [
    {
      icon: Truck,
      title: "Vehicle Management",
      description: "Comprehensive fleet management with real-time vehicle tracking and maintenance scheduling.",
      color: "text-primary"
    },
    {
      icon: Package,
      title: "Cargo Optimization",
      description: "Smart load planning and space utilization to maximize vehicle capacity and reduce costs.",
      color: "text-accent"
    },
    {
      icon: Route,
      title: "Route Planning",
      description: "AI-powered route optimization considering traffic, fuel costs, and delivery windows.",
      color: "text-success"
    },
    {
      icon: Shield,
      title: "Secure Transport",
      description: "End-to-end security with insurance coverage and real-time monitoring of valuable cargo.",
      color: "text-primary"
    },
    {
      icon: Clock,
      title: "On-Time Delivery",
      description: "Automated scheduling and proactive notifications ensure timely deliveries every time.",
      color: "text-accent"
    },
    {
      icon: DollarSign,
      title: "Cost Reduction",
      description: "Reduce transportation costs by up to 40% through shared return trips and optimized routes.",
      color: "text-success"
    },
    {
      icon: Users,
      title: "Multi-Platform",
      description: "Connect transporters, businesses, and customers on a unified platform for seamless collaboration.",
      color: "text-primary"
    },
    {
      icon: BarChart,
      title: "Analytics Dashboard",
      description: "Comprehensive reporting and analytics to track performance and identify optimization opportunities.",
      color: "text-accent"
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Powerful Features for Modern Logistics
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to streamline your transportation operations and maximize efficiency
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className={`group hover:shadow-xl hover:-translate-y-2 transition-all duration-500 bg-gradient-card border-0 cursor-pointer ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CardHeader className="pb-4">
                <div className={`w-12 h-12 rounded-lg bg-background flex items-center justify-center mb-3 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <feature.icon className={`h-6 w-6 ${feature.color} group-hover:scale-110 transition-transform duration-300`} />
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors duration-300">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;