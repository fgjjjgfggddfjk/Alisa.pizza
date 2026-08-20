import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { reviews } from '../data/menu';

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-[#F7F2E9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.25em] uppercase text-[#C45C26] font-semibold mb-3"
          >
            Recensioni
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#1A1210] tracking-tight"
          >
            Отзывы гостей
          </motion.h2>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-[#C45C26] text-[#C45C26]"
                />
              ))}
            </div>
            <span className="text-sm text-[#6B5A4E]">4.9 · 280+ отзывов</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="relative flex flex-col rounded-2xl bg-white border border-[#EDE4D6] p-6 shadow-sm hover:shadow-lg hover:shadow-[#C45C26]/6 transition-shadow duration-400"
            >
              <Quote className="absolute top-5 right-5 h-8 w-8 text-[#EDE4D6]" />
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C45C26]/10 text-[#C45C26] text-sm font-semibold">
                  {review.avatar}
                </div>
                <div>
                  <div className="font-medium text-[#1A1210] text-sm">
                    {review.name}
                  </div>
                  <div className="text-xs text-[#9A8B7A]">{review.date}</div>
                </div>
              </div>
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < review.rating
                        ? 'fill-[#C45C26] text-[#C45C26]'
                        : 'text-[#E0D5C5]'
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-[#5C4A3E] leading-relaxed flex-1">
                {review.text}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
