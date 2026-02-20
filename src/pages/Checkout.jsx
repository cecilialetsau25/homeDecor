import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { 
  ChevronLeft, CreditCard, Truck, Shield, Check, Loader2
} from 'lucide-react';
import { toast } from 'sonner';

export default function Checkout() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
    shippingMethod: 'standard',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    cardName: ''
  });

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(savedCart);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = formData.shippingMethod === 'express' ? 25 : (subtotal > 100 ? 0 : 15);
  const total = subtotal + shipping;

  // Demo submit handler (no backend)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Generate fake order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Store order number for OrderConfirmation page
    sessionStorage.setItem('lastOrder', orderNumber);

    // Clear cart
    localStorage.removeItem('cart');
    window.dispatchEvent(new Event('cartUpdated'));

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1200));

    toast.success('Order placed successfully!');
    navigate(createPageUrl('OrderConfirmation'));
    setIsSubmitting(false);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center px-6">
        <div className="text-center">
          <h2 className="text-2xl font-medium text-stone-900 mb-3">Your cart is empty</h2>
          <Link to={createPageUrl('Shop')}>
            <Button className="rounded-full bg-stone-900 hover:bg-stone-800 mt-4">
              Start Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="container mx-auto px-6 py-8">
        <Link 
          to={createPageUrl('Cart')}
          className="inline-flex items-center text-sm text-stone-500 hover:text-stone-900 mb-6"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to Cart
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form Section */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Progress Steps */}
              <div className="flex items-center gap-4 mb-8">
                {['Contact', 'Shipping', 'Payment'].map((s, i) => (
                  <React.Fragment key={s}>
                    <button
                      type="button"
                      onClick={() => setStep(i + 1)}
                      className={`flex items-center gap-2 ${step >= i + 1 ? 'text-stone-900' : 'text-stone-400'}`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        step > i + 1 ? 'bg-green-500 text-white' : 
                        step === i + 1 ? 'bg-stone-900 text-white' : 'bg-stone-200'
                      }`}>
                        {step > i + 1 ? <Check className="w-4 h-4" /> : i + 1}
                      </div>
                      <span className="hidden sm:inline font-medium">{s}</span>
                    </button>
                    {i < 2 && <div className="flex-1 h-px bg-stone-200" />}
                  </React.Fragment>
                ))}
              </div>

              {/* Step 1: Contact */}
              {step === 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                  <h2 className="text-2xl font-medium text-stone-900">Contact Information</h2>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="mt-2 h-12 rounded-xl"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="mt-2 h-12 rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="mt-2 h-12 rounded-xl"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="mt-2 h-12 rounded-xl"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <Button 
                    type="button" 
                    onClick={() => setStep(2)}
                    className="w-full h-12 rounded-full bg-stone-900 hover:bg-stone-800"
                  >
                    Continue to Shipping
                  </Button>
                </motion.div>
              )}

              {/* Step 2: Shipping */}
              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                  <h2 className="text-2xl font-medium text-stone-900">Shipping Address</h2>
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      className="mt-2 h-12 rounded-xl"
                      placeholder="123 Main St, Apt 4"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        className="mt-2 h-12 rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        required
                        className="mt-2 h-12 rounded-xl"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="zip">ZIP Code</Label>
                      <Input
                        id="zip"
                        name="zip"
                        value={formData.zip}
                        onChange={handleChange}
                        required
                        className="mt-2 h-12 rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="country">Country</Label>
                      <Input
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        required
                        className="mt-2 h-12 rounded-xl"
                      />
                    </div>
                  </div>

                  <Separator className="my-6" />
                  <h3 className="text-lg font-medium text-stone-900">Shipping Method</h3>
                  <RadioGroup 
                    value={formData.shippingMethod}
                    onValueChange={(value) => setFormData({ ...formData, shippingMethod: value })}
                    className="space-y-3"
                  >
                    <label className="flex items-center justify-between p-4 border border-stone-200 rounded-xl cursor-pointer hover:border-stone-400 transition-colors has-[:checked]:border-stone-900 has-[:checked]:bg-stone-50">
                      <div className="flex items-center gap-4">
                        <RadioGroupItem value="standard" id="standard" />
                        <div>
                          <p className="font-medium text-stone-900">Standard Shipping</p>
                          <p className="text-sm text-stone-500">5-7 business days</p>
                        </div>
                      </div>
                      <span className="font-medium">{subtotal > 100 ? 'Free' : '$15'}</span>
                    </label>
                    <label className="flex items-center justify-between p-4 border border-stone-200 rounded-xl cursor-pointer hover:border-stone-400 transition-colors has-[:checked]:border-stone-900 has-[:checked]:bg-stone-50">
                      <div className="flex items-center gap-4">
                        <RadioGroupItem value="express" id="express" />
                        <div>
                          <p className="font-medium text-stone-900">Express Shipping</p>
                          <p className="text-sm text-stone-500">2-3 business days</p>
                        </div>
                      </div>
                      <span className="font-medium">$25</span>
                    </label>
                  </RadioGroup>

                  <div className="flex gap-4">
                    <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1 h-12 rounded-full">
                      Back
                    </Button>
                    <Button type="button" onClick={() => setStep(3)} className="flex-1 h-12 rounded-full bg-stone-900 hover:bg-stone-800">
                      Continue to Payment
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Payment */}
              {step === 3 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                  <h2 className="text-2xl font-medium text-stone-900">Payment</h2>

                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
                    <p className="text-sm text-amber-800">
                      🔒 This is a demo store. No real payment will be processed.
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="cardName">Name on Card</Label>
                    <Input
                      id="cardName"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleChange}
                      required
                      className="mt-2 h-12 rounded-xl"
                    />
                  </div>

                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <div className="relative mt-2">
                      <Input
                        id="cardNumber"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        required
                        className="h-12 rounded-xl pr-12"
                        placeholder="4242 4242 4242 4242"
                      />
                      <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="cardExpiry">Expiry</Label>
                      <Input
                        id="cardExpiry"
                        name="cardExpiry"
                        value={formData.cardExpiry}
                        onChange={handleChange}
                        required
                        className="mt-2 h-12 rounded-xl"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cardCvc">CVC</Label>
                      <Input
                        id="cardCvc"
                        name="cardCvc"
                        value={formData.cardCvc}
                        onChange={handleChange}
                        required
                        className="mt-2 h-12 rounded-xl"
                        placeholder="123"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button type="button" variant="outline" onClick={() => setStep(2)} className="flex-1 h-12 rounded-full">
                      Back
                    </Button>
                    <Button type="submit" disabled={isSubmitting} className="flex-1 h-12 rounded-full bg-stone-900 hover:bg-stone-800">
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        `Pay $${total.toFixed(2)}`
                      )}
                    </Button>
                  </div>
                </motion.div>
              )}
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:pl-8 lg:border-l border-stone-200">
            <div className="sticky top-24">
              <h2 className="text-xl font-medium text-stone-900 mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0">
                      <img
                        src={item.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&q=80'}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-stone-900 text-white text-xs flex items-center justify-center">
                        {item.quantity}
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-stone-900 text-sm">{item.name}</p>
                      <p className="text-sm text-stone-500">${item.price}</p>
                    </div>
                    <p className="font-medium text-stone-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <Separator className="my-6" />

              <div className="space-y-3">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span className="flex items-center gap-2">
                    <Truck className="w-4 h-4" />
                    Shipping
                  </span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="flex justify-between text-lg font-semibold text-stone-900">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <div className="mt-8 p-4 bg-stone-100 rounded-xl">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-green-600" />
                  <p className="text-sm text-stone-600">
                    Your payment information is secure and encrypted
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}