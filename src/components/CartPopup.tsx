import { X, Plus, Minus, Trash2 } from 'lucide-react';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartPopupProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  isDark: boolean;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
  onCheckout: () => void;
}

export function CartPopup({
  isOpen,
  onClose,
  items,
  isDark,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartPopupProps) {
  if (!isOpen) return null;

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Popup */}
      <div
        className={`fixed bottom-0 left-0 right-0 ${
          isDark ? 'bg-gray-900' : 'bg-white'
        } rounded-t-3xl z-50 max-h-[80vh] flex flex-col animate-slide-up shadow-2xl`}
      >
        <div className="max-w-md mx-auto w-full flex flex-col max-h-[80vh]">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <h2
              className={`text-xl font-bold ${
                isDark ? 'text-white' : 'text-gray-800'
              }`}
            >
              Keranjang ({itemCount} item)
            </h2>
            <button
              onClick={onClose}
              className={`p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors`}
            >
              <X
                className={`w-6 h-6 ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}
              />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🛒</div>
                <p
                  className={`text-lg ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  Keranjang masih kosong
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className={`flex gap-3 p-3 rounded-xl ${
                      isDark ? 'bg-gray-800' : 'bg-gray-50'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3
                        className={`font-semibold mb-1 ${
                          isDark ? 'text-white' : 'text-gray-800'
                        }`}
                      >
                        {item.name}
                      </h3>
                      <p className="text-[#8B1538] font-bold mb-2">
                        Rp {item.price.toLocaleString('id-ID')}
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            onUpdateQuantity(item.id, item.quantity - 1)
                          }
                          className="bg-[#8B1538] hover:bg-[#6B0F2A] text-white p-1 rounded-md transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span
                          className={`w-8 text-center font-semibold ${
                            isDark ? 'text-white' : 'text-gray-800'
                          }`}
                        >
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            onUpdateQuantity(item.id, item.quantity + 1)
                          }
                          className="bg-[#8B1538] hover:bg-[#6B0F2A] text-white p-1 rounded-md transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="self-start p-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5 text-red-500" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div
              className={`border-t ${
                isDark ? 'border-gray-700' : 'border-gray-200'
              } p-4`}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`text-lg ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  Total
                </span>
                <span
                  className={`text-2xl font-bold ${
                    isDark ? 'text-white' : 'text-gray-800'
                  }`}
                >
                  Rp {total.toLocaleString('id-ID')}
                </span>
              </div>
              <button
                onClick={onCheckout}
                className="w-full bg-[#8B1538] hover:bg-[#6B0F2A] text-white py-4 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl"
              >
                Checkout Sekarang
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
