export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  imageUrl: string;
}

export const teamData: TeamMember[] = [
  {
    id: 'emily-taylor',
    name: 'Emily Taylor',
    role: 'Interior Designer',
    description: 'Specializes in high-contrast color schemes, custom-built fittings, and bringing botanical/natural lighting features indoors.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'francis-jeffreys',
    name: 'Francis Jeffreys',
    role: 'Architect',
    description: 'Pioneering structural architect focusing on eco-efficient glass facades, geometric layouts, and high-durability modern complexes.',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'peter-anderson',
    name: 'Peter Anderson',
    role: 'Project Manager',
    description: 'Over 15 years overseeing premium high-rise developments from blueprint mapping up through site key handovers.',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80'
  }
];
export default teamData;
