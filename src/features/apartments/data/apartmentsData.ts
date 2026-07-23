export interface Apartment {
  id: string;
  title: string;
  size: string;
  price: string;
  bedsBaths: string;
  floor: string;
  area: string;
  status: 'Available' | 'Reserved' | 'Sold Out';
  imageUrl: string;
}

export const apartmentsData: Apartment[] = [
  {
    id: 'studio-apt',
    title: 'Studio Apartment',
    size: '550 Sq Ft',
    price: '$1,500',
    bedsBaths: '1/1',
    floor: '12th',
    area: '550 Sq Ft',
    status: 'Available',
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'premium-office',
    title: 'Premium Office Suite',
    size: '1,200 Sq Ft',
    price: '$3,200',
    bedsBaths: '2/1.5',
    floor: '24th',
    area: '1,200 Sq Ft',
    status: 'Available',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'modern-office',
    title: 'Modern Office',
    size: '950 Sq Ft',
    price: '$2,400',
    bedsBaths: '1/1',
    floor: '18th',
    area: '950 Sq Ft',
    status: 'Reserved',
    imageUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'modern-villa',
    title: 'Modern Villa',
    size: '2,800 Sq Ft',
    price: '$6,500',
    bedsBaths: '4/4.5',
    floor: 'Ground',
    area: '2,800 Sq Ft',
    status: 'Available',
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'duplex-apt',
    title: 'Duplex Apartment',
    size: '1,600 Sq Ft',
    price: '$4,100',
    bedsBaths: '3/3',
    floor: '32nd',
    area: '1,600 Sq Ft',
    status: 'Available',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'corner-apt',
    title: 'Corner Apartment',
    size: '850 Sq Ft',
    price: '$2,100',
    bedsBaths: '2/2',
    floor: '16th',
    area: '850 Sq Ft',
    status: 'Sold Out',
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80'
  }
];
export default apartmentsData;
