import PageHero from '../components/ui/PageHero';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../data/translations';

const sections = [
  {
    title: { en: 'Outstation Travel Policy', hi: 'आउटस्टेशन यात्रा नीति' },
    items: [
      { en: 'All outstation trips are booked as round trips only. One-way drops are not available.', hi: 'सभी आउटस्टेशन ट्रिप केवल राउंड ट्रिप के रूप में बुक की जाती हैं। वन-वे ड्रॉप उपलब्ध नहीं हैं।' },
      { en: 'The per-km rate applies from the point of departure to the point of return.', hi: 'प्रति-किमी दर प्रस्थान बिंदु से वापसी बिंदु तक लागू होती है।' },
      { en: 'Minimum distance charges may apply depending on the route and vehicle type.', hi: 'मार्ग और वाहन प्रकार के आधार पर न्यूनतम दूरी शुल्क लागू हो सकते हैं।' },
    ],
  },
  {
    title: { en: 'Night Charges', hi: 'नाइट चार्ज' },
    items: [
      { en: 'Night charges are applicable for travel between 9:00 PM and 6:00 AM.', hi: 'रात 9:00 बजे से सुबह 6:00 बजे के बीच यात्रा पर नाइट चार्ज लागू होते हैं।' },
      { en: 'The exact night charge amount depends on the vehicle type and duration.', hi: 'सटीक नाइट चार्ज राशि वाहन प्रकार और अवधि पर निर्भर करती है।' },
    ],
  },
  {
    title: { en: 'Driver Daily Allowance (DA)', hi: 'ड्राइवर दैनिक भत्ता (DA)' },
    items: [
      { en: 'Driver DA of Rs 300-500 per night is applicable for outstation trips.', hi: 'आउटस्टेशन यात्रा के लिए ₹300-500 प्रति रात ड्राइवर DA लागू है।' },
      { en: 'This covers the driver\'s food and accommodation expenses during the trip.', hi: 'इसमें यात्रा के दौरान ड्राइवर के भोजन और ठहरने का खर्च शामिल है।' },
    ],
  },
  {
    title: { en: 'Toll, Parking & Taxes', hi: 'टोल, पार्किंग और कर' },
    items: [
      { en: 'Toll tax, parking fees, and state taxes are charged separately based on actual usage.', hi: 'टोल टैक्स, पार्किंग शुल्क और राज्य कर वास्तविक उपयोग के आधार पर अलग से लिए जाते हैं।' },
      { en: 'These charges are not included in the per-km rate or package price.', hi: 'ये शुल्क प्रति-किमी दर या पैकेज मूल्य में शामिल नहीं हैं।' },
      { en: 'Receipts for toll and parking will be provided on request.', hi: 'टोल और पार्किंग की रसीद अनुरोध पर दी जाएगी।' },
    ],
  },
  {
    title: { en: 'Booking & Cancellation', hi: 'बुकिंग और रद्दीकरण' },
    items: [
      { en: 'Advance booking is recommended for guaranteed vehicle availability.', hi: 'गारंटीड वाहन उपलब्धता के लिए अग्रिम बुकिंग की सलाह दी जाती है।' },
      { en: 'Free cancellation is available up to 12 hours before the scheduled pickup time.', hi: 'निर्धारित पिकअप समय से 12 घंटे पहले तक मुफ्त रद्दीकरण उपलब्ध है।' },
      { en: 'Cancellations within 12 hours may attract a nominal cancellation fee.', hi: '12 घंटे के भीतर रद्दीकरण पर मामूली शुल्क लग सकता है।' },
      { en: 'No-show will be charged the full booking amount.', hi: 'नो-शो पर पूरी बुकिंग राशि ली जाएगी।' },
    ],
  },
  {
    title: { en: 'Payment', hi: 'भुगतान' },
    items: [
      { en: 'We accept cash, UPI (Google Pay, PhonePe, Paytm), and bank transfers.', hi: 'हम कैश, UPI (Google Pay, PhonePe, Paytm), और बैंक ट्रांसफर स्वीकार करते हैं।' },
      { en: 'Payment is typically made at the end of the trip unless agreed otherwise.', hi: 'भुगतान आमतौर पर यात्रा के अंत में किया जाता है जब तक अन्यथा सहमति न हो।' },
      { en: 'For outstation trips, an advance payment may be required to confirm the booking.', hi: 'आउटस्टेशन यात्रा के लिए बुकिंग की पुष्टि के लिए अग्रिम भुगतान आवश्यक हो सकता है।' },
    ],
  },
  {
    title: { en: 'Vehicle & Safety', hi: 'वाहन और सुरक्षा' },
    items: [
      { en: 'All vehicles are regularly serviced and maintained for safety and comfort.', hi: 'सभी वाहन सुरक्षा और आराम के लिए नियमित रूप से सर्विस और रखरखाव किए जाते हैं।' },
      { en: 'Specific vehicle model requests are subject to availability at the time of booking.', hi: 'विशिष्ट वाहन मॉडल अनुरोध बुकिंग के समय उपलब्धता के अधीन हैं।' },
      { en: 'Smoking, alcohol, and illegal substances are strictly prohibited in all vehicles.', hi: 'सभी वाहनों में धूम्रपान, शराब और अवैध पदार्थ सख्ती से प्रतिबंधित हैं।' },
      { en: 'Passengers are responsible for their personal belongings during the journey.', hi: 'यात्री यात्रा के दौरान अपने व्यक्तिगत सामान के लिए स्वयं जिम्मेदार हैं।' },
    ],
  },
  {
    title: { en: 'Liability', hi: 'देयता' },
    items: [
      { en: 'Mannu Tour and Travels is not responsible for delays caused by traffic, weather, or road conditions.', hi: 'ट्रैफिक, मौसम या सड़क की स्थिति के कारण होने वाली देरी के लिए मन्नू टूर एंड ट्रैवल्स जिम्मेदार नहीं है।' },
      { en: 'We are not liable for loss or damage to personal items left in vehicles.', hi: 'वाहनों में छोड़ी गई व्यक्तिगत वस्तुओं के नुकसान के लिए हम उत्तरदायी नहीं हैं।' },
      { en: 'Route changes requested by passengers may result in additional charges.', hi: 'यात्रियों द्वारा अनुरोधित मार्ग परिवर्तन पर अतिरिक्त शुल्क लग सकता है।' },
    ],
  },
];

export default function TermsPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        title={t(translations.terms.title)}
        subtitle={t(translations.terms.subtitle)}
        image="https://images.pexels.com/photos/1638459/pexels-photo-1638459.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750"
      />

      <section className="py-16 px-4">
        <div className="mx-auto max-w-3xl space-y-8">
          {sections.map((sec, idx) => (
            <div key={idx} className="rounded-2xl border border-teal-700/30 bg-teal-800/50 p-6">
              <h2 className="text-lg font-bold text-white mb-4">{t(sec.title)}</h2>
              <ul className="space-y-3">
                {sec.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-400">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    {t(item)}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="text-center text-sm text-gray-500 pt-4">
            <p>
              {t({
                en: 'Last updated: March 2025. For questions about these terms, please contact us.',
                hi: 'अंतिम अपडेट: मार्च 2025। इन शर्तों के बारे में प्रश्नों के लिए कृपया हमसे संपर्क करें।',
              })}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
