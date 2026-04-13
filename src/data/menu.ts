export type MenuItem = {
  name: string;
  description: string;
  price: string;
  badge: string;
  icon: keyof typeof import('@expo/vector-icons/MaterialCommunityIcons').MaterialCommunityIcons.glyphMap;
};

export type MenuCategory = {
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  heroIcon: keyof typeof import('@expo/vector-icons/MaterialCommunityIcons').MaterialCommunityIcons.glyphMap;
  chips: string[];
  items: MenuItem[];
};

export const menuCategories: Record<'pizza' | 'hamburguer' | 'bebidas' | 'sobremesas', MenuCategory> = {
  pizza: {
    title: 'Pizzas',
    subtitle: 'Opções tradicionais do restaurante',
    description: 'Seleção simples de sabores para montar o pedido.',
    accent: '#A855F7',
    heroIcon: 'pizza',
    chips: ['Forno a lenha', 'Massa fina', 'Sabores clássicos'],
    items: [
      { name: 'Margherita', description: 'Molho, muçarela e manjericão.', price: 'R$ 44,90', badge: 'Clássica', icon: 'leaf' },
      { name: 'Calabresa', description: 'Calabresa, cebola e orégano.', price: 'R$ 49,90', badge: 'Tradicional', icon: 'fire' },
      { name: 'Quatro Queijos', description: 'Muçarela, parmesão, provolone e catupiry.', price: 'R$ 52,90', badge: 'Cremosa', icon: 'cheese' },
      { name: 'Frango com Catupiry', description: 'Frango desfiado e catupiry.', price: 'R$ 51,90', badge: 'Popular', icon: 'silverware-fork-knife' },
    ],
  },
  hamburguer: {
    title: 'Hambúrgueres',
    subtitle: 'Lanches da casa',
    description: 'Combinações básicas e completas de hambúrguer.',
    accent: '#EF4444',
    heroIcon: 'hamburger',
    chips: ['Molho da casa', 'Carne bovina', 'Combo opcional'],
    items: [
      { name: 'Classic Burger', description: 'Carne, cheddar, picles e molho.', price: 'R$ 39,90', badge: 'Simples', icon: 'food' },
      { name: 'Bacon Burger', description: 'Bacon, cheddar e cebola.', price: 'R$ 45,90', badge: 'Mais pedido', icon: 'bacon' },
      { name: 'Chicken Burger', description: 'Frango empanado, queijo e salada.', price: 'R$ 37,90', badge: 'Frango', icon: 'drumstick' },
      { name: 'Veggie Burger', description: 'Hambúrguer vegetal com salada.', price: 'R$ 36,90', badge: 'Vegetariano', icon: 'sprout' },
    ],
  },
  bebidas: {
    title: 'Bebidas',
    subtitle: 'Opções geladas',
    description: 'Bebidas para acompanhar o lanche ou a pizza.',
    accent: '#C084FC',
    heroIcon: 'cup',
    chips: ['Geladas', 'Sem álcool', 'Sucos e refrigerantes'],
    items: [
      { name: 'Limonada', description: 'Limão e hortelã.', price: 'R$ 12,90', badge: 'Natural', icon: 'glass-cocktail' },
      { name: 'Refrigerante', description: 'Lata 350 ml.', price: 'R$ 8,90', badge: 'Lata', icon: 'soda' },
      { name: 'Suco Natural', description: 'Sabores da estação.', price: 'R$ 11,90', badge: 'Suco', icon: 'fruit-cherries' },
      { name: 'Milkshake', description: 'Baunilha, chocolate ou morango.', price: 'R$ 16,90', badge: 'Doce', icon: 'cupcake' },
    ],
  },
  sobremesas: {
    title: 'Sobremesas',
    subtitle: 'Doces do dia',
    description: 'Sobremesas simples para fechar o pedido.',
    accent: '#FB7185',
    heroIcon: 'cake-variant',
    chips: ['Feitas na hora', 'Porção individual', 'Clássicos da casa'],
    items: [
      { name: 'Brownie', description: 'Com calda e sorvete.', price: 'R$ 18,90', badge: 'Favorito', icon: 'ice-cream' },
      { name: 'Pudim', description: 'Com calda de caramelo.', price: 'R$ 14,90', badge: 'Tradicional', icon: 'circle' },
      { name: 'Petit Gâteau', description: 'Recheio quente e sorvete.', price: 'R$ 21,90', badge: 'Especial', icon: 'cake' },
      { name: 'Açaí', description: 'Com banana, morango e granola.', price: 'R$ 17,90', badge: 'Frio', icon: 'fruit-grapes' },
    ],
  },
};