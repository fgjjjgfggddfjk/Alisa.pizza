import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contacts() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', phone: '', message: '' });
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contacts" className="py-20 sm:py-28 bg-[#F7F2E9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.25em] uppercase text-[#C45C26] font-semibold mb-3"
          >
            Contatti
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#1A1210] tracking-tight"
          >
            Контакты
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="rounded-3xl overflow-hidden border border-[#EDE4D6] shadow-sm h-64 sm:h-80 lg:h-[420px] bg-[#EDE4D6]">
              <iframe
                title="Карта FORNO"
                src="https://www.openstreetmap.org/export/embed.html?bbox=37.588%2C55.748%2C37.612%2C55.760&layer=mapnik&marker=55.754%2C37.600"
                className="h-full w-full border-0 grayscale-[20%] contrast-[0.95]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href="https://maps.google.com/?q=Москва,+ул.+Арбат,+24"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 rounded-2xl bg-white border border-[#EDE4D6] p-4 hover:border-[#C45C26]/40 transition-colors"
              >
                <MapPin className="h-5 w-5 text-[#C45C26] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-[#1A1210]">Адрес</div>
                  <div className="text-sm text-[#6B5A4E]">
                    Москва, ул. Арбат, 24
                  </div>
                </div>
              </a>
              <a
                href="tel:+74951234567"
                className="flex items-start gap-3 rounded-2xl bg-white border border-[#EDE4D6] p-4 hover:border-[#C45C26]/40 transition-colors"
              >
                <Phone className="h-5 w-5 text-[#C45C26] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-[#1A1210]">Телефон</div>
                  <div className="text-sm text-[#6B5A4E]">+7 (495) 123-45-67</div>
                </div>
              </a>
              <a
                href="mailto:ciao@forno.pizza"
                className="flex items-start gap-3 rounded-2xl bg-white border border-[#EDE4D6] p-4 hover:border-[#C45C26]/40 transition-colors"
              >
                <Mail className="h-5 w-5 text-[#C45C26] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-[#1A1210]">Email</div>
                  <div className="text-sm text-[#6B5A4E]">ciao@forno.pizza</div>
                </div>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 rounded-2xl bg-white border border-[#EDE4D6] p-4 hover:border-[#C45C26]/40 transition-colors"
              >
                <Instagram className="h-5 w-5 text-[#C45C26] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-[#1A1210]">Instagram</div>
                  <div className="text-sm text-[#6B5A4E]">@forno.pizza</div>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-3xl bg-white border border-[#EDE4D6] p-6 sm:p-8 shadow-sm"
          >
            <h3 className="font-serif text-2xl text-[#1A1210] mb-2">
              Забронировать стол
            </h3>
            <p className="text-sm text-[#6B5A4E] mb-6">
              Оставьте заявку — перезвоним в течение 15 минут
            </p>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#C45C26]/15 text-[#C45C26]">
                  <Send className="h-6 w-6" />
                </div>
                <p className="font-serif text-xl text-[#1A1210]">Заявка отправлена!</p>
                <p className="text-sm text-[#6B5A4E] mt-2">Мы скоро свяжемся с вами</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#6B5A4E] mb-1.5 tracking-wide uppercase">
                    Имя
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-[#E0D5C5] bg-[#F7F2E9]/50 px-4 py-3 text-sm text-[#1A1210] outline-none focus:border-[#C45C26] focus:ring-2 focus:ring-[#C45C26]/15 transition-all"
                    placeholder="Как к вам обращаться"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6B5A4E] mb-1.5 tracking-wide uppercase">
                    Телефон
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl border border-[#E0D5C5] bg-[#F7F2E9]/50 px-4 py-3 text-sm text-[#1A1210] outline-none focus:border-[#C45C26] focus:ring-2 focus:ring-[#C45C26]/15 transition-all"
                    placeholder="+7 (___) ___-__-__"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6B5A4E] mb-1.5 tracking-wide uppercase">
                    Комментарий
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#E0D5C5] bg-[#F7F2E9]/50 px-4 py-3 text-sm text-[#1A1210] outline-none focus:border-[#C45C26] focus:ring-2 focus:ring-[#C45C26]/15 transition-all resize-none"
                    placeholder="Дата, время, количество гостей"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#C45C26] py-3.5 text-sm font-semibold text-white hover:bg-[#A84A1C] transition-colors shadow-md shadow-[#C45C26]/20"
                >
                  Отправить заявку
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
