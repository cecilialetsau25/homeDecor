import React from 'react';
import { motion } from 'framer-motion';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { X, SlidersHorizontal } from 'lucide-react';

const categories = [
  { value: 'furniture', label: 'Furniture' },
  { value: 'lighting', label: 'Lighting' },
  { value: 'textiles', label: 'Textiles' },
  { value: 'decor', label: 'Decor' },
  { value: 'kitchen', label: 'Kitchen' },
  { value: 'outdoor', label: 'Outdoor' }
];

const materials = [
  { value: 'wood', label: 'Wood' },
  { value: 'metal', label: 'Metal' },
  { value: 'fabric', label: 'Fabric' },
  { value: 'leather', label: 'Leather' },
  { value: 'glass', label: 'Glass' },
  { value: 'ceramic', label: 'Ceramic' }
];

export default function FilterSidebar({ 
  filters, 
  setFilters, 
  isOpen, 
  onClose,
  isMobile 
}) {
  const handleCategoryChange = (category) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    setFilters({ ...filters, categories: newCategories });
  };
  
  const handleMaterialChange = (material) => {
    const newMaterials = filters.materials.includes(material)
      ? filters.materials.filter(m => m !== material)
      : [...filters.materials, material];
    setFilters({ ...filters, materials: newMaterials });
  };
  
  const clearFilters = () => {
    setFilters({
      categories: [],
      materials: [],
      priceRange: [0, 5000],
      inStock: false
    });
  };
  
  const content = (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-stone-700" />
          <h3 className="font-semibold text-stone-900">Filters</h3>
        </div>
        {isMobile && (
          <button onClick={onClose} className="p-1">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
      
      {/* Categories */}
      <div>
        <h4 className="font-medium text-stone-900 mb-4">Categories</h4>
        <div className="space-y-3">
          {categories.map((category) => (
            <label 
              key={category.value}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <Checkbox
                checked={filters.categories.includes(category.value)}
                onCheckedChange={() => handleCategoryChange(category.value)}
                className="border-stone-300 data-[state=checked]:bg-stone-900 data-[state=checked]:border-stone-900"
              />
              <span className="text-sm text-stone-600 group-hover:text-stone-900 transition-colors">
                {category.label}
              </span>
            </label>
          ))}
        </div>
      </div>
      
      {/* Price Range */}
      <div>
        <h4 className="font-medium text-stone-900 mb-4">Price Range</h4>
        <Slider
          value={filters.priceRange}
          onValueChange={(value) => setFilters({ ...filters, priceRange: value })}
          max={5000}
          step={50}
          className="mb-4"
        />
        <div className="flex items-center justify-between text-sm text-stone-600">
          <span>${filters.priceRange[0]}</span>
          <span>${filters.priceRange[1]}</span>
        </div>
      </div>
      
      {/* Materials */}
      <div>
        <h4 className="font-medium text-stone-900 mb-4">Materials</h4>
        <div className="space-y-3">
          {materials.map((material) => (
            <label 
              key={material.value}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <Checkbox
                checked={filters.materials.includes(material.value)}
                onCheckedChange={() => handleMaterialChange(material.value)}
                className="border-stone-300 data-[state=checked]:bg-stone-900 data-[state=checked]:border-stone-900"
              />
              <span className="text-sm text-stone-600 group-hover:text-stone-900 transition-colors">
                {material.label}
              </span>
            </label>
          ))}
        </div>
      </div>
      
      {/* In Stock */}
      <div>
        <label className="flex items-center gap-3 cursor-pointer">
          <Checkbox
            checked={filters.inStock}
            onCheckedChange={(checked) => setFilters({ ...filters, inStock: checked })}
            className="border-stone-300 data-[state=checked]:bg-stone-900 data-[state=checked]:border-stone-900"
          />
          <span className="text-sm font-medium text-stone-900">In Stock Only</span>
        </label>
      </div>
      
      <Button 
        variant="outline" 
        onClick={clearFilters}
        className="w-full rounded-full"
      >
        Clear All Filters
      </Button>
    </div>
  );
  
  if (isMobile) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpen ? 1 : 0 }}
        className={`fixed inset-0 z-50 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
      >
        <div 
          className="absolute inset-0 bg-black/30 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: isOpen ? 0 : '-100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute left-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto"
        >
          {content}
        </motion.div>
      </motion.div>
    );
  }
  
  return (
    <div className="bg-white rounded-2xl p-6 border border-stone-100 sticky top-24">
      {content}
    </div>
  );
}