import { useState } from 'react';
import { Search, Filter, ShoppingCart } from 'lucide-react';
import { MenuCard } from '../MenuCard';
import { CartPopup, CartItem } from '../CartPopup';
import { Language, getTranslation } from '../../utils/translations';
import { ReceiptModal } from '../ReceiptModal';

interface MenuPageProps {
  isDark: boolean;
  language: Language;
}

const categories = ['Semua', 'Nasi & Mie', 'Hidangan Utama', 'Minuman', 'Pencuci Mulut'];

const menuItems = [
  {
    id: 1,
    name: 'Rendang Sapi Premium',
    rating: 5,
    price: 85000,
    category: 'Hidangan Utama',
    image: 'https://images.unsplash.com/photo-1688084546323-fcd3f9d8389b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWVmJTIwcmVuZGFuZ3xlbnwxfHx8fDE3NjgyOTgxMDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 2,
    name: 'Nasi Goreng Spesial',
    rating: 4.8,
    price: 45000,
    category: 'Nasi & Mie',
    image: 'https://images.unsplash.com/photo-1680674814945-7945d913319c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwbmFzaSUyMGdvcmVuZ3xlbnwxfHx8fDE3NjgyMTAzNzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 3,
    name: 'Sate Ayam Madura',
    rating: 4.9,
    price: 55000,
    category: 'Hidangan Utama',
    image: 'https://images.unsplash.com/photo-1689997122000-c94449288dd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwc2F0YXl8ZW58MXx8fHwxNzY4Mjk4MTA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 4,
    name: 'Mie Goreng Jawa',
    rating: 4.7,
    price: 40000,
    category: 'Nasi & Mie',
    image: 'https://images.unsplash.com/photo-1680675494363-75bbf9838a09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWUlMjBnb3JlbmclMjBpbmRvbmVzaWFufGVufDF8fHx8MTc2ODI5ODExMnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 5,
    name: 'Es Teh Manis',
    rating: 4.5,
    price: 12000,
    category: 'Minuman',
    image: 'https://images.unsplash.com/photo-1602884163961-0dbad864a13a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwaWNlZCUyMHRlYXxlbnwxfHx8fDE3NjgyOTgxMDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 6,
    name: 'Ayam Bakar Taliwang',
    rating: 4.8,
    price: 65000,
    category: 'Hidangan Utama',
    image: 'https://images.unsplash.com/photo-1708597525178-6c302364f37c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwY2hpY2tlbiUyMGFzaWFufGVufDF8fHx8MTc2ODI5ODExM3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 7,
    name: 'Klepon',
    rating: 4.6,
    price: 25000,
    category: 'Pencuci Mulut',
    image: 'https://images.unsplash.com/photo-1695712576568-be85f78a4881?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwZGVzc2VydHxlbnwxfHx8fDE3NjgyMzU5ODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function MenuPage({ isDark, language }: MenuPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState<any>(null);

  const filteredMenu = menuItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Semua' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (item: typeof menuItems[0]) => {
    const existingItem = cartItems.find((cartItem) => cartItem.id === item.id);

    if (existingItem) {
      setCartItems(
        cartItems.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      );
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: number) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const handleCheckout = () => {
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    
    // Generate receipt data
    const receipt = {
      receiptNumber: `ORD-${Date.now().toString().slice(-8)}`,
      date: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      time: new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      customerName: 'Budi Santoso',
      customerEmail: 'budi.santoso@email.com',
      customerPhone: '081234567890',
      items: cartItems.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price * item.quantity,
      })),
      total: total,
    };
    
    setReceiptData(receipt);
    setShowReceipt(true);
    setCartItems([]);
    setIsCartOpen(false);
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-[#F5F1E8]'} pb-24`}>
      {/* Header */}
      <div className="bg-[#8B1538] text-white py-6 px-4">
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Georgia, serif' }}>
            Menu Kami
          </h1>
          <p className="text-white/80">Pilih hidangan favorit Anda</p>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4">
        {/* Search Bar */}
        <div className="my-6">
          <div className={`flex items-center gap-3 ${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg px-4 py-3`}>
            <Search className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
            <input
              type="text"
              placeholder="Cari menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`flex-1 outline-none ${isDark ? 'bg-gray-800 text-white placeholder-gray-500' : 'bg-white text-gray-800 placeholder-gray-400'}`}
            />
            <Filter className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-[#8B1538] text-white shadow-lg'
                    : isDark
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-2 gap-4 pb-4">
          {filteredMenu.map((item) => (
            <div key={item.id} onClick={() => handleAddToCart(item)}>
              <MenuCard {...item} isDark={isDark} />
            </div>
          ))}
        </div>

        {filteredMenu.length === 0 && (
          <div className="text-center py-12">
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-lg`}>
              Menu tidak ditemukan
            </p>
          </div>
        )}
      </div>

      {/* Floating Cart Button - Only show if cart has items */}
      {cartItemCount > 0 && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-24 right-4 bg-[#8B1538] hover:bg-[#6B0F2A] text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all z-30"
        >
          <ShoppingCart className="w-6 h-6" />
          <span className="absolute -top-2 -right-2 bg-[#D4AF37] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
            {cartItemCount}
          </span>
        </button>
      )}

      {/* Cart Popup */}
      <CartPopup
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        isDark={isDark}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      {/* Receipt Modal */}
      {receiptData && (
        <ReceiptModal
          isOpen={showReceipt}
          onClose={() => setShowReceipt(false)}
          type="order"
          isDark={isDark}
          data={receiptData}
        />
      )}
    </div>
  );
}