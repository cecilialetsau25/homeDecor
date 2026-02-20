import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group"
    >
      <Link to={createPageUrl(`ProductDetail?id=${product.id}`)}>
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-stone-100 mb-4">
          <img
            src={product.images?.[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80'}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          {product.original_price && product.original_price > product.price && (
            <div className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-medium px-2.5 py-1 rounded-full">
              -{Math.round((1 - product.price / product.original_price) * 100)}%
            </div>
          )}
          
          {product.stock === 0 && (
            <div className="absolute top-3 left-3 bg-stone-900 text-white text-xs font-medium px-2.5 py-1 rounded-full">
              Out of Stock
            </div>
          )}
          
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <button className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-stone-900 hover:text-white transition-colors">
              <Heart className="w-4 h-4" />
            </button>
          </div>
          
          <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
            <Button 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onAddToCart?.(product);
              }}
              disabled={product.stock === 0}
              className="w-full bg-white text-stone-900 hover:bg-stone-900 hover:text-white rounded-full text-sm h-10 transition-all duration-300"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
          </div>
        </div>
      </Link>
      
      <div className="space-y-1.5">
        <div className="flex items-center gap-1">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-sm font-medium text-stone-700">{product.rating || '4.8'}</span>
          <span className="text-xs text-stone-400">({product.reviews_count || 0})</span>
        </div>
        <Link to={createPageUrl(`ProductDetail?id=${product.id}`)}>
          <h3 className="font-medium text-stone-900 group-hover:text-amber-700 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-stone-500 capitalize">{product.category?.replace(/_/g, ' ')}</p>
        <div className="flex items-center gap-2">
          <span className="text-base font-semibold text-stone-900">${product.price}</span>
          {product.original_price && product.original_price > product.price && (
            <span className="text-sm text-stone-400 line-through">${product.original_price}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}