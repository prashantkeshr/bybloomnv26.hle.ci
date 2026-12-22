import { Heart, Shield, Moon, Utensils, Brain } from 'lucide-react';
import ContentPage from '../../components/UI/ContentPage';

const cards = [
  { title: 'Pregnancy Preparation', desc: 'Get ready for your new arrival with comprehensive preparation guides covering nursery, finances, and wellness.', to: '/parenting/pregnancy', icon: <Heart size={22} />, bg: 'rose' },
  { title: 'Newborn Care', desc: 'Essential care guides for feeding, bathing, sleep, bonding, and understanding your newborn.', to: '/parenting/newborn', icon: <Heart size={22} />, bg: 'sage' },
  { title: 'Baby Safety', desc: 'Safe sleep practices, childproofing, car seat safety, food safety, and home safety essentials.', to: '/parenting/safety', icon: <Shield size={22} />, bg: 'blue' },
  { title: 'Baby Sleep', desc: 'Sleep routines, safe sleep guidelines, common sleep challenges, and age-appropriate sleep schedules.', to: '/parenting/baby-sleep', icon: <Moon size={22} />, bg: 'lavender' },
  { title: 'Feeding Guide', desc: 'Breastfeeding, formula feeding, introducing solids, meal planning, and feeding milestones.', to: '/parenting/feeding', icon: <Utensils size={22} />, bg: 'sand' },
  { title: 'Parent Wellbeing', desc: 'Self-care, managing stress, postpartum support, relationships, and finding your parenting community.', to: '/parenting/parent-wellbeing', icon: <Brain size={22} />, bg: 'champagne' },
];

export default function Parenting() {
  return (
    <ContentPage
      title="Parenting Hub"
      subtitle="Evidence-based guides for every stage of your parenting journey"
      metaDescription="Expert parenting guides covering pregnancy preparation, newborn care, baby safety, sleep routines, feeding, and parent wellbeing. Evidence-based advice from BabyBloom."
      intro="From pregnancy preparation to newborn care, our comprehensive guides are sourced from pediatric associations, WHO, and established parenting research."
      cards={cards}
    />
  );
}
