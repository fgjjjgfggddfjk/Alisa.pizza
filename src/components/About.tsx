import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden">
              <img
                src="/images/pizza-margherita.jpg"
                alt="Фирменная пицца FORNO"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-3 sm:right-6 rounded-2xl bg-[#C45C26] text-white px-5 py-4 shadow-xl">
              <div className="font-serif text-3xl">90 сек</div>
              <div className="text-xs text-white/80 tracking-wide">в печи при 450°C</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs tracking-[0.25em] uppercase text-[#C45C26] font-semibold mb-3">
              La Nostra Storia
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1A1210] tracking-tight mb-6 leading-tight">
              Печь — сердце
              <br />
              нашей кухни
            </h2>
            <div className="space-y-4 text-[#5C4A3E] leading-relaxed">
              <p>
                FORNO родился из любви к настоящей неаполитанской пицце.
                Мы привезли традицию из Кампании: длительная ферментация теста,
                мука Tipo 00 и томаты San Marzano DOP.
              </p>
              <p>
                Каждая пицца выпекается в дровяной печи мастером-пиццайоло.
                Никаких компромиссов — только огонь, время и лучшие продукты.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { n: '48ч', l: 'Ферментация' },
                { n: 'Tipo 00', l: 'Мука' },
                { n: 'DOP', l: 'Ингредиенты' },
              ].map((item) => (
                <div
                  key={item.l}
                  className="rounded-2xl border border-[#EDE4D6] bg-[#F7F2E9]/80 px-3 py-4 text-center"
                >
                  <div className="font-serif text-xl sm:text-2xl text-[#1A1210]">
                    {item.n}
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#9A8B7A] mt-1">
                    {item.l}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
