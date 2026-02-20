import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-stone-50 via-amber-50/30 to-stone-100">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-amber-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-stone-200/30 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-amber-200/50 shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span className="text-sm font-medium text-stone-700">New Collection 2024</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-stone-900 leading-[1.1]">
              Curated living,
              <span className="block font-medium bg-gradient-to-r from-stone-800 via-amber-700 to-stone-600 bg-clip-text text-transparent">
                thoughtfully designed
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-stone-600 max-w-lg leading-relaxed font-light">
              Discover handcrafted home decor and furniture that transforms your space into a sanctuary of style and comfort.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to={createPageUrl('Shop')}>
                <Button 
                  size="lg" 
                  className="bg-stone-900 hover:bg-stone-800 text-white px-8 py-6 text-base rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-stone-900/20 group"
                >
                  Shop Collection
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="lg"
                className="px-8 py-6 text-base rounded-full border-stone-300 hover:bg-stone-100 hover:border-stone-400 transition-all duration-300"
              >
                Our Story
              </Button>
            </div>
            
            <div className="flex items-center gap-8 pt-8 border-t border-stone-200/50">
              <div>
                <p className="text-3xl font-medium text-stone-900">15k+</p>
                <p className="text-sm text-stone-500">Happy Customers</p>
              </div>
              <div className="w-px h-12 bg-stone-200" />
              <div>
                <p className="text-3xl font-medium text-stone-900">500+</p>
                <p className="text-sm text-stone-500">Unique Products</p>
              </div>
              <div className="w-px h-12 bg-stone-200" />
              <div>
                <p className="text-3xl font-medium text-stone-900">4.9</p>
                <p className="text-sm text-stone-500">Average Rating</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-amber-200/30 to-stone-200/30 rounded-3xl blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80"
                alt="Modern living room"
                className="relative rounded-3xl shadow-2xl w-full h-[600px] object-cover"
              />
              
              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -bottom-8 -left-8 bg-white rounded-2xl p-5 shadow-xl border border-stone-100"
              >
                <div className="flex items-center gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&q=80"
                    alt="Featured product"
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div>
                    <p className="font-medium text-stone-900">Nordic Sofa</p>
                    <p className="text-sm text-stone-500">From $1,299</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}