export type Lang = 'en' | 'hi';

export const translations = {
  nav: {
    home: { en: 'Home', hi: 'होम' },
    services: { en: 'Services', hi: 'सेवाएं' },
    fleet: { en: 'Fleet', hi: 'वाहन' },
    pricing: { en: 'Pricing', hi: 'किराया' },
    destinations: { en: 'Destinations', hi: 'गंतव्य' },
    about: { en: 'About', hi: 'हमारे बारे में' },
    guide: { en: 'Travel Guide', hi: 'यात्रा गाइड' },
    contact: { en: 'Contact', hi: 'संपर्क' },
    faq: { en: 'FAQ', hi: 'सवाल-जवाब' },
    terms: { en: 'Terms', hi: 'नियम व शर्तें' },
    callNow: { en: 'Call Now', hi: 'अभी कॉल करें' },
    bookNow: { en: 'Book Now', hi: 'अभी बुक करें' },
  },
  hero: {
    badge: { en: '24/7 Available', hi: '24/7 उपलब्ध' },
    title1: { en: 'Your Trusted', hi: 'मथुरा में आपका' },
    title2: { en: 'Travel Partner', hi: 'विश्वसनीय यात्रा साथी' },
    title3: { en: 'in Mathura', hi: '' },
    subtitle: {
      en: 'Reliable taxi service for airport transfers, local sightseeing, outstation trips, and wedding events across North India.',
      hi: 'एयरपोर्ट ट्रांसफर, लोकल दर्शन, आउटस्टेशन यात्रा और शादी-इवेंट के लिए भरोसेमंद टैक्सी सेवा।',
    },
    bookRide: { en: 'Book a Ride', hi: 'राइड बुक करें' },
    viewPricing: { en: 'View Pricing', hi: 'किराया देखें' },
    since: { en: 'Since 2019', hi: '2019 से सेवा में' },
    happyCustomers: { en: '5000+ Happy Customers', hi: '5000+ खुश ग्राहक' },
    safeRides: { en: 'Safe & Comfortable', hi: 'सुरक्षित और आरामदायक' },
  },
  quickBooking: {
    title: { en: 'Quick Booking', hi: 'तुरंत बुकिंग' },
    serviceType: { en: 'Service Type', hi: 'सेवा का प्रकार' },
    selectService: { en: 'Select Service', hi: 'सेवा चुनें' },
    vehicle: { en: 'Vehicle', hi: 'वाहन' },
    selectVehicle: { en: 'Select Vehicle', hi: 'वाहन चुनें' },
    travelDate: { en: 'Travel Date', hi: 'यात्रा तिथि' },
    pickup: { en: 'Pickup Location', hi: 'पिकअप स्थान' },
    drop: { en: 'Drop Location', hi: 'ड्रॉप स्थान' },
    enquireWhatsapp: { en: 'Enquire on WhatsApp', hi: 'WhatsApp पर पूछें' },
  },
  services: {
    title: { en: 'Our Services', hi: 'हमारी सेवाएं' },
    subtitle: {
      en: 'Comprehensive travel solutions for every need',
      hi: 'हर ज़रूरत के लिए पूर्ण यात्रा समाधान',
    },
    airport: {
      title: { en: 'Airport Pickup & Drop', hi: 'एयरपोर्ट पिकअप और ड्रॉप' },
      desc: {
        en: 'Reliable airport transfer service to and from Delhi IGI Airport and other major airports. Timely pickups, flight tracking, and comfortable rides.',
        hi: 'दिल्ली IGI एयरपोर्ट और अन्य प्रमुख एयरपोर्ट के लिए भरोसेमंद ट्रांसफर सेवा। समय पर पिकअप, फ्लाइट ट्रैकिंग, और आरामदायक सवारी।',
      },
      short: {
        en: 'Timely airport transfers with flight tracking',
        hi: 'समय पर एयरपोर्ट ट्रांसफर और फ्लाइट ट्रैकिंग',
      },
    },
    railway: {
      title: { en: 'Railway Station Transfers', hi: 'रेलवे स्टेशन ट्रांसफर' },
      desc: {
        en: 'Quick and comfortable pickup and drop service to Mathura Junction and nearby railway stations. We track your train for on-time service.',
        hi: 'मथुरा जंक्शन और आसपास के रेलवे स्टेशनों के लिए पिकअप और ड्रॉप सेवा। समय पर सेवा के लिए ट्रेन ट्रैकिंग।',
      },
      short: {
        en: 'Station pickup & drop with train tracking',
        hi: 'स्टेशन पिकअप और ड्रॉप, ट्रेन ट्रैकिंग',
      },
    },
    sightseeing: {
      title: { en: 'Local Sightseeing', hi: 'स्थानीय दर्शन' },
      desc: {
        en: 'Explore the holy cities of Mathura, Vrindavan, Gokul, Barsana, Nandgaon, and Govardhan with our knowledgeable drivers. Full-day and half-day packages available.',
        hi: 'मथुरा, वृंदावन, गोकुल, बरसाना, नंदगांव और गोवर्धन जैसे पवित्र शहरों का भ्रमण करें। पूर्ण और आधे दिन के पैकेज उपलब्ध।',
      },
      short: {
        en: 'Explore Mathura, Vrindavan, Gokul & more',
        hi: 'मथुरा, वृंदावन, गोकुल आदि का भ्रमण करें',
      },
    },
    outstation: {
      title: { en: 'Outstation Round Trips', hi: 'आउटस्टेशन राउंड ट्रिप' },
      desc: {
        en: 'Travel across North India with our outstation round-trip service. Destinations include Delhi, Jaipur, Haridwar, Shimla, Manali, Agra, and many more.',
        hi: 'हमारी आउटस्टेशन राउंड ट्रिप सेवा से पूरे उत्तर भारत की यात्रा करें। दिल्ली, जयपुर, हरिद्वार, शिमला, मनाली, आगरा और बहुत कुछ।',
      },
      short: {
        en: 'Round trips across North India',
        hi: 'उत्तर भारत में राउंड ट्रिप',
      },
    },
    wedding: {
      title: { en: 'Wedding & Event Transport', hi: 'शादी और इवेंट ट्रांसपोर्ट' },
      desc: {
        en: 'Make your special day memorable with our wedding transport services. Decorated cars for baraat, fleet for guests, and reliable coordination throughout the event.',
        hi: 'हमारी शादी ट्रांसपोर्ट सेवाओं से अपने खास दिन को यादगार बनाएं। बारात के लिए सजी हुई कारें, मेहमानों के लिए वाहन।',
      },
      short: {
        en: 'Decorated cars & fleet for weddings',
        hi: 'शादी के लिए सजी कारें और वाहन',
      },
    },
    enquire: { en: 'Enquire Now', hi: 'अभी पूछें' },
    learnMore: { en: 'Learn More', hi: 'और जानें' },
    viewAll: { en: 'View All Services', hi: 'सभी सेवाएं देखें' },
  },
  localPackages: {
    title: { en: 'Popular Local Packages', hi: 'लोकप्रिय लोकल पैकेज' },
    subtitle: {
      en: 'Fixed-rate packages for popular local routes',
      hi: 'लोकप्रिय लोकल रूट के लिए फिक्स्ड रेट पैकेज',
    },
    parkingExtra: { en: 'Parking Extra', hi: 'पार्किंग अलग' },
    tollParking: { en: 'Toll & Parking Extra', hi: 'टोल और पार्किंग अलग' },
    book: { en: 'Book Now', hi: 'अभी बुक करें' },
    mathuraStation: {
      title: { en: 'Mathura Station', hi: 'मथुरा स्टेशन' },
      subtitle: { en: 'Pick-up & Drop', hi: 'पिकअप और ड्रॉप' },
    },
    mathuraSightseeing: {
      title: { en: 'Mathura Sightseeing', hi: 'मथुरा दर्शन' },
      subtitle: { en: 'Mathura & Gokul', hi: 'मथुरा और गोकुल' },
    },
    barsana: {
      title: { en: 'Barsana Sightseeing', hi: 'बरसाना दर्शन' },
      subtitle: { en: 'Nandgaon, Barsana, Goverdhan', hi: 'नंदगांव, बरसाना, गोवर्धन' },
    },
    agra: {
      title: { en: 'Agra & Fatehpur Sikri', hi: 'आगरा और फतेहपुर सीकरी' },
      subtitle: { en: 'Taj Mahal, Lal Qila', hi: 'ताज महल, लाल किला' },
    },
    delhiAirport: {
      title: { en: 'Delhi Airport / Station', hi: 'दिल्ली एयरपोर्ट / स्टेशन' },
      subtitle: { en: 'Drop & Pick-up', hi: 'ड्रॉप और पिकअप' },
    },
  },
  fleet: {
    title: { en: 'Our Fleet', hi: 'हमारे वाहन' },
    subtitle: {
      en: 'Well-maintained vehicles for every travel need',
      hi: 'हर यात्रा ज़रूरत के लिए सुव्यवस्थित वाहन',
    },
    capacity: { en: 'Capacity', hi: 'क्षमता' },
    passengers: { en: 'passengers', hi: 'यात्री' },
    startingFrom: { en: 'Starting from', hi: 'शुरू' },
    perKm: { en: '/km', hi: '/किमी' },
    bestFor: { en: 'Best for', hi: 'उपयुक्त' },
    bookVehicle: { en: 'Book This Vehicle', hi: 'यह वाहन बुक करें' },
    viewAll: { en: 'View All Vehicles', hi: 'सभी वाहन देखें' },
    compare: { en: 'Compare Vehicles', hi: 'वाहनों की तुलना' },
    features: { en: 'Fleet Features', hi: 'वाहन विशेषताएं' },
    ac: { en: 'Air Conditioned', hi: 'एयर कंडीशन' },
    clean: { en: 'Clean & Sanitized', hi: 'साफ और सैनिटाइज़्ड' },
    gps: { en: 'GPS Tracked', hi: 'GPS ट्रैक्ड' },
    professional: { en: 'Professional Drivers', hi: 'पेशेवर ड्राइवर' },
    comfortable: { en: 'Comfortable Seats', hi: 'आरामदायक सीटें' },
    luggage: { en: 'Luggage Space', hi: 'सामान की जगह' },
  },
  pricing: {
    title: { en: 'Transparent Pricing', hi: 'पारदर्शी किराया' },
    subtitle: {
      en: 'No hidden charges, no surprises',
      hi: 'कोई छुपे शुल्क नहीं, कोई आश्चर्य नहीं',
    },
    outstationRates: { en: 'Outstation Rates', hi: 'आउटस्टेशन दर' },
    localRentals: { en: 'Local Rentals', hi: 'लोकल किराया' },
    vehicleType: { en: 'Vehicle Type', hi: 'वाहन प्रकार' },
    plainRate: { en: 'Plain Area', hi: 'मैदानी क्षेत्र' },
    hillRate: { en: 'Hills Area', hi: 'पहाड़ी क्षेत्र' },
    additionalCharges: { en: 'Additional Charges', hi: 'अतिरिक्त शुल्क' },
    tollParking: {
      en: 'Toll, Parking, and State Tax are extra',
      hi: 'टोल, पार्किंग और राज्य कर अलग हैं',
    },
    nightCharge: {
      en: 'Night charge applicable after 9 PM',
      hi: '9 PM के बाद नाइट चार्ज लागू',
    },
    driverDA: {
      en: 'Driver DA: Rs 300 - Rs 500',
      hi: 'ड्राइवर DA: ₹300 - ₹500',
    },
    fareEstimator: { en: 'Fare Estimator', hi: 'किराया कैलकुलेटर' },
    estimatedFare: { en: 'Estimated Fare', hi: 'अनुमानित किराया' },
    enterKm: { en: 'Enter distance (km)', hi: 'दूरी दर्ज करें (किमी)' },
    calculate: { en: 'Calculate', hi: 'गणना करें' },
    getQuote: { en: 'Get Exact Quote', hi: 'सही कीमत जानें' },
    viewPricing: { en: 'View Full Pricing', hi: 'पूरा किराया देखें' },
  },
  destinations: {
    title: { en: 'Outstation Destinations', hi: 'आउटस्टेशन गंतव्य' },
    subtitle: {
      en: 'Explore North India with us',
      hi: 'हमारे साथ उत्तर भारत का भ्रमण करें',
    },
    bookTrip: { en: 'Book Trip', hi: 'ट्रिप बुक करें' },
    enquire: { en: 'Enquire', hi: 'पूछताछ करें' },
    allRegions: { en: 'All Regions', hi: 'सभी क्षेत्र' },
    pilgrimage: { en: 'Pilgrimage Routes', hi: 'तीर्थ मार्ग' },
    viewAll: { en: 'View All Destinations', hi: 'सभी गंतव्य देखें' },
  },
  whyUs: {
    title: { en: 'Why Choose Us', hi: 'हमें क्यों चुनें' },
    subtitle: {
      en: 'Trusted by thousands of travelers since 2019',
      hi: '2019 से हज़ारों यात्रियों का भरोसा',
    },
    available24: {
      title: { en: '24/7 Available', hi: '24/7 उपलब्ध' },
      desc: { en: 'Round the clock service, any day, any time', hi: 'चौबीसों घंटे सेवा, कोई भी दिन, कोई भी समय' },
    },
    experienced: {
      title: { en: 'Experienced Drivers', hi: 'अनुभवी ड्राइवर' },
      desc: { en: 'Professional, courteous and well-trained drivers', hi: 'पेशेवर, विनम्र और प्रशिक्षित ड्राइवर' },
    },
    transparent: {
      title: { en: 'Transparent Pricing', hi: 'पारदर्शी किराया' },
      desc: { en: 'No hidden charges, clear pricing before booking', hi: 'कोई छुपे शुल्क नहीं, बुकिंग से पहले स्पष्ट किराया' },
    },
    clean: {
      title: { en: 'Clean Vehicles', hi: 'साफ वाहन' },
      desc: { en: 'Regularly sanitized and well-maintained fleet', hi: 'नियमित रूप से सैनिटाइज़ और सुव्यवस्थित वाहन' },
    },
    onTime: {
      title: { en: 'On-Time Service', hi: 'समय पर सेवा' },
      desc: { en: 'Punctual pickups and reliable scheduling', hi: 'समय पर पिकअप और भरोसेमंद शेड्यूलिंग' },
    },
    multipleVehicles: {
      title: { en: 'Multiple Vehicle Options', hi: 'कई वाहन विकल्प' },
      desc: { en: 'Sedan to Tempo Traveller, vehicle for every need', hi: 'सेडान से टेम्पो ट्रैवलर तक, हर ज़रूरत के लिए वाहन' },
    },
  },
  testimonials: {
    title: { en: 'What Our Customers Say', hi: 'हमारे ग्राहक क्या कहते हैं' },
    subtitle: {
      en: 'Real experiences from real travelers',
      hi: 'असली यात्रियों के असली अनुभव',
    },
  },
  howItWorks: {
    title: { en: 'How It Works', hi: 'कैसे काम करता है' },
    subtitle: {
      en: 'Book your ride in 3 simple steps',
      hi: '3 आसान चरणों में राइड बुक करें',
    },
    step1: {
      title: { en: 'Choose Service', hi: 'सेवा चुनें' },
      desc: { en: 'Select your service type, vehicle, and route', hi: 'अपना सेवा प्रकार, वाहन और मार्ग चुनें' },
    },
    step2: {
      title: { en: 'Book via WhatsApp', hi: 'WhatsApp से बुक करें' },
      desc: { en: 'Send us your details on WhatsApp or call directly', hi: 'WhatsApp पर अपनी जानकारी भेजें या सीधे कॉल करें' },
    },
    step3: {
      title: { en: 'Enjoy Your Ride', hi: 'यात्रा का आनंद लें' },
      desc: { en: 'Sit back, relax and enjoy a comfortable journey', hi: 'आराम से बैठें और सुखद यात्रा का आनंद लें' },
    },
  },
  travelGuide: {
    title: { en: 'Mathura Travel Guide', hi: 'मथुरा यात्रा गाइड' },
    subtitle: {
      en: 'The birthplace of Lord Krishna',
      hi: 'भगवान कृष्ण की जन्मभूमि',
    },
    topPlaces: { en: 'Top Places to Visit', hi: 'घूमने की प्रमुख जगहें' },
    bestTime: { en: 'Best Time to Visit', hi: 'घूमने का सबसे अच्छा समय' },
    festivals: { en: 'Famous Festivals', hi: 'प्रसिद्ध त्योहार' },
    howToReach: { en: 'How to Reach', hi: 'कैसे पहुंचें' },
    itineraries: { en: 'Suggested Itineraries', hi: 'सुझावित यात्रा कार्यक्रम' },
    bookTour: { en: 'Book Your Mathura Tour', hi: 'अपना मथुरा टूर बुक करें' },
    readMore: { en: 'Read Full Guide', hi: 'पूरा गाइड पढ़ें' },
  },
  contact: {
    title: { en: 'Contact Us', hi: 'संपर्क करें' },
    subtitle: {
      en: 'We are here to help you 24/7',
      hi: 'हम आपकी सेवा में 24/7 उपलब्ध हैं',
    },
    name: { en: 'Your Name', hi: 'आपका नाम' },
    phone: { en: 'Phone Number', hi: 'फोन नंबर' },
    service: { en: 'Service Required', hi: 'आवश्यक सेवा' },
    vehiclePref: { en: 'Vehicle Preference', hi: 'वाहन पसंद' },
    date: { en: 'Travel Date', hi: 'यात्रा तिथि' },
    pickupLocation: { en: 'Pickup Location', hi: 'पिकअप स्थान' },
    dropLocation: { en: 'Drop Location', hi: 'ड्रॉप स्थान' },
    message: { en: 'Additional Message', hi: 'अतिरिक्त संदेश' },
    send: { en: 'Send via WhatsApp', hi: 'WhatsApp से भेजें' },
    orCall: { en: 'Or call us directly', hi: 'या सीधे कॉल करें' },
    address: { en: 'Our Address', hi: 'हमारा पता' },
    hours: { en: 'Business Hours', hi: 'कार्य समय' },
    alwaysOpen: { en: '24/7 - Always Open', hi: '24/7 - हमेशा खुला' },
    getDirections: { en: 'Get Directions', hi: 'दिशा-निर्देश' },
  },
  faq: {
    title: { en: 'Frequently Asked Questions', hi: 'अक्सर पूछे जाने वाले प्रश्न' },
    subtitle: {
      en: 'Find answers to common questions',
      hi: 'सामान्य सवालों के जवाब पाएं',
    },
    stillQuestions: {
      en: 'Still have questions?',
      hi: 'अभी भी सवाल हैं?',
    },
    contactUs: { en: 'Contact Us', hi: 'संपर्क करें' },
  },
  about: {
    title: { en: 'About Us', hi: 'हमारे बारे में' },
    subtitle: {
      en: 'Your trusted travel partner since 2019',
      hi: '2019 से आपका विश्वसनीय यात्रा साथी',
    },
    ourStory: { en: 'Our Story', hi: 'हमारी कहानी' },
    storyText: {
      en: 'Mannu Tour and Travels was founded in 2019 by Vikash with a simple mission — to provide safe, reliable, and affordable travel services to the people of Mathura and beyond. What started as a small operation with a few vehicles has grown into a trusted name in the travel industry, serving thousands of satisfied customers across North India.',
      hi: 'मन्नू टूर एंड ट्रैवल्स की स्थापना 2019 में विकास ने एक सरल उद्देश्य के साथ की — मथुरा और उसके आसपास के लोगों को सुरक्षित, भरोसेमंद और किफायती यात्रा सेवाएं प्रदान करना। कुछ वाहनों से शुरू हुआ यह कारोबार आज उत्तर भारत में हज़ारों संतुष्ट ग्राहकों की सेवा करने वाला एक विश्वसनीय नाम बन चुका है।',
    },
    mission: { en: 'Our Mission', hi: 'हमारा मिशन' },
    missionText: {
      en: 'To make every journey safe, comfortable, and memorable while maintaining transparent pricing and exceptional customer service.',
      hi: 'पारदर्शी मूल्य और बेहतरीन ग्राहक सेवा बनाए रखते हुए हर यात्रा को सुरक्षित, आरामदायक और यादगार बनाना।',
    },
    vision: { en: 'Our Vision', hi: 'हमारा विज़न' },
    visionText: {
      en: 'To become the most trusted and preferred travel service provider in the Braj region and across North India.',
      hi: 'ब्रज क्षेत्र और पूरे उत्तर भारत में सबसे विश्वसनीय और पसंदीदा यात्रा सेवा प्रदाता बनना।',
    },
    stats: {
      years: { en: 'Years of Service', hi: 'वर्षों की सेवा' },
      customers: { en: 'Happy Customers', hi: 'खुश ग्राहक' },
      trips: { en: 'Trips Completed', hi: 'यात्राएं पूरी' },
      vehicles: { en: 'Vehicles in Fleet', hi: 'वाहन' },
    },
  },
  terms: {
    title: { en: 'Terms & Conditions', hi: 'नियम और शर्तें' },
    subtitle: {
      en: 'Please read our terms carefully',
      hi: 'कृपया हमारे नियम ध्यान से पढ़ें',
    },
  },
  footer: {
    tagline: {
      en: 'Your trusted travel partner in Mathura since 2019. Reliable taxi service for airport transfers, sightseeing, outstation trips, and weddings.',
      hi: '2019 से मथुरा में आपका विश्वसनीय यात्रा साथी। एयरपोर्ट ट्रांसफर, दर्शन, आउटस्टेशन और शादी के लिए भरोसेमंद टैक्सी सेवा।',
    },
    quickLinks: { en: 'Quick Links', hi: 'त्वरित लिंक' },
    ourServices: { en: 'Our Services', hi: 'हमारी सेवाएं' },
    contactInfo: { en: 'Contact Info', hi: 'संपर्क जानकारी' },
    rights: {
      en: 'All rights reserved.',
      hi: 'सर्वाधिकार सुरक्षित।',
    },
  },
  common: {
    from: { en: 'From', hi: 'शुरू' },
    perKm: { en: '/km', hi: '/किमी' },
    rupee: { en: 'Rs', hi: '₹' },
    viewMore: { en: 'View More', hi: 'और देखें' },
    backToHome: { en: 'Back to Home', hi: 'होम पर वापस' },
    sedan: { en: 'Sedan', hi: 'सेडान' },
    ertiga: { en: 'Ertiga (SUV)', hi: 'अर्टिगा (SUV)' },
    innova: { en: 'Innova', hi: 'इनोवा' },
    crysta: { en: 'Innova Crysta', hi: 'इनोवा क्रिस्टा' },
    tempo17: { en: 'Tempo Traveller (17S)', hi: 'टेम्पो ट्रैवलर (17S)' },
    tempo20: { en: 'Tempo Traveller (20S)', hi: 'टेम्पो ट्रैवलर (20S)' },
  },
} as const;
