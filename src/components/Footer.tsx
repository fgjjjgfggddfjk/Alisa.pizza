import { Instagram, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1A1210] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C45C26] font-serif text-lg font-bold">
                F
              </span>
              <span className="font-serif text-2xl tracking-[0.15em] font-semibold">
                FORNO
              </span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Неаполитанская пицца из дровяной печи в самом сердце Москвы.
              Autentico sapore italiano.
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-white/35 mb-4 font-medium">
              Навигация
            </h4>
            <ul className="space-y-2.5 text-sm text-white/65">
              {[
                { href: '#menu', label: 'Меню' },
                { href: '#builder', label: 'Конструктор' },
                { href: '#reviews', label: 'Отзывы' },
                { href: '#delivery', label: 'Доставка' },
                { href: '#contacts', label: 'Контакты' },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="hover:text-[#E07A3D] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-white/35 mb-4 font-medium">
              Контакты
            </h4>
            <ul className="space-y-3 text-sm text-white/65">
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#C45C26]" />
                <a href="tel:+74951234567" className="hover:text-white transition-colors">
                  +7 (495) 123-45-67
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#C45C26]" />
                <a href="mailto:ciao@forno.pizza" className="hover:text-white transition-colors">
                  ciao@forno.pizza
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="h-3.5 w-3.5 text-[#C45C26]" />
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  @forno.pizza
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-white/35 mb-4 font-medium">
              Адрес
            </h4>
            <p className="text-sm text-white/65 leading-relaxed">
              Москва, ул. Арбат, 24
              <br />
              м. Арбатская · 3 мин
            </p>
            <p className="mt-4 text-sm text-white/45">
              Пн–Чт 12:00–23:00
              <br />
              Пт–Сб 12:00–01:00
              <br />
              Вс 12:00–22:00
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/35">
            © {new Date().getFullYear()} FORNO. Все права защищены.
          </p>
          <p className="text-xs text-white/25 tracking-wide">
            Fatto con amore a Mosca
          </p>
        </div>
      </div>
    </footer>
  );
}
