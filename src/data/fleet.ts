import type { Lang } from './translations';

export interface Vehicle {
  id: string;
  name: Record<Lang, string>;
  image: string;
  capacity: number;
  plainRate: number;
  hillRate: number;
  bestFor: Record<Lang, string>;
  features: Record<Lang, string>[];
}

export const vehicles: Vehicle[] = [
  {
    id: 'sedan',
    name: { en: 'Sedan', hi: 'सेडान' },
    image: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=600',
    capacity: 4,
    plainRate: 12,
    hillRate: 14,
    bestFor: { en: 'Couples & small families', hi: 'कपल और छोटे परिवार' },
    features: [
      { en: 'AC', hi: 'एसी' },
      { en: 'Comfortable seats', hi: 'आरामदायक सीटें' },
      { en: 'Good luggage space', hi: 'अच्छी सामान जगह' },
    ],
  },
  {
    id: 'ertiga',
    name: { en: 'Ertiga (SUV)', hi: 'अर्टिगा (SUV)' },
    image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=600',
    capacity: 6,
    plainRate: 14,
    hillRate: 16,
    bestFor: { en: 'Families & small groups', hi: 'परिवार और छोटे ग्रुप' },
    features: [
      { en: 'AC', hi: 'एसी' },
      { en: 'Spacious', hi: 'विशाल' },
      { en: 'Extra luggage space', hi: 'अतिरिक्त सामान जगह' },
    ],
  },
  {
    id: 'innova',
    name: { en: 'Innova', hi: 'इनोवा' },
    image: 'https://images.pexels.com/photos/1638459/pexels-photo-1638459.jpeg?auto=compress&cs=tinysrgb&w=600',
    capacity: 7,
    plainRate: 20,
    hillRate: 22,
    bestFor: { en: 'Families & group travel', hi: 'परिवार और ग्रुप यात्रा' },
    features: [
      { en: 'AC', hi: 'एसी' },
      { en: 'Premium comfort', hi: 'प्रीमियम कम्फर्ट' },
      { en: 'Ample luggage space', hi: 'पर्याप्त सामान जगह' },
    ],
  },
  {
    id: 'crysta',
    name: { en: 'Innova Crysta', hi: 'इनोवा क्रिस्टा' },
    image: 'https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=600',
    capacity: 7,
    plainRate: 22,
    hillRate: 24,
    bestFor: { en: 'Premium travel & VIP guests', hi: 'प्रीमियम यात्रा और VIP मेहमान' },
    features: [
      { en: 'AC', hi: 'एसी' },
      { en: 'Luxury interiors', hi: 'लग्ज़री इंटीरियर' },
      { en: 'Captain seats', hi: 'कैप्टन सीटें' },
    ],
  },
  {
    id: 'tempo17',
    name: { en: 'Tempo Traveller (17S)', hi: 'टेम्पो ट्रैवलर (17S)' },
    image: 'https://images.pexels.com/photos/2676593/pexels-photo-2676593.jpeg?auto=compress&cs=tinysrgb&w=600',
    capacity: 17,
    plainRate: 27,
    hillRate: 30,
    bestFor: { en: 'Large groups & pilgrimages', hi: 'बड़े ग्रुप और तीर्थ यात्रा' },
    features: [
      { en: 'AC', hi: 'एसी' },
      { en: 'Pushback seats', hi: 'पुशबैक सीटें' },
      { en: 'Music system', hi: 'म्यूज़िक सिस्टम' },
    ],
  },
  {
    id: 'tempo20',
    name: { en: 'Tempo Traveller (20S)', hi: 'टेम्पो ट्रैवलर (20S)' },
    image: 'https://images.pexels.com/photos/2676593/pexels-photo-2676593.jpeg?auto=compress&cs=tinysrgb&w=600',
    capacity: 20,
    plainRate: 35,
    hillRate: 38,
    bestFor: { en: 'Large groups & events', hi: 'बड़े ग्रुप और इवेंट' },
    features: [
      { en: 'AC', hi: 'एसी' },
      { en: 'Pushback seats', hi: 'पुशबैक सीटें' },
      { en: 'Spacious aisle', hi: 'विशाल गलियारा' },
    ],
  },
];
