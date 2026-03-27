import type { Lang } from './translations';

export interface FaqItem {
  id: number;
  category: Record<Lang, string>;
  question: Record<Lang, string>;
  answer: Record<Lang, string>;
}

export const faqItems: FaqItem[] = [
  {
    id: 1,
    category: { en: 'Booking', hi: 'बुकिंग' },
    question: { en: 'How do I book a ride?', hi: 'मैं राइड कैसे बुक करूं?' },
    answer: {
      en: 'You can book a ride by contacting us on WhatsApp at 8384880133, calling us directly, or filling out the booking form on our website. We respond within minutes!',
      hi: 'आप WhatsApp पर 8384880133 पर संपर्क करके, सीधे कॉल करके, या हमारी वेबसाइट पर बुकिंग फॉर्म भरकर राइड बुक कर सकते हैं। हम मिनटों में जवाब देते हैं!',
    },
  },
  {
    id: 2,
    category: { en: 'Booking', hi: 'बुकिंग' },
    question: { en: 'How far in advance should I book?', hi: 'मुझे कितने पहले बुक करना चाहिए?' },
    answer: {
      en: 'We recommend booking at least 24 hours in advance for guaranteed availability. However, we also accept same-day bookings based on vehicle availability.',
      hi: 'गारंटीड उपलब्धता के लिए हम कम से कम 24 घंटे पहले बुक करने की सलाह देते हैं। हालांकि, वाहन की उपलब्धता के आधार पर हम उसी दिन की बुकिंग भी स्वीकार करते हैं।',
    },
  },
  {
    id: 3,
    category: { en: 'Pricing', hi: 'किराया' },
    question: { en: 'What is included in the fare?', hi: 'किराये में क्या शामिल है?' },
    answer: {
      en: 'Our fare includes the vehicle rental and driver charges. Toll tax, parking fees, state taxes, and driver DA are charged separately based on actual usage.',
      hi: 'हमारे किराये में वाहन किराया और ड्राइवर शुल्क शामिल हैं। टोल टैक्स, पार्किंग शुल्क, राज्य कर और ड्राइवर DA वास्तविक उपयोग के आधार पर अलग से लिए जाते हैं।',
    },
  },
  {
    id: 4,
    category: { en: 'Pricing', hi: 'किराया' },
    question: { en: 'Are there any hidden charges?', hi: 'क्या कोई छुपे शुल्क हैं?' },
    answer: {
      en: 'Absolutely not! We believe in transparent pricing. All additional charges like toll, parking, and state tax are clearly communicated before your trip begins.',
      hi: 'बिल्कुल नहीं! हम पारदर्शी मूल्य निर्धारण में विश्वास करते हैं। टोल, पार्किंग और राज्य कर जैसे सभी अतिरिक्त शुल्क यात्रा शुरू होने से पहले स्पष्ट रूप से बताए जाते हैं।',
    },
  },
  {
    id: 5,
    category: { en: 'Pricing', hi: 'किराया' },
    question: { en: 'What are night charges?', hi: 'नाइट चार्ज क्या हैं?' },
    answer: {
      en: 'Night charges are applicable for travel between 9:00 PM and 6:00 AM. The exact amount varies by vehicle type and is communicated at the time of booking.',
      hi: 'नाइट चार्ज रात 9:00 बजे से सुबह 6:00 बजे के बीच यात्रा पर लागू होते हैं। सटीक राशि वाहन प्रकार के अनुसार बदलती है और बुकिंग के समय बताई जाती है।',
    },
  },
  {
    id: 6,
    category: { en: 'Vehicle', hi: 'वाहन' },
    question: { en: 'Are the vehicles air-conditioned?', hi: 'क्या वाहन एयर कंडीशन हैं?' },
    answer: {
      en: 'Yes, all our vehicles are fully air-conditioned and regularly serviced to ensure maximum comfort during your journey.',
      hi: 'हां, हमारे सभी वाहन पूरी तरह से एयर कंडीशन हैं और आपकी यात्रा के दौरान अधिकतम आराम सुनिश्चित करने के लिए नियमित रूप से सर्विस किए जाते हैं।',
    },
  },
  {
    id: 7,
    category: { en: 'Vehicle', hi: 'वाहन' },
    question: { en: 'Can I choose a specific vehicle model?', hi: 'क्या मैं कोई विशिष्ट वाहन मॉडल चुन सकता हूं?' },
    answer: {
      en: 'Yes, you can choose from our fleet of Sedans, Ertiga (SUV), Innova, Innova Crysta, and Tempo Travellers (17 and 20 seater). Subject to availability.',
      hi: 'हां, आप हमारे सेडान, अर्टिगा (SUV), इनोवा, इनोवा क्रिस्टा और टेम्पो ट्रैवलर (17 और 20 सीटर) में से चुन सकते हैं। उपलब्धता अनुसार।',
    },
  },
  {
    id: 8,
    category: { en: 'Outstation', hi: 'आउटस्टेशन' },
    question: { en: 'Do you provide one-way outstation trips?', hi: 'क्या आप वन-वे आउटस्टेशन ट्रिप प्रदान करते हैं?' },
    answer: {
      en: 'Currently, we only offer round-trip outstation services. One-way drops are not available at this time.',
      hi: 'वर्तमान में, हम केवल राउंड-ट्रिप आउटस्टेशन सेवाएं प्रदान करते हैं। वन-वे ड्रॉप इस समय उपलब्ध नहीं हैं।',
    },
  },
  {
    id: 9,
    category: { en: 'Outstation', hi: 'आउटस्टेशन' },
    question: { en: 'What is the driver daily allowance (DA)?', hi: 'ड्राइवर दैनिक भत्ता (DA) क्या है?' },
    answer: {
      en: 'The driver DA is Rs 300-500 per night, depending on the vehicle type and destination. This covers the driver\'s food and accommodation expenses.',
      hi: 'ड्राइवर DA ₹300-500 प्रति रात है, जो वाहन प्रकार और गंतव्य पर निर्भर करता है। इसमें ड्राइवर के भोजन और ठहरने का खर्च शामिल है।',
    },
  },
  {
    id: 10,
    category: { en: 'Cancellation', hi: 'रद्दीकरण' },
    question: { en: 'What is the cancellation policy?', hi: 'रद्दीकरण नीति क्या है?' },
    answer: {
      en: 'Free cancellation is available up to 12 hours before the scheduled pickup time. Cancellations within 12 hours may attract a nominal cancellation fee. Please contact us for specific details.',
      hi: 'निर्धारित पिकअप समय से 12 घंटे पहले तक मुफ्त रद्दीकरण उपलब्ध है। 12 घंटे के भीतर रद्दीकरण पर मामूली शुल्क लग सकता है। विशिष्ट विवरण के लिए कृपया हमसे संपर्क करें।',
    },
  },
  {
    id: 11,
    category: { en: 'Sightseeing', hi: 'दर्शन' },
    question: { en: 'Do drivers know the local sightseeing spots?', hi: 'क्या ड्राइवर स्थानीय दर्शनीय स्थलों को जानते हैं?' },
    answer: {
      en: 'Yes, our drivers are locals who are well-versed with all the temples, ghats, and tourist spots in Mathura, Vrindavan, Gokul, Barsana, and surrounding areas.',
      hi: 'हां, हमारे ड्राइवर स्थानीय हैं जो मथुरा, वृंदावन, गोकुल, बरसाना और आसपास के सभी मंदिरों, घाटों और पर्यटक स्थलों से अच्छी तरह परिचित हैं।',
    },
  },
  {
    id: 12,
    category: { en: 'Booking', hi: 'बुकिंग' },
    question: { en: 'What payment methods do you accept?', hi: 'आप कौन से भुगतान के तरीके स्वीकार करते हैं?' },
    answer: {
      en: 'We accept cash, UPI (Google Pay, PhonePe, Paytm), and bank transfers. Payment is typically made at the end of the trip or as agreed during booking.',
      hi: 'हम कैश, UPI (Google Pay, PhonePe, Paytm), और बैंक ट्रांसफर स्वीकार करते हैं। भुगतान आमतौर पर यात्रा के अंत में या बुकिंग के दौरान सहमति अनुसार किया जाता है।',
    },
  },
];
