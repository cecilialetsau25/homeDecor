import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Search, SlidersHorizontal, Grid3X3, LayoutGrid, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import ProductCard from '@/components/shop/ProductCard';
import FilterSidebar from '@/components/shop/FilterSidebar';

// Hardcoded products using the URLs you sent
const mockProducts = [
  {
    id: '1',
    name: 'Modern Chair',
    description: 'A stylish chair for your living room',
    price: 120,
    original_price: 150,
    category: 'furniture',
    images: ['https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&q=80'], 
    featured: true,
    material: 'wood',
    rating: 4.8,
    reviews_count: 12
  },
  {
    id: '2',
    name: 'Table Lamp',
    description: 'Elegant lamp for bedroom',
    price: 80,
    original_price: 100,
    category: 'lighting',
    images:['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80'],
    stock: 10,
    featured: true,
    material: 'metal',
    rating: 4.5,
    reviews_count: 8
  },
  {
    id: '3',
    name: 'Decorative Vase',
    description: 'Perfect for your centerpiece',
    price: 45,
    category: 'decor',
    images:['https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?w=800&q=80'],
    featured: false,
    material: 'ceramic',
    rating: 4.2,
    reviews_count: 5
  },
  {
    id: '4',
    name: 'Textile Cushion',
    description: 'Soft and comfortable cushion',
    price: 35,
    category: 'textiles',
    images:  ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80'],
    stock: 0,
    stock: 15,
    featured: true,
    material: 'fabric',
    rating: 4.9,
    reviews_count: 20
  },
  {
    id: '5',
    name: 'Outdoor Chair',
    description: 'Durable chair for outdoors',
    price: 90,
    category: 'outdoor',
    images: ['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80'], 
    stock: 8,
    featured: false,
    material: 'metal',
    rating: 4.4,
    reviews_count: 10
  },
  {
    id: '6',
    name: 'Kitchen Knife Set',
    description: 'Professional knife set for chefs',
    price: 75,
    category: 'kitchen',
    images: ['https://images.unsplash.com/photo-1584346133934-a3afd2a33c4c?w=800&q=80'],
    stock: 12,
    featured: true,
    material: 'metal',
    rating: 4.7,
    reviews_count: 15
  },
  {
    id: '7',
    name: 'Ceramic Mug',
    description: 'Handmade mug for coffee lovers',
    price: 25,
    category: 'kitchen',
    images: ['https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80'], 
    stock: 20,
    featured: false,
    material: 'ceramic',
    rating: 4.6,
    reviews_count: 9
  },
  {
    id: '8',
    name: 'Modern Sofa',
    description: 'Comfortable and stylish sofa',
    price: 350,
    category: 'furniture',
    images:['https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&q=80'], 
    stock: 5,
    stock: 3,
    featured: true,
    material: 'leather',
    rating: 4.8,
    reviews_count: 18
  },
  {
    id: '9',
    name: 'Wall Art',
    description: 'Beautiful art for your walls',
    price: 60,
    category: 'decor',
    images:['https://images.unsplash.com/photo-1544457070-4cd773b4d71e?w=800&q=80'],
    stock: 7,
    featured: false,
    material: 'glass',
    rating: 4.3,
    reviews_count: 6
  },
  {
    id: '10',
    name: 'Pendant Lamp',
    description: 'Stylish pendant for living room',
    price: 110,
    category: 'lighting',
    images:['https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&q=80'],
    stock: 9,
    featured: true,
    material: 'metal',
    rating: 4.5,
    reviews_count: 11
  },
  {
    id: '11',
    name: 'Coffee Table',
    description: 'Minimalist coffee table',
    price: 150,
    category: 'furniture',
    images:['https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80'], 
    stock: 6,
    featured: false,
    material: 'wood',
    rating: 4.6,
    reviews_count: 7
  }
];

export default function Shop() {
  const urlParams = new URLSearchParams(window.location.search);
  const categoryParam = urlParams.get('category');
  
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [gridView, setGridView] = useState('large');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    categories: categoryParam ? [categoryParam] : [],
    materials: [],
    priceRange: [0, 5000],
    inStock: false
  });

  const products = mockProducts; // Use hardcoded products

  const filteredProducts = useMemo(() => {
    let result = [...products];
    
    if (search) {
      result = result.filter(p => 
        p.name?.toLowerCase().includes(search.toLowerCase()) ||
        p.description?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filters.categories.length > 0) {
      result = result.filter(p => filters.categories.includes(p.category));
    }

    if (filters.materials.length > 0) {
      result = result.filter(p => filters.materials.some(m => p.material?.toLowerCase().includes(m)));
    }

    result = result.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);

    if (filters.inStock) {
      result = result.filter(p => p.stock > 0);
    }

    switch (sortBy) {
      case 'price-low': result.sort((a,b) => a.price - b.price); break;
      case 'price-high': result.sort((a,b) => b.price - a.price); break;
      case 'rating': result.sort((a,b) => (b.rating||0)-(a.rating||0)); break;
      default: result.sort((a,b) => (b.featured?1:0)-(a.featured?1:0));
    }

    return result;
  }, [products, search, filters, sortBy]);

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) existingItem.quantity += 1;
    else cart.push({ id: product.id, name: product.name, price: product.price, image: product.images?.[0], quantity: 1 });

    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-gradient-to-b from-stone-100 to-stone-50 py-12 px-6">
        <div className="container mx-auto text-center">
          <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-4xl md:text-5xl font-light text-stone-900 mb-4">Shop Collection</motion.h1>
          <p className="text-lg text-stone-500">{filteredProducts.length} products available</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-stone-100">
        <div className="container mx-auto px-6 py-4 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <Button variant="outline" onClick={()=>setShowFilters(true)} className="md:hidden rounded-full">
              <SlidersHorizontal className="w-4 h-4 mr-2"/> Filters
            </Button>
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400"/>
              <Input placeholder="Search products..." value={search} onChange={e=>setSearch(e.target.value)} className="pl-11 h-11 rounded-full border-stone-200 focus:border-amber-400"/>
            </div>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-44 h-11 rounded-full">
                <SelectValue placeholder="Sort by"/>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Top Rated</SelectItem>
              </SelectContent>
            </Select>

            <div className="hidden md:flex items-center gap-1 bg-stone-100 rounded-full p-1">
              <button onClick={()=>setGridView('large')} className={`p-2 rounded-full transition-colors ${gridView==='large'?'bg-white shadow-sm':''}`}><Grid3X3 className="w-4 h-4"/></button>
              <button onClick={()=>setGridView('small')} className={`p-2 rounded-full transition-colors ${gridView==='small'?'bg-white shadow-sm':''}`}><LayoutGrid className="w-4 h-4"/></button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8 flex gap-8">
        {/* Desktop Sidebar */}
        <div className="hidden md:block w-72 flex-shrink-0">
          <FilterSidebar filters={filters} setFilters={setFilters} isOpen={showFilters} onClose={()=>setShowFilters(false)}/>
        </div>
        {/* Mobile Sidebar */}
        <FilterSidebar filters={filters} setFilters={setFilters} isOpen={showFilters} onClose={()=>setShowFilters(false)} isMobile/>

        {/* Products Grid */}
        <div className="flex-1">
          {filteredProducts.length===0 ? (
            <div className="text-center py-20">
              <ShoppingBag className="w-16 h-16 text-stone-300 mx-auto mb-4"/>
              <h3 className="text-xl font-medium text-stone-900 mb-2">No products found</h3>
              <p className="text-stone-500">Try adjusting your filters or search terms</p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div key={gridView} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className={`grid gap-6 ${gridView==='large'?'md:grid-cols-2 lg:grid-cols-3':'md:grid-cols-3 lg:grid-cols-4'}`}>
                {filteredProducts.map(product=>(
                  <ProductCard key={product.id} product={product} onAddToCart={addToCart}/>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
