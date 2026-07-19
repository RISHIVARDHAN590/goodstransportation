import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Package, Truck, MapPin, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";

interface BookingDetails {
  contactNumber: string;
  trackingId?: string;
  receiptId?: string;
  pickupLocation?: string;
  dropLocation?: string;
}

const Tracking = () => {
  const [trackingNumber, setTrackingNumber] = useState<string>(() => localStorage.getItem("latestTrackingNumber") ?? "");
  const [isTracking, setIsTracking] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);
  const [smsStatus, setSmsStatus] = useState("");

  useEffect(() => {
    const storedBooking = localStorage.getItem("latestBooking");
    if (storedBooking) {
      const parsed = JSON.parse(storedBooking) as BookingDetails;
      setBookingDetails(parsed);
      setSmsStatus(`SMS sent to ${parsed.contactNumber} with Tracking ID ${parsed.trackingId}`);
      if (!trackingNumber && parsed.trackingId) {
        setTrackingNumber(parsed.trackingId);
      }
    }
  }, [trackingNumber]);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      setIsTracking(true);
      // Persist latest tracking number and create a mock booking if none exists
      localStorage.setItem("latestTrackingNumber", trackingNumber);

      const existing = localStorage.getItem("latestBooking");
      if (!existing) {
        const mock: BookingDetails = {
          contactNumber: "+1-555-1234",
          trackingId: trackingNumber,
          receiptId: `RCPT-${Math.random().toString(36).slice(2, 9).toUpperCase()}`,
          pickupLocation: "Warehouse A",
          dropLocation: "Customer Address",
        };
        localStorage.setItem("latestBooking", JSON.stringify(mock));
        setBookingDetails(mock);
        setSmsStatus(`SMS sent to ${mock.contactNumber} with Tracking ID ${mock.trackingId}`);
      } else {
        const parsed = JSON.parse(existing) as BookingDetails;
        setBookingDetails(parsed);
        setSmsStatus(`SMS sent to ${parsed.contactNumber} with Tracking ID ${parsed.trackingId}`);
      }
      // In a real app, this would fetch tracking data from an API
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Track Your Shipment
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              Enter your tracking number to get real-time updates on your package location and delivery status.
            </p>
            
            {/* Tracking Form */}
            <form onSubmit={handleTrack} className="max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Enter tracking number (e.g., TH123456789)"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    className="pl-10 h-12 bg-white text-foreground"
                  />
                </div>
                <Button type="submit" size="lg" variant="secondary" className="h-12 px-8">
                  Track Package
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Tracking Results */}
      {isTracking && (
        <section className="py-16 bg-background">
          <div className="container px-4">
            <div className="max-w-4xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Tracking Number: {trackingNumber}
                  </CardTitle>
                  <CardDescription>
                    Last updated: {new Date().toLocaleString()}
                  </CardDescription>
                </CardHeader>
                {bookingDetails && (
                  <div className="px-6 pt-4 pb-2 text-sm text-green-700 bg-slate-50 border-b border-slate-200">
                    {smsStatus}
                  </div>
                )}
                <CardContent>
                  {/* Tracking Timeline */}
                  <div className="space-y-8">
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                          <CheckCircle2 className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <div className="w-0.5 h-full bg-primary mt-2" />
                      </div>
                      <div className="flex-1 pb-8">
                        <h3 className="font-semibold mb-1">Package Picked Up</h3>
                        <p className="text-sm text-muted-foreground mb-1">
                          Your package has been picked up from the sender
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                          <CheckCircle2 className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <div className="w-0.5 h-full bg-primary mt-2" />
                      </div>
                      <div className="flex-1 pb-8">
                        <h3 className="font-semibold mb-1">In Transit</h3>
                        <p className="text-sm text-muted-foreground mb-1">
                          Package is on its way to the destination
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-primary animate-pulse flex items-center justify-center">
                          <Truck className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <div className="w-0.5 h-full bg-muted mt-2" />
                      </div>
                      <div className="flex-1 pb-8">
                        <h3 className="font-semibold mb-1">Out for Delivery</h3>
                        <p className="text-sm text-muted-foreground mb-1">
                          Package is out for delivery in your area
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Expected today by 6:00 PM
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                          <MapPin className="h-5 w-5 text-muted-foreground" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1 text-muted-foreground">Delivered</h3>
                        <p className="text-sm text-muted-foreground">
                          Pending delivery
                        </p>
                      </div>
                    </div>
                  </div>

                  {bookingDetails && (
                    <div className="mt-8 pt-8 border-t border-dashed border-slate-200">
                      <div className="rounded-2xl border bg-white p-6 shadow-sm">
                        <h4 className="font-semibold mb-4">Booking Receipt</h4>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <p className="text-xs text-muted-foreground">Tracking ID</p>
                            <p className="font-medium">{bookingDetails.trackingId}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Receipt ID</p>
                            <p className="font-medium">{bookingDetails.receiptId}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Pickup</p>
                            <p className="font-medium">{bookingDetails.pickupLocation}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Drop</p>
                            <p className="font-medium">{bookingDetails.dropLocation}</p>
                          </div>
                        </div>
                        <div className="mt-4 rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
                          SMS confirmation sent to <strong>{bookingDetails.contactNumber}</strong>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Shipment Details */}
                  <div className="mt-8 pt-8 border-t grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Shipment Details</h4>
                      <dl className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <dt className="text-muted-foreground">Weight:</dt>
                          <dd className="font-medium">5.2 kg</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-muted-foreground">Service Type:</dt>
                          <dd className="font-medium">Standard Delivery</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-muted-foreground">Expected Delivery:</dt>
                          <dd className="font-medium">Today, 6:00 PM</dd>
                        </div>
                      </dl>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Delivery Address</h4>
                      <p className="text-sm text-muted-foreground">
                        123 Main Street<br />
                        Apartment 4B<br />
                        New York, NY 10001<br />
                        United States
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* How to Track Section */}
      {!isTracking && (
        <section className="py-16 bg-muted/50">
          <div className="container px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">How to Track Your Shipment</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <Card>
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                      <span className="text-2xl font-bold text-primary">1</span>
                    </div>
                    <CardTitle className="text-center">Get Your Number</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-center text-muted-foreground">
                      Find your tracking number in the confirmation email or SMS you received when booking.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                      <span className="text-2xl font-bold text-primary">2</span>
                    </div>
                    <CardTitle className="text-center">Enter Number</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-center text-muted-foreground">
                      Type your tracking number in the search box above and click "Track Package".
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                      <span className="text-2xl font-bold text-primary">3</span>
                    </div>
                    <CardTitle className="text-center">View Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-center text-muted-foreground">
                      See real-time updates on your package location and estimated delivery time.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default Tracking;
