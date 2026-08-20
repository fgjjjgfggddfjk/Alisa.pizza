export type Category = 'classiche' | 'specialty' | 'veggie' | 'mare' | 'dolci' | 'bevande';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  tags?: string[];
  weight?: string;
}

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'classiche', label: 'Классика' },
  { id: 'specialty', label: 'Фирменные' },
  { id: 'veggie', label: 'Вегетарианские' },
  { id: 'mare', label: 'Море' },
  { id: 'dolci', label: 'Десерты' },
  { id: 'bevande', label: 'Напитки' },
];

export const menuItems: MenuItem[] = [
  {
    id: 'margherita',
    name: 'Margherita',
    description: 'Томатный соус San Marzano, моцарелла fior di latte, свежий базилик, оливковое масло extra virgin',
    price: 590,
    category: 'classiche',
    image: '/images/pizza-margherita.jpg',
    tags: ['хит', 'вегетарианская'],
    weight: '420 г',
  },
  {
    id: 'pepperoni',
    name: 'Diavola',
    description: 'Острая салями, моцарелла, томатный соус, хлопья чили, орегано',
    price: 690,
    category: 'classiche',
    image: '/images/pizza-pepperoni.jpg',
    tags: ['острая'],
    weight: '450 г',
  },
  {
    id: 'quattro',
    name: 'Quattro Formaggi',
    description: 'Моцарелла, горгонзола, пармезан, фонтина на сливочной основе',
    price: 750,
    category: 'classiche',
    image: '/images/pizza-quattro.jpg',
    tags: ['вегетарианская'],
    weight: '440 г',
  },
  {
    id: 'prosciutto',
    name: 'Prosciutto e Rucola',
    description: 'Прошутто крудо, руккола, пармезан, моцарелла, томатный соус',
    price: 890,
    category: 'specialty',
    image: '/images/pizza-prosciutto.jpg',
    tags: ['хит'],
    weight: '460 г',
  },
  {
    id: 'funghi',
    name: 'Tartufo Funghi',
    description: 'Белые грибы, трюфельное масло, моцарелла, пармезан, розмарин',
    price: 990,
    category: 'specialty',
    image: '/images/pizza-funghi.jpg',
    tags: ['премиум'],
    weight: '430 г',
  },
  {
    id: 'veggie',
    name: 'Ortolana',
    description: 'Цукини, баклажаны, болгарский перец, черри, моцарелла, песто',
    price: 680,
    category: 'veggie',
    image: '/images/pizza-veggie.jpg',
    tags: ['вегетарианская'],
    weight: '450 г',
  },
  {
    id: 'mare',
    name: 'Frutti di Mare',
    description: 'Креветки, мидии, кальмары, чеснок, петрушка, томатный соус',
    price: 1090,
    category: 'mare',
    image: '/images/pizza-mare.jpg',
    tags: ['премиум'],
    weight: '480 г',
  },
  {
    id: 'capricciosa',
    name: 'Capricciosa',
    description: 'Ветчина, артишоки, грибы, маслины, моцарелла, томатный соус',
    price: 790,
    category: 'classiche',
    image: '/images/pizza-pepperoni.jpg',
    weight: '470 г',
  },
  {
    id: 'bianca',
    name: 'Bianca al Tartufo',
    description: 'Сливочный соус, моцарелла, трюфель, пармезан, руккола',
    price: 1050,
    category: 'specialty',
    image: '/images/pizza-funghi.jpg',
    tags: ['премиум', 'вегетарианская'],
    weight: '420 г',
  },
  {
    id: 'tonno',
    name: 'Tonno e Cipolla',
    description: 'Тунец, красный лук, каперсы, моцарелла, томатный соус',
    price: 820,
    category: 'mare',
    image: '/images/pizza-mare.jpg',
    weight: '450 г',
  },
  {
    id: 'tiramisu',
    name: 'Tiramisù',
    description: 'Классический тирамису с маскарпоне и эспрессо',
    price: 420,
    category: 'dolci',
    image: '/images/ingredients.jpg',
    weight: '180 г',
  },
  {
    id: 'panna',
    name: 'Panna Cotta',
    description: 'Ванильная панна-котта с ягодным кули',
    price: 380,
    category: 'dolci',
    image: '/images/ingredients.jpg',
    weight: '160 г',
  },
  {
    id: 'acqua',
    name: 'Acqua Panna',
    description: 'Минеральная вода 0.5 л',
    price: 180,
    category: 'bevande',
    image: '/images/interior.jpg',
  },
  {
    id: 'limonata',
    name: 'Limonata',
    description: 'Домашний лимонад с мятой и имбирём',
    price: 320,
    category: 'bevande',
    image: '/images/ingredients.jpg',
  },
  {
    id: 'espresso',
    name: 'Espresso',
    description: 'Итальянский эспрессо из зёрен 100% arabica',
    price: 180,
    category: 'bevande',
    image: '/images/interior.jpg',
  },
];

export const builderBases = [
  { id: 'tomato', name: 'Томатный соус', price: 0 },
  { id: 'cream', name: 'Сливочный соус', price: 50 },
  { id: 'pesto', name: 'Песто', price: 80 },
  { id: 'bbq', name: 'BBQ соус', price: 60 },
];

export const builderSizes = [
  { id: '25', name: '25 см', price: 0, multiplier: 1 },
  { id: '30', name: '30 см', price: 150, multiplier: 1.2 },
  { id: '35', name: '35 см', price: 280, multiplier: 1.4 },
];

export const builderToppings = [
  { id: 'mozzarella', name: 'Моцарелла', price: 80, category: 'сыр' },
  { id: 'parmesan', name: 'Пармезан', price: 90, category: 'сыр' },
  { id: 'gorgonzola', name: 'Горгонзола', price: 100, category: 'сыр' },
  { id: 'pepperoni', name: 'Пепперони', price: 120, category: 'мясо' },
  { id: 'prosciutto', name: 'Прошутто', price: 150, category: 'мясо' },
  { id: 'chicken', name: 'Курица', price: 110, category: 'мясо' },
  { id: 'mushrooms', name: 'Грибы', price: 70, category: 'овощи' },
  { id: 'olives', name: 'Маслины', price: 60, category: 'овощи' },
  { id: 'tomatoes', name: 'Томаты черри', price: 70, category: 'овощи' },
  { id: 'arugula', name: 'Руккола', price: 50, category: 'овощи' },
  { id: 'basil', name: 'Базилик', price: 40, category: 'овощи' },
  { id: 'jalapeno', name: 'Халапеньо', price: 50, category: 'овощи' },
  { id: 'shrimp', name: 'Креветки', price: 180, category: 'море' },
  { id: 'truffle', name: 'Трюфельное масло', price: 120, category: 'соусы' },
];

export const reviews = [
  {
    id: 1,
    name: 'Анна К.',
    rating: 5,
    text: 'Лучшая пицца в городе! Тонкое тесто, как в Неаполе. Margherita — просто шедевр. Обязательно вернёмся.',
    date: '12 марта 2026',
    avatar: 'АК',
  },
  {
    id: 2,
    name: 'Дмитрий С.',
    rating: 5,
    text: 'Заказывали Prosciutto e Rucola и Tartufo. Доставка за 35 минут, пицца горячая. Атмосфера ресторана — огонь.',
    date: '8 марта 2026',
    avatar: 'ДС',
  },
  {
    id: 3,
    name: 'Мария В.',
    rating: 5,
    text: 'Конструктор пиццы — гениально! Собрала свою идеальную с трюфелем и креветками. Персонал внимательный.',
    date: '1 марта 2026',
    avatar: 'МВ',
  },
  {
    id: 4,
    name: 'Игорь П.',
    rating: 4,
    text: 'Очень достойный уровень. Frutti di Mare свежайшие. Единственное — в пятницу вечером очередь, лучше бронировать.',
    date: '22 февраля 2026',
    avatar: 'ИП',
  },
];
