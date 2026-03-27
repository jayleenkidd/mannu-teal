import type { Lang } from './translations';

export interface Testimonial {
  id: number;
  name: string;
  location: Record<Lang, string>;
  text: Record<Lang, string>;
  rating: number;
  service: Record<Lang, string>;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Rajesh Sharma',
    location: { en: 'Delhi', hi: 'दिल्ली' },
    text: {
      en: 'Excellent service! Booked an Innova for our family trip from Mathura to Haridwar. Driver was very professional and punctual. The vehicle was clean and comfortable. Highly recommended!',
      hi: 'बेहतरीन सेवा! मथुरा से हरिद्वार तक परिवारिक यात्रा के लिए इनोवा बुक की। ड्राइवर बहुत पेशेवर और समय पर था। वाहन साफ और आरामदायक था। बहुत अनुशंसित!',
    },
    rating: 5,
    service: { en: 'Outstation Trip', hi: 'आउटस्टेशन ट्रिप' },
  },
  {
    id: 2,
    name: 'Priya Gupta',
    location: { en: 'Agra', hi: 'आगरा' },
    text: {
      en: 'Used their Delhi airport pickup service. Despite our flight being delayed by 2 hours, the driver waited patiently. Very reliable service at reasonable rates.',
      hi: 'दिल्ली एयरपोर्ट पिकअप सेवा का उपयोग किया। हमारी फ्लाइट 2 घंटे लेट होने के बावजूद ड्राइवर ने धैर्यपूर्वक इंतजार किया। बहुत भरोसेमंद सेवा, उचित दरों पर।',
    },
    rating: 5,
    service: { en: 'Airport Transfer', hi: 'एयरपोर्ट ट्रांसफर' },
  },
  {
    id: 3,
    name: 'Amit Agarwal',
    location: { en: 'Mathura', hi: 'मथुरा' },
    text: {
      en: 'Booked their wedding car service for my sister\'s wedding. The decorated car was beautiful and the coordination was perfect. Vikash ji personally ensured everything went smoothly.',
      hi: 'मेरी बहन की शादी के लिए उनकी वेडिंग कार सेवा बुक की। सजी हुई कार सुंदर थी और तालमेल परफेक्ट था। विकास जी ने खुद सुनिश्चित किया कि सब सुचारू रूप से चले।',
    },
    rating: 5,
    service: { en: 'Wedding Transport', hi: 'वेडिंग ट्रांसपोर्ट' },
  },
  {
    id: 4,
    name: 'Sunita Devi',
    location: { en: 'Vrindavan', hi: 'वृंदावन' },
    text: {
      en: 'We took the Mathura-Gokul sightseeing package. The driver knew all the important temples and ghats. Very knowledgeable and helpful. Fair pricing with no hidden charges.',
      hi: 'हमने मथुरा-गोकुल दर्शन पैकेज लिया। ड्राइवर सभी महत्वपूर्ण मंदिरों और घाटों को जानता था। बहुत जानकार और मददगार। कोई छुपे शुल्क नहीं।',
    },
    rating: 5,
    service: { en: 'Local Sightseeing', hi: 'लोकल दर्शन' },
  },
  {
    id: 5,
    name: 'Mohd. Farhan',
    location: { en: 'Lucknow', hi: 'लखनऊ' },
    text: {
      en: 'Hired a Tempo Traveller for our group pilgrimage to Ayodhya. Spacious vehicle, experienced driver, and very reasonable rates. Will definitely book again for our next trip.',
      hi: 'अयोध्या तीर्थ यात्रा के लिए टेम्पो ट्रैवलर किराए पर ली। विशाल वाहन, अनुभवी ड्राइवर, और बहुत उचित दरें। अगली यात्रा के लिए ज़रूर बुक करेंगे।',
    },
    rating: 5,
    service: { en: 'Outstation Trip', hi: 'आउटस्टेशन ट्रिप' },
  },
  {
    id: 6,
    name: 'Kavita Singh',
    location: { en: 'Jaipur', hi: 'जयपुर' },
    text: {
      en: 'Booked a sedan for Mathura station pickup. The driver was already waiting when we arrived. Quick, comfortable ride to our hotel. Simple booking process via WhatsApp.',
      hi: 'मथुरा स्टेशन पिकअप के लिए सेडान बुक की। जब हम पहुंचे तो ड्राइवर पहले से इंतजार कर रहा था। होटल तक तेज़, आरामदायक राइड। WhatsApp से आसान बुकिंग।',
    },
    rating: 5,
    service: { en: 'Station Transfer', hi: 'स्टेशन ट्रांसफर' },
  },
];
