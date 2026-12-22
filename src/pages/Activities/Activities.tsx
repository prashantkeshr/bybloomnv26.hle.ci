import ContentPage from '../../components/UI/ContentPage';

const cards = [
  { title: 'Sensory Play', desc: 'Tactile exploration, water play, texture boards, sensory bins, and safe sensory experiences for every age.', to: '/activities/sensory', bg: 'lavender' },
  { title: 'Music & Rhythm', desc: 'Singing, instrument play, rhythm games, musical movement, and lullabies for bonding.', to: '/activities/music', bg: 'sage' },
  { title: 'Language & Reading', desc: 'Storytelling, board books, naming games, rhymes, and early language development activities.', to: '/activities/language', bg: 'blue' },
  { title: 'Outdoor Activities', desc: 'Nature walks, garden play, outdoor sensory experiences, and age-appropriate outdoor games.', to: '/activities/outdoor', bg: 'sage' },
  { title: 'Creative Activities', desc: 'Safe art projects, finger painting, stacking, building, and creative exploration activities.', to: '/activities/creative', bg: 'rose' },
  { title: 'Movement & Exercise', desc: 'Tummy time activities, crawling games, walking support, dancing, and physical development play.', to: '/activities/movement', bg: 'sand' },
];

export default function Activities() {
  return (
    <ContentPage
      title="Baby Activities & Play Ideas"
      subtitle="Fun, age-appropriate activities for every stage of development"
      metaDescription="Age-appropriate baby activities: sensory play, music, reading, outdoor fun, creative projects, and movement exercises. Support your baby's development through play."
      intro="Play is how babies learn about the world. These activities support development while creating joyful moments for you and your child."
      cards={cards}
    />
  );
}
