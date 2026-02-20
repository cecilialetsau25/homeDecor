import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
//import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, ShoppingBag, Minus, Plus, Star, Truck, Shield, RefreshCw, ChevronLeft, ChevronRight, Check, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { useLocation } from 'react-router-dom';

// Mock products using your 11 Unsplash URLs
const mockProducts = [
  {
    id: '1',
    name: 'Elegant Chair',
    category: 'furniture',
    price: 120,
    rating: 4.5,
    stock: 10,
    images: [
      
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&q=80'
    ],
    description: 'A beautifully crafted chair for your living room.',
    dimensions: '80x60x90 cm',
    material: 'wood',
    reviews_count: 3,
    tags: ['chair', 'wood', 'living room']
  },
  {
    id: '2',
    name: 'Modern Lamp',
    category: 'lighting',
    price: 75,
    rating: 4,
    stock: 15,
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
      'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80'
    ],
    description: 'Stylish modern lamp for cozy lighting.',
    dimensions: '50x20x20 cm',
    material: 'metal',
    reviews_count: 5,
    tags: ['lamp', 'metal', 'lighting']
  },
  {
    id: '3',
    name: 'Decorative Vase',
    category: 'decor',
    price: 45,
    rating: 4.7,
    stock: 8,
    images: [
      'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&q=80',
      'https://images.unsplash.com/photo-1584346133934-a3afd2a33c4c?w=800&q=80'
    ],
    description: 'Elegant vase to enhance your space.',
    dimensions: '30x30x50 cm',
    material: 'ceramic',
    reviews_count: 2,
    tags: ['vase', 'ceramic', 'decor']
  },
  // Add the remaining URLs as separate mock products
  {
    id: '4',
    name: 'Cozy Sofa',
    category: 'furniture',
    price: 350,
    rating: 4.8,
    stock: 5,
    images: [
      'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?w=800&q=80',
      'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80'
    ],
    description: 'Comfortable sofa perfect for living rooms.',
    dimensions: '200x90x85 cm',
    material: 'fabric',
    reviews_count: 6,
    tags: ['sofa', 'living room', 'fabric']
  },
  {
    id: '5',
    name: 'Stylish Table',
    category: 'furniture',
    price: 220,
    rating: 4.3,
    stock: 12,
    images: [
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&q=80'
    ],
    description: 'Modern table for your dining or work space.',
    dimensions: '150x75x75 cm',
    material: 'wood',
    reviews_count: 4,
    tags: ['table', 'wood', 'modern']
  },
  {
    id: '6',
    name: 'Artistic Frame',
    category: 'decor',
    price: 60,
    rating: 4.6,
    stock: 20,
    images: [
      'https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?w=800&q=80'
    ],
    description: 'Decorative frame to complement your walls.',
    dimensions: '40x50 cm',
    material: 'wood',
    reviews_count: 3,
    tags: ['frame', 'wall', 'art']
  }
];

export default function ProductDetail() {
const location = useLocation();
const searchParams = new URLSearchParams(location.search);
const id = searchParams.get('id'); // Get from query string
const product = mockProducts.find(p => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const addToCart = () => {
    if (!product) return;

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        quantity
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
    toast.success(`${product.name} added to cart`);
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-medium text-stone-900 mb-2">Product not found</h2>
          <Link to="/shop">
            <Button variant="outline" className="rounded-full mt-4">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const images = product.images;

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Images */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-stone-100">
              <img src={images[selectedImage]} alt={product.name} className="absolute inset-0 w-full h-full object-cover" />
              {images.length > 1 && (
                <>
                  <button onClick={() => setSelectedImage(i => i > 0 ? i - 1 : images.length - 1)} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button onClick={() => setSelectedImage(i => i < images.length - 1 ? i + 1 : 0)} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={`w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${selectedImage === i ? 'border-stone-900' : 'border-transparent'}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Details */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <h1 className="text-3xl md:text-4xl font-medium text-stone-900 mb-4">{product.name}</h1>
            <div className="flex items-baseline gap-4">
              <span className="text-3xl font-semibold text-stone-900">${product.price}</span>
            </div>
            <p className="text-stone-600 leading-relaxed">{product.description}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center border border-stone-200 rounded-full overflow-hidden">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-12 h-12 flex items-center justify-center hover:bg-stone-100 transition-colors"><Minus className="w-4 h-4" /></button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="w-12 h-12 flex items-center justify-center hover:bg-stone-100 transition-colors"><Plus className="w-4 h-4" /></button>
              </div>
              <Button onClick={addToCart} disabled={product.stock === 0} className="flex-1 h-12 rounded-full bg-stone-900 hover:bg-stone-800 text-white transition-all duration-300">
                <ShoppingBag className="w-5 h-5 mr-2" /> Add to Cart
              </Button>
              <Button variant="outline" size="icon" className="w-12 h-12 rounded-full"><Heart className="w-5 h-5" /></Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
