import ContentPage from '../../components/UI/ContentPage';

const cards = [
  { title: '0-3 Months', desc: 'Early reflexes, visual tracking, first smiles, tummy time basics, and bonding through touch.', to: '/development/0-3-months', bg: 'lavender' },
  { title: '3-6 Months', desc: 'Rolling over, reaching for objects, babbling, social smiling, and introduction to textures.', to: '/development/3-6-months', bg: 'sage' },
  { title: '6-9 Months', desc: 'Sitting up, crawling beginnings, solid foods introduction, stranger awareness, and object permanence.', to: '/development/6-9-months', bg: 'blue' },
  { title: '9-12 Months', desc: 'Standing, first words, pincer grasp, waving bye-bye, and growing independence.', to: '/development/9-12-months', bg: 'rose' },
  { title: '12-18 Months', desc: 'First steps, vocabulary growth, pretend play beginnings, and emotional development.', to: '/development/12-18-months', bg: 'sand' },
  { title: '18-24 Months', desc: 'Running, two-word phrases, parallel play, emerging independence, and self-awareness.', to: '/development/18-24-months', bg: 'champagne' },
  { title: '2-3 Years', desc: 'Sentence formation, imaginative play, social skills, toilet training readiness, and motor skills.', to: '/development/2-3-years', bg: 'lavender' },
  { title: '3-5 Years', desc: 'Preschool readiness, cooperative play, storytelling, early literacy, and emotional regulation.', to: '/development/3-5-years', bg: 'sage' },
];

export default function Development() {
  return (
    <ContentPage
      title="Baby Development Milestones"
      subtitle="Age-by-age developmental milestones and growth guides"
      metaDescription="Track your baby's development from newborn to 5 years. Age-by-age milestones for motor skills, language, social, and cognitive growth based on pediatric research."
      intro="Every child develops at their own pace. These guides offer general milestones based on pediatric research — not fixed deadlines. Consult your pediatrician if you have concerns."
      cards={cards}
    />
  );
}
