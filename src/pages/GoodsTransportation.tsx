import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Truck, MapPin, Package, Weight, Route, ThumbsUp, Phone, CreditCard } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useState } from "react";

const GoodsTransportation = () => {
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropLocation, setDropLocation] = useState("");
  const [goodsName, setGoodsName] = useState("");
  const [goodsWeight, setGoodsWeight] = useState("");
  const [transportMode, setTransportMode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [isBooked, setIsBooked] = useState(false);
  const [trackingId, setTrackingId] = useState("");
  const [receiptId, setReceiptId] = useState("");
  const [smsStatus, setSmsStatus] = useState("");

  // Major cities in India (reduced list for better performance)
  const indianCities = [
    "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Ahmedabad", "Chennai", "Kolkata", "Surat",
    "Pune", "Jaipur", "Lucknow", "Kanpur", "Nagpur", "Indore", "Thane", "Bhopal", "Visakhapatnam",
    "Patna", "Vadodara", "Ghaziabad", "Ludhiana", "Agra", "Nashik", "Faridabad", "Meerut", "Rajkot",
    "Kalyan-Dombivli", "Vasai-Virar", "Varanasi", "Srinagar", "Aurangabad", "Dhanbad", "Amritsar",
    "Navi Mumbai", "Allahabad", "Ranchi", "Howrah", "Coimbatore", "Jabalpur", "Gwalior", "Vijayawada",
    "Jodhpur", "Madurai", "Raipur", "Kota", "Guwahati", "Chandigarh", "Solapur", "Hubli-Dharwad",
    "Bareilly", "Moradabad", "Mysore", "Gurgaon", "Aligarh", "Jalandhar", "Tiruchirappalli", "Bhubaneswar",
    "Salem", "Mira-Bhayandar", "Warangal", "Thiruvananthapuram", "Bhiwandi", "Saharanpur", "Gorakhpur",
    "Guntur", "Bikaner", "Amravati", "Noida", "Jamshedpur", "Bhilai", "Cuttack", "Firozabad", "Kochi",
    "Nellore", "Bhavnagar", "Dehradun", "Durgapur", "Asansol", "Rourkela", "Nanded", "Kolhapur", "Ajmer"
  ].sort();

  // Transport modes with prices per km
  const transportModes = [
    { id: "roadways", name: "Roadways", pricePerKm: 5, icon: Truck },
    { id: "railways", name: "Railways", pricePerKm: 3, icon: Route },
    { id: "waterways", name: "Waterways", pricePerKm: 2, icon: Package },
    { id: "airways", name: "Airways", pricePerKm: 20, icon: MapPin }
  ];

  const calculateDistance = (pickup: string, drop: string) => {
    // Simple mock distance calculation - in real app, use actual distance API
    if (pickup && drop && pickup !== drop) {
      return Math.floor(Math.random() * 2000) + 100; // Random distance between 100-2100 km
    }
    return 0;
  };

  const distance = calculateDistance(pickupLocation, dropLocation);

  const handleBookTransportation = () => {
    const generatedTrackingId = `TH${Math.floor(100000000 + Math.random() * 900000000)}`;
    const generatedReceiptId = `RTN${Date.now()}`;
    const selectedMode = transportModes.find((mode) => mode.id === transportMode);
    const totalCost = selectedMode ? selectedMode.pricePerKm * distance : 0;
    const paymentMessage = paymentMethod === "upi"
      ? "UPI payment completed successfully"
      : "Cash payment received successfully";
    const upiUrl = `upi://pay?pa=7989066768@axl&pn=Secure%20Goods%20Transport&tn=Goods%20Transport%20Booking&am=${totalCost}&cu=INR&tr=${generatedReceiptId}`;
    const generatedQrCodeUrl = paymentMethod === "upi"
      ? `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(upiUrl)}&size=240x240`
      : "";

    const bookingData = {
      trackingId: generatedTrackingId,
      receiptId: generatedReceiptId,
      pickupLocation,
      dropLocation,
      goodsName,
      goodsWeight,
      transportMode,
      paymentMethod,
      paymentStatus: paymentMessage,
      qrCodeUrl: generatedQrCodeUrl,
      contactNumber: "8341645624",
      upiId: "7989066768@axl",
      bookedAt: new Date().toISOString(),
    };

    localStorage.setItem("latestBooking", JSON.stringify(bookingData));
    localStorage.setItem("latestTrackingNumber", generatedTrackingId);

    setTrackingId(generatedTrackingId);
    setReceiptId(generatedReceiptId);
    setPaymentStatus(paymentMessage);
    setQrCodeUrl(generatedQrCodeUrl);
    setSmsStatus(`SMS sent to 8341645624 with Tracking ID ${generatedTrackingId}`);
    setIsBooked(true);
  };

  const resetBooking = () => {
    setIsBooked(false);
    setTrackingId("");
    setReceiptId("");
    setSmsStatus("");
  };

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-hero py-20">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Goods Transportation
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              Calculate transportation costs and book shipments across India with multiple transport modes.
            </p>
          </div>
        </div>
      </section>

      {/* Transportation Form */}
      <section className="py-16 bg-background">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Transportation Details
                </CardTitle>
                <CardDescription>
                  Fill in the details to calculate transportation costs
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Pickup and Drop Locations */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="pickup">Pickup Location</Label>
                    <Select value={pickupLocation} onValueChange={setPickupLocation}>
                      <SelectTrigger className="bg-white text-foreground border border-input hover:bg-slate-50">
                        <SelectValue placeholder="Select pickup city" />
                      </SelectTrigger>
                      <SelectContent>
                        {indianCities.map((city) => (
                          <SelectItem key={city} value={city}>
                            {city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="drop">Drop Location</Label>
                    <Select value={dropLocation} onValueChange={setDropLocation}>
                      <SelectTrigger className="bg-white text-foreground border border-input hover:bg-slate-50">
                        <SelectValue placeholder="Select drop city" />
                      </SelectTrigger>
                      <SelectContent>
                        {indianCities.map((city) => (
                          <SelectItem key={city} value={city}>
                            {city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Goods Details */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="goodsName">Goods Name</Label>
                    <Input
                      id="goodsName"
                      placeholder="Enter goods name"
                      value={goodsName}
                      onChange={(e) => setGoodsName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goodsWeight">Goods Weight (kg)</Label>
                    <Input
                      id="goodsWeight"
                      type="number"
                      placeholder="Enter weight in kg"
                      value={goodsWeight}
                      onChange={(e) => setGoodsWeight(e.target.value)}
                    />
                  </div>
                </div>

                {/* Transport Mode */}
                <div className="space-y-4">
                  <Label>Transport Mode</Label>
                  <RadioGroup value={transportMode} onValueChange={setTransportMode}>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {transportModes.map((mode) => {
                        const Icon = mode.icon;
                        return (
                          <div key={mode.id} className="flex items-center space-x-2">
                            <RadioGroupItem value={mode.id} id={mode.id} />
                            <Label htmlFor={mode.id} className="flex items-center gap-2 cursor-pointer">
                              <Icon className="h-4 w-4" />
                              {mode.name}
                            </Label>
                          </div>
                        );
                      })}
                    </div>
                  </RadioGroup>
                </div>

                {/* Payment Method */}
                <div className="space-y-4">
                  <Label>Payment Option</Label>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="upi" id="upi" />
                        <Label htmlFor="upi" className="cursor-pointer">UPI</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="cash" id="cash" />
                        <Label htmlFor="cash" className="cursor-pointer">Cash</Label>
                      </div>
                    </div>
                  </RadioGroup>
                  <p className="text-sm text-muted-foreground">
                    Select UPI to generate a scannable QR code, or choose cash to complete payment on delivery.
                  </p>
                </div>

                {/* Distance Display */}
                {distance > 0 && (
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      Estimated Distance: <span className="font-semibold">{distance} km</span>
                    </p>
                  </div>
                )}

                {/* Price Display */}
                {transportMode && distance > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Transportation Costs</h3>
                    <div className="grid gap-4">
                      {transportModes.map((mode) => {
                        const Icon = mode.icon;
                        const totalCost = mode.pricePerKm * distance;
                        const isSelected = mode.id === transportMode;
                        return (
                          <Card key={mode.id} className={isSelected ? "border-primary" : ""}>
                            <CardContent className="p-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <Icon className="h-5 w-5" />
                                  <span className="font-medium">{mode.name}</span>
                                  {isSelected && <span className="text-primary text-sm">(Selected)</span>}
                                </div>
                                <div className="text-right">
                                  <p className="text-sm text-muted-foreground">
                                    ₹{mode.pricePerKm}/km × {distance}km
                                  </p>
                                  <p className="text-lg font-bold">₹{totalCost.toLocaleString()}</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Action Button */}
                <div className="flex justify-center pt-6">
                  <Button 
                    size="lg" 
                    disabled={!pickupLocation || !dropLocation || !goodsName || !goodsWeight || !transportMode}
                    onClick={handleBookTransportation}
                  >
                    Book Transportation
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Booking Success and Confirmation Receipt */}
            {isBooked && (
              <Card className="mt-6 border-green-200 bg-green-50">
                <CardHeader>
                  <CardTitle className="text-green-800 flex items-center gap-2">
                    <ThumbsUp className="h-6 w-6 text-green-700 animate-bounce" />
                    Booking Confirmed!
                  </CardTitle>
                  <CardDescription className="text-green-700">
                    Booking is done and the receipt is shown below.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-6 bg-white rounded-lg border shadow-sm">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Booking Status</p>
                          <p className="text-lg font-semibold">Done</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Receipt ID</p>
                          <p className="text-lg font-semibold">{receiptId}</p>
                        </div>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="space-y-2">
                          <p className="text-sm text-muted-foreground">Tracking Number</p>
                          <p className="font-medium">{trackingId}</p>
                        </div>
                        <div className="space-y-2">
                          <p className="text-sm text-muted-foreground">Pickup</p>
                          <p className="font-medium">{pickupLocation}</p>
                        </div>
                        <div className="space-y-2">
                          <p className="text-sm text-muted-foreground">Drop</p>
                          <p className="font-medium">{dropLocation}</p>
                        </div>
                        <div className="space-y-2">
                          <p className="text-sm text-muted-foreground">Transport Mode</p>
                          <p className="font-medium capitalize">{transportMode}</p>
                        </div>
                      </div>
                      <div className="mt-6 rounded-lg border bg-slate-50 p-4">
                        <p className="text-sm text-muted-foreground">Payment Details</p>
                        <div className="mt-3 space-y-2 text-sm">
                          <p>Contact Number: <strong>8341645624</strong></p>
                          <p>Payment Type: <strong>{paymentMethod === "upi" ? "UPI" : "Cash"}</strong></p>
                          <p>UPI ID: <strong>7989066768@axl</strong></p>
                          <p className="font-medium text-slate-900">{paymentStatus}</p>
                          <p className="text-sm text-green-700 font-medium">{smsStatus}</p>
                        </div>
                      </div>

                      {paymentMethod === "upi" && qrCodeUrl && (
                        <div className="mt-6 rounded-2xl border bg-white p-4 text-center shadow-sm">
                          <p className="mb-3 text-sm text-muted-foreground">Scan this QR to pay via UPI</p>
                          <img src={qrCodeUrl} alt="UPI payment QR code" className="mx-auto h-52 w-52 object-contain" />
                          <p className="mt-3 text-xs text-muted-foreground">Use UPI ID 7989066768@axl if your QR scanner does not read.</p>
                        </div>
                      )}
                    </div>
                    <div className="flex justify-center">
                      <Button variant="outline" onClick={resetBooking}>
                        Book Another Shipment
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GoodsTransportation;