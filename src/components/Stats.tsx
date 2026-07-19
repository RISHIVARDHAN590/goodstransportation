import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useRef, useState } from "react";
import { useCounter } from "@/hooks/useCounter";

const AnimatedStat = ({ number, label, description, delay }: { number: string; label: string; description: string; delay: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const statRef = useRef<HTMLDivElement>(null);
  
  // Extract numeric value from string
  const numericValue = parseInt(number.replace(/[^0-9]/g, ''));
  const counter = useCounter(isVisible ? numericValue : 0, 2000);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.5 }
    );

    if (statRef.current) {
      observer.observe(statRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  const formatNumber = (num: number) => {
    if (number.includes(',')) {
      return num.toLocaleString();
    }
    return num.toString();
  };

  const renderValue = () => {
    if (number === "24/7") {
      return "24/7";
    } else if (number.includes('%')) {
      return `${counter}%`;
    } else if (number.includes('+')) {
      return `${formatNumber(counter)}+`;
    }
    return formatNumber(counter);
  };

  return (
    <Card 
      ref={statRef}
      className={`bg-white/10 backdrop-blur-sm border-white/20 text-center group hover:bg-white/20 hover:scale-105 transition-all duration-500 cursor-pointer ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <CardContent className="p-8">
        <div className="text-4xl md:text-5xl font-bold text-accent mb-2 group-hover:scale-110 transition-transform duration-300">
          {renderValue()}
        </div>
        <div className="text-xl font-semibold text-primary-foreground mb-2">
          {label}
        </div>
        <div className="text-sm text-primary-foreground/70">
          {description}
        </div>
      </CardContent>
    </Card>
  );
};

const Stats = () => {
  const stats = [
    {
      number: "10,000+",
      label: "Active Vehicles",
      description: "Trucks and logistics vehicles on our platform"
    },
    {
      number: "50,000+",
      label: "Successful Deliveries",
      description: "Packages delivered safely and on time"
    },
    {
      number: "40%",
      label: "Cost Reduction",
      description: "Average savings through optimized routing"
    },
    {
      number: "24/7",
      label: "Support",
      description: "Round-the-clock customer assistance"
    }
  ];

  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-accent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
      
      <div className="container px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-foreground">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Join thousands of businesses already optimizing their logistics operations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <AnimatedStat
              key={index}
              number={stat.number}
              label={stat.label}
              description={stat.description}
              delay={index * 150}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;