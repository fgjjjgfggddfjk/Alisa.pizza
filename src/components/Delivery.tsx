import { motion } from 'framer-motion';
import { Clock, Truck, CreditCard, MapPin } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: '30–45 минут',
    text: 'Среднее время доставки по центру. Готовим после заказа — всегда свежая.',
  },
  {
    icon: Truck,
    title: 'Бесплатно от 1500 ₽',
    text: 'Доставка 250 ₽ при заказе до 1500 ₽. Самовывоз — всегда бесплатно.',
  },
  {
    icon: CreditCard,
    title: 'Удобная оплата',
    text: 'Картой онлайн, при получении или наличными курьеру.',
  },
  {
    icon: MapPin,
    title: 'Зона доставки',
    text: 'Центр, Арбат, Хамовники, Пресня, Замоскворечье и ближайшие районы.',
  },
];

export default function Delivery() {
  return (
    <section id="delivery" className="py-20 sm:py-28 bg-[#EDE4D6]/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs tracking-[0.25em] uppercase text-[#C45C26] font-semibold mb-3"
            >
              Consegna
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-4xl sm:text-5xl text-[#1A1210] tracking-tight mb-4"
            >
              Доставка и самовывоз
            </motion.h2>
            <p className="text-[#6B5A4E] mb-10 max-w-md leading-relaxed">
              Привезём горячую пиццу в термосумках, сохраняя хруст бортика и
              аромат дровяной печи. Или заберите сами — скидка 10%.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {features.map((f, idx) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="rounded-2xl bg-white border border-[#EDE4D6] p-5 hover:border-[#C45C26]/30 transition-colors"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#C45C26]/10">
                    <f.icon className="h-5 w-5 text-[#C45C26]" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-medium text-[#1A1210] mb-1.5">{f.title}</h3>
                  <p className="text-sm text-[#6B5A4E] leading-relaxed">{f.text}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden">
              <img
                src="/images/ingredients.jpg"
                alt="Свежие итальянские ингредиенты"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 sm:left-8 right-4 sm:right-auto sm:max-w-xs rounded-2xl bg-white p-5 shadow-xl border border-[#EDE4D6]">
              <p className="font-serif text-lg text-[#1A1210] mb-1">
                Часы работы
              </p>
              <div className="space-y-1 text-sm text-[#6B5A4E]">
                <div className="flex justify-between gap-6">
                  <span>Пн–Чт</span>
                  <span className="font-medium text-[#1A1210]">12:00–23:00</span>
                </div>
                <div className="flex justify-between gap-6">
                  <span>Пт–Сб</span>
                  <span className="font-medium text-[#1A1210]">12:00–01:00</span>
                </div>
                <div className="flex justify-between gap-6">
                  <span>Вс</span>
                  <span className="font-medium text-[#1A1210]">12:00–22:00</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
