import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import {
  builderBases,
  builderSizes,
  builderToppings,
} from '../data/menu';
import { useCart } from '../context/CartContext';

const BASE_PRICE = 450;

export default function PizzaBuilder() {
  const [size, setSize] = useState(builderSizes[1].id);
  const [base, setBase] = useState(builderBases[0].id);
  const [toppings, setToppings] = useState<string[]>(['mozzarella']);
  const { addItem } = useCart();

  const selectedSize = builderSizes.find((s) => s.id === size)!;
  const selectedBase = builderBases.find((b) => b.id === base)!;

  const total = useMemo(() => {
    const toppingsPrice = toppings.reduce((sum, id) => {
      const t = builderToppings.find((x) => x.id === id);
      return sum + (t?.price || 0);
    }, 0);
    return BASE_PRICE + selectedSize.price + selectedBase.price + toppingsPrice;
  }, [size, base, toppings, selectedSize, selectedBase]);

  const toggleTopping = (id: string) => {
    setToppings((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    const toppingNames = toppings
      .map((id) => builderToppings.find((t) => t.id === id)?.name)
      .filter(Boolean)
      .join(', ');
    const details = `${selectedSize.name} · ${selectedBase.name}${toppingNames ? ` · ${toppingNames}` : ''}`;
    addItem({
      id: `custom-${Date.now()}`,
      name: 'Своя пицца',
      price: total,
      image: '/images/pizza-margherita.jpg',
      details,
    });
  };

  const categories = [...new Set(builderToppings.map((t) => t.category))];

  return (
    <section id="builder" className="py-20 sm:py-28 bg-[#1A1210] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img
          src="/images/interior.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A1210] via-[#1A1210]/95 to-[#1A1210]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.25em] uppercase text-[#E07A3D] font-semibold mb-3"
          >
            Crea la tua
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-tight"
          >
            Конструктор пиццы
          </motion.h2>
          <p className="mt-4 text-white/55 max-w-md mx-auto">
            Соберите идеальную пиццу — размер, соус и топпинги на ваш вкус
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2 flex flex-col items-center">
            <motion.div
              key={toppings.join('-') + size + base}
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative w-full max-w-sm aspect-square"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#C45C26]/30 to-transparent blur-3xl" />
              <div className="relative h-full w-full rounded-full overflow-hidden border-4 border-[#C45C26]/40 shadow-2xl shadow-[#C45C26]/20">
                <img
                  src="/images/pizza-margherita.jpg"
                  alt="Ваша пицца"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-[#1A1210]/20" />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-[#C45C26] px-6 py-2.5 shadow-lg whitespace-nowrap">
                <span className="font-serif text-2xl">{total} ₽</span>
              </div>
            </motion.div>

            <div className="mt-10 w-full max-w-sm space-y-2 text-sm text-white/60">
              <div className="flex justify-between">
                <span>Размер</span>
                <span className="text-white">{selectedSize.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Основа</span>
                <span className="text-white">{selectedBase.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Топпинги</span>
                <span className="text-white">{toppings.length}</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAdd}
              className="mt-8 w-full max-w-sm inline-flex items-center justify-center gap-2 rounded-full bg-[#C45C26] px-7 py-4 text-sm font-semibold text-white hover:bg-[#A84A1C] transition-colors shadow-lg shadow-[#C45C26]/30"
            >
              <Plus className="h-4 w-4" />
              Добавить в корзину · {total} ₽
            </motion.button>
          </div>

          <div className="lg:col-span-3 space-y-8">
            <div>
              <h3 className="text-sm tracking-[0.15em] uppercase text-white/40 mb-3 font-medium">
                Размер
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {builderSizes.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSize(s.id)}
                    className={`rounded-2xl border px-4 py-4 text-center transition-all ${
                      size === s.id
                        ? 'border-[#C45C26] bg-[#C45C26]/15 text-white'
                        : 'border-white/10 bg-white/5 text-white/70 hover:border-white/25'
                    }`}
                  >
                    <div className="font-serif text-xl mb-0.5">{s.name}</div>
                    <div className="text-xs text-white/40">
                      {s.price === 0 ? 'базовый' : `+${s.price} ₽`}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm tracking-[0.15em] uppercase text-white/40 mb-3 font-medium">
                Соус
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {builderBases.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setBase(b.id)}
                    className={`rounded-2xl border px-3 py-3.5 text-center text-sm transition-all ${
                      base === b.id
                        ? 'border-[#C45C26] bg-[#C45C26]/15 text-white'
                        : 'border-white/10 bg-white/5 text-white/70 hover:border-white/25'
                    }`}
                  >
                    <div className="font-medium">{b.name}</div>
                    <div className="text-xs text-white/40 mt-0.5">
                      {b.price === 0 ? 'вкл.' : `+${b.price} ₽`}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm tracking-[0.15em] uppercase text-white/40 mb-3 font-medium">
                Топпинги
              </h3>
              {categories.map((cat) => (
                <div key={cat} className="mb-4">
                  <p className="text-xs text-white/30 mb-2 capitalize">{cat}</p>
                  <div className="flex flex-wrap gap-2">
                    {builderToppings
                      .filter((t) => t.category === cat)
                      .map((t) => {
                        const active = toppings.includes(t.id);
                        return (
                          <button
                            key={t.id}
                            onClick={() => toggleTopping(t.id)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm transition-all ${
                              active
                                ? 'border-[#C45C26] bg-[#C45C26] text-white'
                                : 'border-white/10 bg-white/5 text-white/70 hover:border-white/25'
                            }`}
                          >
                            {active && <Check className="h-3.5 w-3.5" />}
                            {t.name}
                            <span className={active ? 'text-white/70' : 'text-white/35'}>
                              +{t.price}
                            </span>
                          </button>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
