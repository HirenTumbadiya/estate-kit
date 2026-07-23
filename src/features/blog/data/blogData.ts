export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  imageUrl: string;
}

export const blogData: BlogPost[] = [
  {
    id: 'wood-interior',
    title: 'The Art of Wooding Interior Classic Design',
    category: 'Interior Design',
    date: 'February 12, 2026',
    summary: 'Explore how warm tones and natural wooden structures can transform minimal living spaces into cosy, premium sanctuaries.',
    imageUrl: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'minimalist-living',
    title: 'Minimalist Living Room Design Trend',
    category: 'Home Architecture',
    date: 'January 28, 2026',
    summary: 'Less is more. Discover the secrets to selecting focal statement furniture while maximizing layout space and natural light.',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'modern-exterior',
    title: 'Neighborhood Modern Exterior From Aura',
    category: 'Exterior Styles',
    date: 'January 5, 2026',
    summary: 'A look behind the sleek geometric outer grids, energy-efficient facades, and glass layouts defining our latest block designs.',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80'
  }
];
export default blogData;
