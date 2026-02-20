import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  CheckCircle, Package, Truck, MapPin, ArrowRight, Copy, Check
} from 'lucide-react';
import { toast } from 'sonner';

export default function OrderConfirmation() {
  const [copied, setCopied] = useState(false);
  const orderNumber = sessionStorage.getItem('lastOrder');
  
  const { data: order, isLoading } = useQuery({
    queryKey: ['order', orderNumber],
    queryFn: async () => {
      if (!orderNumber) return null;
      const orders = await base44.entities.Order.filter({ order_number: orderNumber });
      return orders[0];
    },
    enabled: !!orderNumber
  });
  
  const copyOrderNumber = () => {
    navigator.clipboard.writeText(orderNumber || '');
    setCopied(true);
    toast.success('Order number copied!');
    setTimeout(() => setCopied(false), 2000);
  };
  
  if (!orderNumber) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center px-6">
        <div className="text-center">
          <h2 className="text-2xl font-medium text-stone-900 mb-3">No order found</h2>
          <Link to={createPageUrl('Shop')}>
            <Button className="rounded-full bg-stone-900 hover:bg-stone-800 mt-4">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-stone-50 py-12 px-6">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-10 h-10 text-green-600" />
          </motion.div>
          
          <h1 className="text-3xl md:text-4xl font-medium text-stone-900 mb-3">
            Thank you for your order!
          </h1>
          <p className="text-lg text-stone-600">
            We've received your order and will begin processing it soon.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100 mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-100">
            <div>
              <p className="text-sm text-stone-500 mb-1">Order Number</p>
              <div className="flex items-center gap-2">
                <span className="text-lg font-mono font-medium text-stone-900">{orderNumber}</span>
                <button 
                  onClick={copyOrderNumber}
                  className="p-1.5 hover:bg-stone-100 rounded-lg transition-colors"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-600" />
                  ) : (
                    <Copy className="w-4 h-4 text-stone-400" />
                  )}
                </button>
              </div>
            </div>
            <div className="px-4 py-2 bg-amber-50 text-amber-700 rounded-full text-sm font-medium">
              Processing
            </div>
          </div>
          
          {/* Order Progress */}
          <div className="py-8">
            <div className="flex items-center justify-between relative">
              <div className="absolute top-5 left-0 right-0 h-0.5 bg-stone-200">
                <div className="h-full bg-green-500 w-1/4 transition-all duration-500" />
              </div>
              
              {[
                { icon: CheckCircle, label: 'Confirmed', active: true },
                { icon: Package, label: 'Processing', active: false },
                { icon: Truck, label: 'Shipped', active: false },
                { icon: MapPin, label: 'Delivered', active: false }
              ].map((step, i) => (
                <div key={i} className="relative z-10 flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step.active ? 'bg-green-500 text-white' : 'bg-stone-200 text-stone-400'
                  }`}>
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span className={`text-xs mt-2 ${step.active ? 'text-stone-900 font-medium' : 'text-stone-400'}`}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Order Details */}
          {order && (
            <>
              <div className="py-6 border-t border-stone-100">
                <h3 className="font-medium text-stone-900 mb-4">Order Items</h3>
                <div className="space-y-4">
                  {order.items?.map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-stone-100">
                        <img
                          src={item.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&q=80'}
                          alt={item.product_name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-stone-900">{item.product_name}</p>
                        <p className="text-sm text-stone-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-medium text-stone-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6 py-6 border-t border-stone-100">
                <div>
                  <h3 className="font-medium text-stone-900 mb-2">Shipping Address</h3>
                  <p className="text-stone-600 text-sm">
                    {order.customer_name}<br />
                    {order.shipping_address?.street}<br />
                    {order.shipping_address?.city}, {order.shipping_address?.state} {order.shipping_address?.zip}<br />
                    {order.shipping_address?.country}
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-stone-900 mb-2">Contact</h3>
                  <p className="text-stone-600 text-sm">
                    {order.customer_email}<br />
                    {order.phone}
                  </p>
                </div>
              </div>
              
              <div className="pt-6 border-t border-stone-100">
                <div className="space-y-2">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal</span>
                    <span>${order.subtotal?.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Shipping</span>
                    <span>{order.shipping === 0 ? 'Free' : `$${order.shipping?.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-lg font-semibold text-stone-900 pt-2">
                    <span>Total</span>
                    <span>${order.total?.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </motion.div>
        
        <div className="text-center">
          <p className="text-stone-600 mb-6">
            A confirmation email has been sent to your email address.
          </p>
          <Link to={createPageUrl('Shop')}>
            <Button className="rounded-full bg-stone-900 hover:bg-stone-800">
              Continue Shopping
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}