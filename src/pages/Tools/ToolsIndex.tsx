import { Sparkles, Shuffle, GitCompareArrows, MessageSquareHeart, Users, CheckSquare, Gift } from 'lucide-react';
import ContentPage from '../../components/UI/ContentPage';

const cards = [
  { title: 'Name Generator', desc: 'Generate baby names based on gender, origin, meaning, style, and custom preferences.', to: '/tools/name-generator', icon: <Sparkles size={22} />, bg: 'lavender' },
  { title: 'Name Roulette', desc: 'Spin the wheel and discover random baby names. Save your favorites and skip the rest.', to: '/tools/name-roulette', icon: <Shuffle size={22} />, bg: 'sage' },
  { title: 'Compare Names', desc: 'Compare up to 5 names side by side across meaning, origin, length, and more.', to: '/tools/name-compare', icon: <GitCompareArrows size={22} />, bg: 'blue' },
  { title: 'Name Quiz', desc: 'Answer a few questions about your preferences and discover personalized name recommendations.', to: '/tools/name-quiz', icon: <MessageSquareHeart size={22} />, bg: 'rose' },
  { title: 'Sibling Matcher', desc: 'Find names that complement your existing children\'s names in style, culture, and sound.', to: '/tools/sibling-matcher', icon: <Users size={22} />, bg: 'sand' },
  { title: 'Baby Checklist', desc: 'Interactive checklists for pregnancy preparation, newborn essentials, and first year milestones.', to: '/tools/baby-checklist', icon: <CheckSquare size={22} />, bg: 'champagne' },
  { title: 'Gift Finder', desc: 'Discover age-appropriate baby gifts for every occasion and budget.', to: '/tools/baby-gift-finder', icon: <Gift size={22} />, bg: 'lavender' },
];

export default function ToolsIndex() {
  return (
    <ContentPage
      title="Baby Name Discovery Tools"
      subtitle="Interactive tools to help you find the perfect name and prepare for parenthood"
      metaDescription="Free baby name tools: name generator, name roulette, name comparison, sibling name matcher, and baby checklists. Find the perfect name with BabyBloom."
      cards={cards}
    />
  );
}
