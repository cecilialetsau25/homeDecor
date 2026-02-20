import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Heart, ShoppingBag, Star, ArrowRight } from 'lucide-react';

export default function FeaturedProducts({ products }) {
  const featuredProducts = products?.filter(p => p.featured)?.slice(0, 4) || [];
  
  if (featuredProducts.length === 0) return null;
  
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-stone-50 to-white">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-light text-stone-900 mb-4">
              Featured Pieces
            </h2>
            <p className="text-lg text-stone-500 max-w-xl">
              Our most loved designs, handpicked for their exceptional craftsmanship and timeless appeal
            </p>
          </div>
          <Link to={createPageUrl('Shop')}>
            <Button variant="outline" className="rounded-full group">
              View All
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <Link to={createPageUrl(`ProductDetail?id=${product.id}`)}>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-stone-100 mb-5">
                  <img
                    src={product.images?.[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80'}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {product.original_price && product.original_price > product.price && (
                    <div className="absolute top-4 left-4 bg-amber-500 text-white text-xs font-medium px-3 py-1.5 rounded-full">
                      -{Math.round((1 - product.price / product.original_price) * 100)}%
                    </div>
                  )}
                  
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <button className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-stone-900 hover:text-white transition-colors">
                      <Heart className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="absolute inset-x-4 bottom-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                    <Button className="w-full bg-white text-stone-900 hover:bg-stone-900 hover:text-white rounded-full transition-all duration-300">
                      <ShoppingBag className="w-4 h-4 mr-2" />
                      Quick Add
                    </Button>
                  </div>
                </div>
              </Link>
              
              <div className="space-y-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-medium text-stone-700">{product.rating || '4.8'}</span>
                  <span className="text-sm text-stone-400">({product.reviews_count || 0})</span>
                </div>
                <Link to={createPageUrl(`ProductDetail?id=${product.id}`)}>
                  <h3 className="font-medium text-stone-900 group-hover:text-amber-700 transition-colors">
                    {product.name}
                  </h3>
                </Link>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-semibold text-stone-900">${product.price}</span>
                  {product.original_price && product.original_price > product.price && (
                    <span className="text-sm text-stone-400 line-through">${product.original_price}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}