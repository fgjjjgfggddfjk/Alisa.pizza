import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function Cart() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    totalPrice,
    clearCart,
  } = useCart();
  const [ordered, setOrdered] = useState(false);

  const handleOrder = () => {
    if (items.length === 0) return;
    setOrdered(true);
    setTimeout(() => {
      clearCart();
      setOrdered(false);
      closeCart();
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-[#1A1210]/40 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 z-[70] flex h-full w-full max-w-md flex-col bg-[#F7F2E9] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E0D5C5] px-5 py-5">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#C45C26]" />
                <h2 className="font-serif text-xl text-[#1A1210]">Корзина</h2>
              </div>
              <button
                onClick={closeCart}
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#EDE4D6] transition-colors"
                aria-label="Закрыть"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {ordered ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center text-center px-6"
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#C45C26]/15">
                    <span className="text-3xl">🍕</span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#1A1210] mb-2">
                    Заказ принят!
                  </h3>
                  <p className="text-sm text-[#6B5A4E]">
                    Мы уже готовим вашу пиццу. Ожидайте звонка оператора.
                  </p>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center px-6">
                  <ShoppingBag className="h-12 w-12 text-[#D4C8B8] mb-4" strokeWidth={1.25} />
                  <p className="font-serif text-xl text-[#1A1210] mb-2">Пусто</p>
                  <p className="text-sm text-[#6B5A4E] mb-6">
                    Добавьте пиццу из меню или соберите свою
                  </p>
                  <button
                    onClick={closeCart}
                    className="rounded-full bg-[#C45C26] px-6 py-2.5 text-sm font-medium text-white"
                  >
                    К меню
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <motion.li
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex gap-3 rounded-2xl bg-white p-3 border border-[#EDE4D6]"
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-20 w-20 rounded-xl object-cover shrink-0"
                        />
                      ) : (
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[#EDE4D6] text-2xl">
                          🍕
                        </div>
                      )}
                      <div className="flex flex-1 flex-col min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-medium text-[#1A1210] text-sm leading-snug">
                              {item.name}
                            </h3>
                            {item.details && (
                              <p className="text-xs text-[#9A8B7A] mt-0.5 line-clamp-2">
                                {item.details}
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-[#C4B5A5] hover:text-red-500 transition-colors shrink-0"
                            aria-label="Удалить"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center gap-1 rounded-full bg-[#F7F2E9] border border-[#E0D5C5]">
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[#EDE4D6]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[#EDE4D6]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="font-serif text-lg text-[#1A1210]">
                            {item.price * item.quantity} ₽
                          </span>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {!ordered && items.length > 0 && (
              <div className="border-t border-[#E0D5C5] px-5 py-5 space-y-4 bg-white/50">
                <div className="flex items-center justify-between">
                  <span className="text-[#6B5A4E]">Итого</span>
                  <span className="font-serif text-2xl text-[#1A1210]">
                    {totalPrice} ₽
                  </span>
                </div>
                <p className="text-xs text-[#9A8B7A]">
                  Доставка от 30 мин · Бесплатно от 1500 ₽
                </p>
                <button
                  onClick={handleOrder}
                  className="w-full rounded-full bg-[#C45C26] py-3.5 text-sm font-semibold text-white hover:bg-[#A84A1C] transition-colors shadow-lg shadow-[#C45C26]/25"
                >
                  Оформить заказ
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
