import ContentPage from '../../components/UI/ContentPage';

const cards = [
  { title: 'Parenting Books', desc: 'Expert-recommended books on parenting approaches, communication, and family relationships.', to: '/books/parenting', bg: 'lavender' },
  { title: 'Newborn Care Books', desc: 'Essential reading for new parents covering feeding, sleep, health, and newborn essentials.', to: '/books/newborn', bg: 'sage' },
  { title: 'Baby Development', desc: 'Books on cognitive, physical, emotional, and social development milestones.', to: '/books/development', bg: 'blue' },
  { title: 'Activity Books', desc: 'Books with age-appropriate activities, crafts, games, and play ideas for babies and toddlers.', to: '/books/activities', bg: 'rose' },
  { title: 'Pregnancy Guides', desc: 'Week-by-week pregnancy guides, birth preparation, and prenatal wellness resources.', to: '/books/pregnancy', bg: 'sand' },
  { title: 'Free Resources', desc: 'Public domain books, official health publications, WHO and UNICEF guides, and open-access materials.', to: '/books/free-resources', bg: 'champagne' },
];

export default function Books() {
  return (
    <ContentPage
      title="Parenting Books & Resources"
      subtitle="Curated reading recommendations for every stage of parenthood"
      metaDescription="Best parenting books: newborn care, baby development, pregnancy guides, activity books, and free resources from WHO and UNICEF. Expert recommendations for parents."
      intro="Our book recommendations come from established publishers, pediatric experts, and trusted parenting authors. Free resources are sourced from official health organizations and public domain."
      cards={cards}
    />
  );
}
