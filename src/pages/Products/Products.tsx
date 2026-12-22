import ContentPage from '../../components/UI/ContentPage';

const cards = [
  { title: 'Nursery Essentials', desc: 'Cribs, mattresses, bedding, storage, nightlights, monitors, and nursery furniture guides.', to: '/baby-products/nursery', bg: 'lavender' },
  { title: 'Feeding Products', desc: 'Bottles, breastfeeding accessories, feeding chairs, utensils, and food preparation tools.', to: '/baby-products/feeding', bg: 'sage' },
  { title: 'Toys & Learning', desc: 'Age-appropriate toys, sensory toys, educational toys, books, and developmental play items.', to: '/baby-products/toys', bg: 'blue' },
  { title: 'Baby Clothing', desc: 'Newborn clothing, sleepwear, seasonal clothing, and essential accessories for every age.', to: '/baby-products/clothing', bg: 'rose' },
  { title: 'Bath & Hygiene', desc: 'Bath products, towels, grooming essentials, and hygiene products for babies.', to: '/baby-products/bath', bg: 'sand' },
  { title: 'Safety Products', desc: 'Baby gates, childproofing, travel safety, car seats, and safety accessories.', to: '/baby-products/safety', bg: 'champagne' },
  { title: 'Travel Gear', desc: 'Strollers, baby carriers, travel bags, car seats, and travel accessories.', to: '/baby-products/travel', bg: 'lavender' },
  { title: 'Books for Baby', desc: 'Board books, picture books, bedtime stories, and age-appropriate reading material.', to: '/baby-products/books', bg: 'sage' },
];

export default function Products() {
  return (
    <ContentPage
      title="Baby Products & Buying Guides"
      subtitle="Essential product guides and recommendations for your growing family"
      metaDescription="Expert baby product guides: nursery essentials, feeding products, toys, clothing, safety gear, and travel accessories. Curated recommendations for new parents."
      intro="We research and curate product recommendations based on safety, quality, and genuine usefulness. Product links may include affiliate links, which are always clearly disclosed."
      cards={cards}
    />
  );
}
