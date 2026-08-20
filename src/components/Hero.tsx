import { motion } from 'framer-motion';
import { ArrowRight, Flame } from 'lucide-react';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[100svh] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/hero-pizza.jpg"
          alt="Пицца из дровяной печи FORNO"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1210]/90 via-[#1A1210]/45 to-[#1A1210]/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1210]/50 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24 pt-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 mb-6">
            <Flame className="h-3.5 w-3.5 text-[#E07A3D]" />
            <span className="text-xs tracking-[0.2em] uppercase text-white/90 font-medium">
              Дровяная печь · Неаполь
            </span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-[0.95] tracking-tight mb-6">
            Огонь.
            <br />
            <span className="text-[#E8A87C]">Тесто.</span>
            <br />
            Италия.
          </h1>

          <p className="text-base sm:text-lg text-white/75 max-w-md mb-10 leading-relaxed font-light">
            Аутентичная неаполитанская пицца из дровяной печи.
            Мука Tipo 00, San Marzano и 90 секунд при 450°C.
          </p>

          <div className="flex flex-wrap gap-3">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollTo('#menu')}
              className="inline-flex items-center gap-2 rounded-full bg-[#C45C26] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#C45C26]/30 hover:bg-[#A84A1C] transition-colors"
            >
              Заказать
              <ArrowRight className="h-4 w-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollTo('#builder')}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-7 py-3.5 text-sm font-medium text-white hover:bg-white/20 transition-colors"
            >
              Собрать свою
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-14 sm:mt-20 grid grid-cols-3 gap-6 sm:gap-10 max-w-lg"
        >
          {[
            { value: '450°C', label: 'Дровяная печь' },
            { value: '12+', label: 'Видов пиццы' },
            { value: '30 мин', label: 'Доставка' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-serif text-2xl sm:text-3xl text-white mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-white/55 tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
