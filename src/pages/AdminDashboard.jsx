import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  LayoutDashboard, Package, ShoppingCart, DollarSign, TrendingUp,
  Plus, Search, Edit2, Trash2, Eye, Loader2, Settings, Users, Bell
} from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';

const statusColors = {
  pending: 'bg-orange-50 text-orange-700 border-orange-100',
  processing: 'bg-stone-50 text-stone-700 border-stone-100',
  shipped: 'bg-blue-50 text-blue-700 border-blue-100',
  delivered: 'bg-green-50 text-green-700 border-green-100',
  cancelled: 'bg-red-50 text-red-700 border-red-100'
};

export default function AdminDashboard() {
  const queryClient = useQueryClient();
  const [searchProducts, setSearchProducts] = useState('');
  const [searchOrders, setSearchOrders] = useState('');
  const [isProductDialogOpen, setIsProductDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '', description: '', price: '', original_price: '', category: 'decor',
    stock: '', material: '', dimensions: '', featured: false, images: ''
  });

  // Queries
  const { data: products = [], isLoading: loadingProducts } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list()
  });

  const { data: orders = [], isLoading: loadingOrders } = useQuery({
    queryKey: ['orders'],
    queryFn: () => base44.entities.Order.list('-created_date')
  });

  // Mutations
  const createProductMutation = useMutation({
    mutationFn: (data) => base44.entities.Product.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product created');
      setIsProductDialogOpen(false);
      resetProductForm();
    }
  });

  const updateProductMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Product.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product updated');
      setIsProductDialogOpen(false);
      resetProductForm();
    }
  });

  const deleteProductMutation = useMutation({
    mutationFn: (id) => base44.entities.Product.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product removed');
    }
  });

  const updateOrderStatusMutation = useMutation({
    mutationFn: ({ id, status }) => base44.entities.Order.update(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      toast.success('Status updated');
    }
  });

  const resetProductForm = () => {
    setProductForm({
      name: '', description: '', price: '', original_price: '', category: 'decor',
      stock: '', material: '', dimensions: '', featured: false, images: ''
    });
    setEditingProduct(null);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name || '',
      description: product.description || '',
      price: product.price?.toString() || '',
      original_price: product.original_price?.toString() || '',
      category: product.category || 'decor',
      stock: product.stock?.toString() || '',
      material: product.material || '',
      dimensions: product.dimensions || '',
      featured: product.featured || false,
      images: product.images?.join(', ') || ''
    });
    setIsProductDialogOpen(true);
  };

  const handleSubmitProduct = () => {
    const data = {
      ...productForm,
      price: parseFloat(productForm.price),
      original_price: productForm.original_price ? parseFloat(productForm.original_price) : null,
      stock: parseInt(productForm.stock) || 0,
      images: productForm.images.split(',').map(s => s.trim()).filter(Boolean)
    };
    if (editingProduct) updateProductMutation.mutate({ id: editingProduct.id, data });
    else createProductMutation.mutate(data);
  };

  // Stats
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const totalOrders = orders.length;
  const totalProducts = products.length;

  const last7Days = [...Array(7)].map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dayOrders = orders.filter(o => new Date(o.created_date).toDateString() === date.toDateString());
    return {
      name: format(date, 'EEE'),
      orders: dayOrders.length,
      revenue: dayOrders.reduce((sum, o) => sum + (o.total || 0), 0)
    };
  });

  const filteredProducts = products.filter(p => p.name?.toLowerCase().includes(searchProducts.toLowerCase()));
  const filteredOrders = orders.filter(o =>
    o.order_number?.toLowerCase().includes(searchOrders.toLowerCase()) ||
    o.customer_name?.toLowerCase().includes(searchOrders.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-[#F5F5F4] font-sans text-stone-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-stone-200 hidden lg:flex flex-col sticky top-0 h-screen">
        <div className="p-8">
          <h2 className="text-xl font-semibold tracking-tight text-stone-800 flex items-center gap-2">
            <div className="w-8 h-8 bg-stone-900 rounded-lg flex items-center justify-center">
              <Package className="text-white w-4 h-4" />
            </div>
            Atelier Deco
          </h2>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          {[
            { icon: LayoutDashboard, label: 'Overview', active: true },
            { icon: Package, label: 'Inventory' },
            { icon: ShoppingCart, label: 'Orders' },
            { icon: Users, label: 'Customers' },
            { icon: Settings, label: 'Settings' }
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                item.active ? 'bg-stone-900 text-white' : 'text-stone-500 hover:bg-stone-100 hover:text-stone-900'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-8 lg:p-12 overflow-x-hidden">
        {/* Header */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Admin Console</h1>
            <p className="text-stone-500 mt-1">Refining your home decor collection.</p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" size="icon" className="rounded-full border-stone-200 shadow-sm">
              <Bell className="w-4 h-4" />
            </Button>
            <div className="w-10 h-10 rounded-full bg-stone-200 border-2 border-white shadow-sm overflow-hidden">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" alt="Admin" />
            </div>
          </div>
        </header>

        {/* Top Stats */}
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {[
            { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, trend: '+12.5%' },
            { label: 'Active Orders', value: totalOrders, trend: '+4.2%' },
            { label: 'Collections', value: totalProducts, trend: 'New' }
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <div className="bg-white p-8 rounded-[2rem] border border-stone-100 shadow-sm">
                <p className="text-stone-400 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
                <div className="flex items-end justify-between mt-2">
                  <h3 className="text-4xl font-semibold tracking-tighter">{stat.value}</h3>
                  <Badge variant="outline" className="text-green-600 bg-green-50 border-green-100 font-medium">
                    {stat.trend}
                  </Badge>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts & Products */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card className="rounded-[2.5rem] border-none shadow-sm overflow-hidden">
            <CardHeader className="p-8 pb-0">
              <CardTitle className="text-lg font-medium">Weekly Performance</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={last7Days}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#292524" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#292524" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} stroke="#F5F5F4" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#A8A29E', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#A8A29E', fontSize: 12}} />
                    <Tooltip 
                       contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#292524" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="products" className="space-y-8">
          <TabsList className="bg-white/50 backdrop-blur-sm p-1 rounded-2xl border border-stone-200 inline-flex">
            <TabsTrigger value="products" className="rounded-xl px-8 data-[state=active]:bg-stone-900 data-[state=active]:text-white">Products</TabsTrigger>
            <TabsTrigger value="orders" className="rounded-xl px-8 data-[state=active]:bg-stone-900 data-[state=active]:text-white">Orders</TabsTrigger>
          </TabsList>

          {/* Products Tab */}
          <TabsContent value="products">
            {/* ... existing Products Table code ... */}
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <Card className="rounded-[2rem] border-none shadow-sm overflow-hidden bg-white">
              <div className="p-6 border-b border-stone-50 flex items-center justify-between">
                <div className="relative w-72">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-300" />
                  <Input
                    placeholder="Search orders..."
                    className="pl-12 rounded-full border-stone-100 bg-stone-50 focus:bg-white"
                    value={searchOrders}
                    onChange={(e) => setSearchOrders(e.target.value)}
                  />
                </div>
              </div>

              <Table>
                <TableHeader className="bg-stone-50/50">
                  <TableRow className="border-none">
                    <TableHead className="py-5 pl-8 text-stone-400 font-medium">Order #</TableHead>
                    <TableHead className="text-stone-400 font-medium">Customer</TableHead>
                    <TableHead className="text-stone-400 font-medium">Total</TableHead>
                    <TableHead className="text-stone-400 font-medium">Status</TableHead>
                    <TableHead className="text-stone-400 font-medium text-right pr-8">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id} className="border-stone-50 hover:bg-stone-50/50 transition-colors">
                      <TableCell className="pl-8 py-4 font-medium">{order.order_number}</TableCell>
                      <TableCell>{order.customer_name || 'Guest'}</TableCell>
                      <TableCell className="font-semibold">${order.total?.toFixed(2)}</TableCell>
                      <TableCell>
                        <Badge className={`capitalize ${statusColors[order.status || 'pending']}`}>
                          {order.status || 'pending'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-8 flex items-center justify-end gap-2">
                        <Select
                          value={order.status}
                          onValueChange={(value) => updateOrderStatusMutation.mutate({ id: order.id, status: value })}
                        >
                          <SelectTrigger className="rounded-full h-10 w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="rounded-xl">
                            {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((s) => (
                              <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        <Button variant="ghost" size="icon" className="hover:bg-stone-100">
                          <Eye className="w-4 h-4 text-stone-500" />
                        </Button>
                        <Button variant="ghost" size="icon" className="hover:bg-red-50 text-red-400" onClick={() => 
                          base44.entities.Order.delete(order.id).then(() => queryClient.invalidateQueries({ queryKey: ['orders'] }))
                        }>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Product Dialog */}
      <Dialog open={isProductDialogOpen} onOpenChange={setIsProductDialogOpen}>
        <DialogContent className="max-w-2xl rounded-[2.5rem] border-none p-10">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold tracking-tight">
              {editingProduct ? 'Update Piece' : 'Add New Decor Piece'}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-6 mt-4">
            {/* ... form fields stay the same ... */}
            <Button onClick={handleSubmitProduct} className="w-full bg-stone-900 py-6 rounded-2xl hover:bg-stone-800 transition-all shadow-lg shadow-stone-200">
              {editingProduct ? 'Save Changes' : 'Publish to Store'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}