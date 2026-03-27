import type { Lang } from './translations';

export interface LocalPackage {
  id: string;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  image: string;
  prices: { vehicle: string; vehicleHi: string; price: number; note: Record<Lang, string> }[];
}

export const localPackages: LocalPackage[] = [
  {
    id: 'mathura-station',
    title: { en: 'Mathura Station', hi: 'मथुरा स्टेशन' },
    subtitle: { en: 'Pick-up & Drop', hi: 'पिकअप और ड्रॉप' },
    image: 'https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg?auto=compress&cs=tinysrgb&w=600',
    prices: [
      { vehicle: 'Innova', vehicleHi: 'इनोवा', price: 1500, note: { en: 'Parking Extra', hi: 'पार्किंग अलग' } },
      { vehicle: 'Ertiga', vehicleHi: 'अर्टिगा', price: 1200, note: { en: 'Parking Extra', hi: 'पार्किंग अलग' } },
      { vehicle: 'Sedan', vehicleHi: 'सेडान', price: 800, note: { en: 'Parking Extra', hi: 'पार्किंग अलग' } },
    ],
  },
  {
    id: 'mathura-sightseeing',
    title: { en: 'Mathura Sightseeing', hi: 'मथुरा दर्शन' },
    subtitle: { en: 'Mathura & Gokul', hi: 'मथुरा और गोकुल' },
    image: 'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=600',
    prices: [
      { vehicle: 'Innova', vehicleHi: 'इनोवा', price: 3500, note: { en: 'Parking Extra', hi: 'पार्किंग अलग' } },
      { vehicle: 'Ertiga', vehicleHi: 'अर्टिगा', price: 3000, note: { en: 'Parking Extra', hi: 'पार्किंग अलग' } },
      { vehicle: 'Sedan', vehicleHi: 'सेडान', price: 2500, note: { en: 'Parking Extra', hi: 'पार्किंग अलग' } },
    ],
  },
  {
    id: 'barsana',
    title: { en: 'Barsana Sightseeing', hi: 'बरसाना दर्शन' },
    subtitle: { en: 'Nandgaon, Barsana, Goverdhan', hi: 'नंदगांव, बरसाना, गोवर्धन' },
    image: 'https://images.pexels.com/photos/2614818/pexels-photo-2614818.jpeg?auto=compress&cs=tinysrgb&w=600',
    prices: [
      { vehicle: 'Innova', vehicleHi: 'इनोवा', price: 3500, note: { en: 'Toll & Parking Extra', hi: 'टोल और पार्किंग अलग' } },
      { vehicle: 'Ertiga', vehicleHi: 'अर्टिगा', price: 3000, note: { en: 'Toll & Parking Extra', hi: 'टोल और पार्किंग अलग' } },
      { vehicle: 'Sedan', vehicleHi: 'सेडान', price: 2500, note: { en: 'Toll & Parking Extra', hi: 'टोल और पार्किंग अलग' } },
    ],
  },
  {
    id: 'agra',
    title: { en: 'Agra & Fatehpur Sikri', hi: 'आगरा और फतेहपुर सीकरी' },
    subtitle: { en: 'Taj Mahal, Lal Qila', hi: 'ताज महल, लाल किला' },
    image: 'https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=600',
    prices: [
      { vehicle: 'Innova', vehicleHi: 'इनोवा', price: 4500, note: { en: 'Toll & Parking Extra', hi: 'टोल और पार्किंग अलग' } },
      { vehicle: 'Ertiga', vehicleHi: 'अर्टिगा', price: 4000, note: { en: 'Toll & Parking Extra', hi: 'टोल और पार्किंग अलग' } },
      { vehicle: 'Sedan', vehicleHi: 'सेडान', price: 3000, note: { en: 'Toll & Parking Extra', hi: 'टोल और पार्किंग अलग' } },
    ],
  },
  {
    id: 'delhi-airport',
    title: { en: 'Delhi Airport / Station', hi: 'दिल्ली एयरपोर्ट / स्टेशन' },
    subtitle: { en: 'Drop & Pick-up', hi: 'ड्रॉप और पिकअप' },
    image: 'https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg?auto=compress&cs=tinysrgb&w=600',
    prices: [
      { vehicle: 'Innova', vehicleHi: 'इनोवा', price: 6000, note: { en: 'Toll & Parking Extra', hi: 'टोल और पार्किंग अलग' } },
      { vehicle: 'Ertiga', vehicleHi: 'अर्टिगा', price: 4500, note: { en: 'Toll & Parking Extra', hi: 'टोल और पार्किंग अलग' } },
      { vehicle: 'Sedan', vehicleHi: 'सेडान', price: 3500, note: { en: 'Toll & Parking Extra', hi: 'टोल और पार्किंग अलग' } },
    ],
  },
];
