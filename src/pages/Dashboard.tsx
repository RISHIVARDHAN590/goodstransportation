import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Truck, Package, Route, DollarSign, Calendar, MapPin, Clock, TrendingUp } from "lucide-react";

const Dashboard = () => {
  // Mock data - Replace with real data from Supabase when connected
  const stats = [
    {
      title: "Active Shipments",
      value: "24",
      change: "+12%",
      icon: Package,
      color: "text-primary"
    },
    {
      title: "Fleet Vehicles",
      value: "8",
      change: "+2",
      icon: Truck,
      color: "text-accent"
    },
    {
      title: "Routes Optimized",
      value: "156",
      change: "+23%",
      icon: Route,
      color: "text-success"
    },
    {
      title: "Cost Savings",
      value: "$12,450",
      change: "+18%",
      icon: DollarSign,
      color: "text-primary"
    }
  ];

  const recentShipments = [
    {
      id: "SH001",
      from: "Mumbai",
      to: "Delhi",
      status: "In Transit",
      driver: "Raj Kumar",
      eta: "2 hours",
      progress: 75
    },
    {
      id: "SH002",
      from: "Chennai",
      to: "Bangalore",
      status: "Delivered",
      driver: "Priya Singh",
      eta: "Completed",
      progress: 100
    },
    {
      id: "SH003",
      from: "Kolkata",
      to: "Hyderabad",
      status: "Pending",
      driver: "Amit Sharma",
      eta: "6 hours",
      progress: 0
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered": return "bg-success text-success-foreground";
      case "In Transit": return "bg-primary text-primary-foreground";
      case "Pending": return "bg-warning text-warning-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b">
        <div className="container px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground mt-1">
                Welcome back! Here's what's happening with your logistics operations.
              </p>
            </div>
            <div className="flex space-x-3 mt-4 md:mt-0">
              <Button variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Pickup
              </Button>
              <Button>
                <Package className="h-4 w-4 mr-2" />
                New Shipment
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-gradient-card border-0 shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-success flex items-center mt-1">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {stat.change}
                    </p>
                  </div>
                  <div className={`p-3 rounded-lg bg-background`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Shipments */}
          <div className="lg:col-span-2">
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle>Recent Shipments</CardTitle>
                <CardDescription>
                  Track your latest logistics operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentShipments.map((shipment) => (
                    <div key={shipment.id} className="flex items-center justify-between p-4 bg-background rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="font-semibold">{shipment.id}</span>
                          <Badge className={getStatusColor(shipment.status)}>
                            {shipment.status}
                          </Badge>
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground space-x-4">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {shipment.from} → {shipment.to}
                          </div>
                          <div className="flex items-center">
                            <Truck className="h-4 w-4 mr-1" />
                            {shipment.driver}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {shipment.eta}
                          </div>
                        </div>
                        {shipment.status === "In Transit" && (
                          <div className="mt-2">
                            <div className="w-full bg-muted rounded-full h-2">
                              <div 
                                className="bg-primary h-2 rounded-full transition-all duration-300" 
                                style={{ width: `${shipment.progress}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                  Common tasks and shortcuts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <Package className="h-4 w-4 mr-2" />
                  Create New Shipment
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Route className="h-4 w-4 mr-2" />
                  Plan Route
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Truck className="h-4 w-4 mr-2" />
                  Manage Fleet
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Pickup
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-primary text-primary-foreground border-0">
              <CardHeader>
                <CardTitle>Upgrade Your Plan</CardTitle>
                <CardDescription className="text-primary-foreground/80">
                  Unlock advanced features and unlimited shipments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="secondary" className="w-full">
                  View Plans
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;