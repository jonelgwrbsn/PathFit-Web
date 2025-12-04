export interface Exercise {
  id: string;
  title: string;
  type: 'aerobic' | 'anaerobic';
  description: string;
  duration: string;
  intensity: 'Low' | 'Moderate' | 'High' | 'Very High';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  calories: string;
  imageUrl: string;
  benefits: string[];
}

export const exercises: Exercise[] = [
  // Aerobic Exercises
  {
    id: 'aero-1',
    title: 'Long Distance Running',
    type: 'aerobic',
    description: 'A steady-paced run that improves cardiovascular endurance and mental toughness.',
    duration: '30-60 mins',
    intensity: 'Moderate',
    difficulty: 'Intermediate',
    calories: '300-600',
    imageUrl: 'https://images.unsplash.com/photo-1745790289741-12a211a8325d?q=80&w=1080',
    benefits: ['Heart Health', 'Stamina', 'Weight Loss']
  },
  {
    id: 'aero-2',
    title: 'Swimming Laps',
    type: 'aerobic',
    description: 'Full-body resistance workout with minimal impact on joints.',
    duration: '30-45 mins',
    intensity: 'Moderate',
    difficulty: 'Intermediate',
    calories: '400-700',
    imageUrl: 'https://images.unsplash.com/photo-1721097777532-e1038b9fcb1f?q=80&w=1080',
    benefits: ['Full Body Tone', 'Lung Capacity', 'Low Impact']
  },
  {
    id: 'aero-3',
    title: 'Road Cycling',
    type: 'aerobic',
    description: 'Covering long distances on a bike, building leg strength and stamina.',
    duration: '45-90 mins',
    intensity: 'Moderate',
    difficulty: 'Beginner',
    calories: '400-800',
    imageUrl: 'https://images.unsplash.com/photo-1681295686947-49d226a2e9aa?q=80&w=1080',
    benefits: ['Leg Strength', 'Joint Mobility', 'Endurance']
  },
  {
    id: 'aero-4',
    title: 'Jump Rope',
    type: 'aerobic',
    description: 'High-cadence jumping that improves coordination and cardiovascular health.',
    duration: '15-20 mins',
    intensity: 'High',
    difficulty: 'Intermediate',
    calories: '200-300',
    imageUrl: 'https://images.unsplash.com/photo-1516876345887-6dd74f80787a?q=80&w=1080',
    benefits: ['Coordination', 'Bone Density', 'Agility']
  },
  {
    id: 'aero-5',
    title: 'Rowing Machine',
    type: 'aerobic',
    description: 'Rhythmic rowing action that works the back, legs, and core simultaneously.',
    duration: '20-30 mins',
    intensity: 'High',
    difficulty: 'Intermediate',
    calories: '300-500',
    imageUrl: 'https://images.unsplash.com/photo-1571019613723-c7e5b75bd4c6?q=80&w=1080',
    benefits: ['Core Stability', 'Back Strength', 'Endurance']
  },
  {
    id: 'aero-6',
    title: 'Power Walking',
    type: 'aerobic',
    description: 'Walking at a brisk pace to elevate heart rate without excessive strain.',
    duration: '45-60 mins',
    intensity: 'Low',
    difficulty: 'Beginner',
    calories: '200-350',
    imageUrl: 'https://images.unsplash.com/photo-1599108619341-f883e422f518?q=80&w=1080',
    benefits: ['Accessibility', 'Joint Health', 'Stress Relief']
  },
  {
    id: 'aero-7',
    title: 'Zumba / Dance',
    type: 'aerobic',
    description: 'Choreographed dance movements that make cardio fun and engaging.',
    duration: '45-60 mins',
    intensity: 'Moderate',
    difficulty: 'Beginner',
    calories: '300-500',
    imageUrl: 'https://images.unsplash.com/photo-1662549905105-ff9caf9fb4b9?q=80&w=1080',
    benefits: ['Mood Boost', 'Coordination', 'Flexibility']
  },
  {
    id: 'aero-8',
    title: 'Hiking',
    type: 'aerobic',
    description: 'Walking on uneven terrain in nature, engaging stabilizer muscles.',
    duration: '2-4 hours',
    intensity: 'Moderate',
    difficulty: 'Intermediate',
    calories: '500+',
    imageUrl: 'https://images.unsplash.com/photo-1603475429038-44361bcde123?q=80&w=1080',
    benefits: ['Mental Health', 'Leg Strength', 'Endurance']
  },

  // Anaerobic Exercises
  {
    id: 'ana-1',
    title: 'Heavy Weightlifting',
    type: 'anaerobic',
    description: 'Lifting heavy resistance for low repetitions to build max strength.',
    duration: '45-60 mins',
    intensity: 'High',
    difficulty: 'Advanced',
    calories: '200-400',
    imageUrl: 'https://images.unsplash.com/photo-1734668489555-6a9b99e45451?q=80&w=1080',
    benefits: ['Muscle Mass', 'Bone Density', 'Metabolism']
  },
  {
    id: 'ana-2',
    title: 'Sprint Intervals',
    type: 'anaerobic',
    description: 'Short bursts of maximum speed followed by rest periods.',
    duration: '15-20 mins',
    intensity: 'Very High',
    difficulty: 'Advanced',
    calories: '200-300',
    imageUrl: 'https://images.unsplash.com/photo-1758979937001-d5ccdbd8a231?q=80&w=1080',
    benefits: ['Explosive Power', 'Speed', 'Fat Burn']
  },
  {
    id: 'ana-3',
    title: 'HIIT Circuit',
    type: 'anaerobic',
    description: 'High Intensity Interval Training combining strength and cardio bursts.',
    duration: '20-30 mins',
    intensity: 'Very High',
    difficulty: 'Intermediate',
    calories: '300-500',
    imageUrl: 'https://images.unsplash.com/photo-1723117976407-43d6b5b2afa4?q=80&w=1080',
    benefits: ['Conditioning', 'Efficiency', 'Afterburn']
  },
  {
    id: 'ana-4',
    title: 'Box Jumps',
    type: 'anaerobic',
    description: 'Plyometric exercise jumping onto a raised platform.',
    duration: '10-15 mins',
    intensity: 'High',
    difficulty: 'Intermediate',
    calories: '150-250',
    imageUrl: 'https://images.unsplash.com/photo-1675627451054-99b6c760b6d2?q=80&w=1080',
    benefits: ['Explosiveness', 'Leg Power', 'Coordination']
  },
  {
    id: 'ana-5',
    title: 'Calisthenics (Push-ups)',
    type: 'anaerobic',
    description: 'Bodyweight strength training using gravity as resistance.',
    duration: '30-45 mins',
    intensity: 'Moderate',
    difficulty: 'Beginner',
    calories: '200-350',
    imageUrl: 'https://images.unsplash.com/photo-1758521959396-4dbfd4a8ab11?q=80&w=1080',
    benefits: ['Functional Strength', 'Muscle Control', 'No Equipment']
  },
  {
    id: 'ana-6',
    title: 'Kettlebell Swings',
    type: 'anaerobic',
    description: 'Ballistic exercise that works the posterior chain.',
    duration: '15-20 mins',
    intensity: 'High',
    difficulty: 'Intermediate',
    calories: '200-300',
    imageUrl: 'https://images.unsplash.com/photo-1758875570127-b6ff35e42436?q=80&w=1080',
    benefits: ['Hip Power', 'Grip Strength', 'Core']
  },
  {
    id: 'ana-7',
    title: 'Medicine Ball Slams',
    type: 'anaerobic',
    description: 'Explosively throwing a weighted ball against the ground.',
    duration: '10-15 mins',
    intensity: 'High',
    difficulty: 'Beginner',
    calories: '100-200',
    imageUrl: 'https://images.unsplash.com/photo-1612073584622-335da5fadd8a?q=80&w=1080',
    benefits: ['Stress Relief', 'Core Power', 'Full Body']
  },
  {
    id: 'ana-8',
    title: 'Isometrics (Planks)',
    type: 'anaerobic',
    description: 'Static holds that build core stability and endurance without movement.',
    duration: '5-10 mins',
    intensity: 'Moderate',
    difficulty: 'Beginner',
    calories: '50-100',
    imageUrl: 'https://images.unsplash.com/photo-1754257320382-95b43e9f797c?q=80&w=1080',
    benefits: ['Stability', 'Posture', 'Endurance']
  },
];
