import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success('Thanks for subscribing! Check your inbox for a welcome gift.');
    setEmail('');
    setIsSubmitting(false);
  };
  
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-amber-50 via-stone-50 to-amber-50/50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-stone-200/30 rounded-full blur-3xl" />
      
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-amber-200/50 shadow-sm mb-8">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span className="text-sm font-medium text-stone-700">Get 10% off your first order</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-light text-stone-900 mb-6">
            Join Our Community
          </h2>
          <p className="text-lg text-stone-600 mb-10">
            Subscribe for exclusive access to new collections, design tips, and special offers
          </p>
          
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 h-14 px-6 rounded-full border-stone-200 focus:border-amber-400 focus:ring-amber-400/20"
            />
            <Button 
              type="submit"
              disabled={isSubmitting}
              className="h-14 px-8 rounded-full bg-stone-900 hover:bg-stone-800 text-white transition-all duration-300 hover:shadow-xl hover:shadow-stone-900/20"
            >
              {isSubmitting ? (
                <span className="animate-pulse">Subscribing...</span>
              ) : (
                <>
                  Subscribe
                  <ArrowRight className="ml-2 w-5 h-5" />
                </>
              )}
            </Button>
          </form>
          
          <p className="text-sm text-stone-500 mt-6">
            By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
}