import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Leaf, Flame } from 'lucide-react';
import { menuItems, categories, type Category } from '../data/menu';
import { useCart } from '../context/CartContext';

export default function MenuSection() {
  const [active, setActive] = useState<Category | 'all'>('all');
  const { addItem } = useCart();

  const displayItems =
    active === 'all'
      ? menuItems.filter((i) =>
          ['classiche', 'specialty', 'veggie', 'mare'].includes(i.category)
        )
      : menuItems.filter((i) => i.category === active);

  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#F7F2E9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.25em] uppercase text-[#C45C26] font-semibold mb-3"
          >
            Il Menu
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#1A1210] tracking-tight"
          >
            Наше меню
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-[#5C4A3E] max-w-lg mx-auto"
          >
            Классические рецепты и авторские интерпретации из дровяной печи
          </motion.p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`rounded-full px-4 sm:px-5 py-2 text-sm font-medium transition-all ${
                active === cat.id
                  ? 'bg-[#C45C26] text-white shadow-md shadow-[#C45C26]/25'
                  : 'bg-white text-[#3D2B22] border border-[#E0D5C5] hover:border-[#C45C26]/50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {displayItems.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: idx * 0.04, duration: 0.4 }}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-[#EDE4D6] shadow-sm hover:shadow-xl hover:shadow-[#C45C26]/8 transition-shadow duration-500"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EDE4D6]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {item.tags && item.tags.length > 0 && (
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm ${
                            tag === 'хит'
                              ? 'bg-[#C45C26]/90 text-white'
                              : tag === 'острая'
                                ? 'bg-[#1A1210]/80 text-white'
                                : tag === 'премиум'
                                  ? 'bg-[#8B6914]/85 text-white'
                                  : 'bg-white/90 text-[#3D2B22]'
                          }`}
                        >
                          {tag === 'острая' && <Flame className="h-2.5 w-2.5" />}
                          {tag === 'вегетарианская' && <Leaf className="h-2.5 w-2.5" />}
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-serif text-xl text-[#1A1210] leading-tight">
                      {item.name}
                    </h3>
                    {item.weight && (
                      <span className="shrink-0 text-xs text-[#9A8B7A] mt-1">
                        {item.weight}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#6B5A4E] leading-relaxed mb-5 flex-1 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl text-[#1A1210]">
                      {item.price} ₽
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        addItem({
                          id: item.id,
                          name: item.name,
                          price: item.price,
                          image: item.image,
                        })
                      }
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C45C26] text-white shadow-md shadow-[#C45C26]/25 hover:bg-[#A84A1C] transition-colors"
                      aria-label={`Добавить ${item.name}`}
                    >
                      <Plus className="h-5 w-5" strokeWidth={2.5} />
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
