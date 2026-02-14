import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  currentLanguage = signal<'en' | 'hi'>('en');
  private translations = {
    en: {
      home: 'Home', shop: 'Shop', cart: 'Cart', about: 'About', login: 'Login', signup: 'Sign Up',
      logout: 'Logout', account: 'Account', language: 'Language', darkMode: 'Dark Mode', lightMode: 'Light Mode',
      search: 'Search products...', price: 'Price', category: 'Category', filter: 'Filter', resetFilters: 'Reset Filters',
      inStock: 'In Stock', outOfStock: 'Out of Stock', addToCart: 'Add to Cart', viewDetails: 'View Details',
      relatedProducts: 'Related Products', quantity: 'Quantity', specifications: 'Specifications',
      cartEmpty: 'Your cart is empty', continueShopping: 'Continue Shopping', remove: 'Remove', checkout: 'Checkout',
      total: 'Total', subtotal: 'Subtotal', shipping: 'Shipping', free: 'Free', tax: 'Tax',
      next: 'Next', previous: 'Previous', page: 'Page', of: 'of', noResults: 'No products found',
      welcome: 'Welcome to TechHub', tagline: 'Discover premium electronics and gadgets at unbeatable prices',
      explore: 'Explore Now', whyChoose: 'Why Choose TechHub?', fastShipping: 'Fast Shipping',
      bestPrices: 'Best Prices', securePayment: 'Secure Payment', support24x7: '24/7 Support',
      aboutTitle: 'About TechHub', aboutTagline: 'Your ultimate destination for premium electronics',
      ourStory: 'Our Story', innovation: 'Innovation in Every Product', ourValues: 'Our Values',
      quality: 'Quality', qualityDesc: 'We only stock products from trusted manufacturers and brands',
      innovationTitle: 'Innovation', innovationDesc: 'Always bringing you the latest and greatest technology',
      customerFocus: 'Customer Focus', customerFocusDesc: 'Your satisfaction is our top priority',
      newsletter: 'Subscribe to Our Newsletter', newsletterDesc: 'Get exclusive deals and product updates',
      enterEmail: 'Enter your email', subscribe: 'Subscribe', email: 'Email', password: 'Password',
      confirmPassword: 'Confirm Password', firstName: 'First Name', lastName: 'Last Name',
      phoneNumber: 'Phone Number', createAccount: 'Create Account', alreadyHaveAccount: 'Already have an account?',
      dontHaveAccount: 'Don\'t have an account?', addedToCart: 'Added to cart!', goToCart: 'Go to Cart',
      removedFromCart: 'Removed from cart', cartUpdated: 'Cart updated', checkoutTitle: 'Checkout',
      shippingAddress: 'Shipping Address', billingAddress: 'Billing Address', paymentMethod: 'Payment Method',
      cardNumber: 'Card Number', expiryDate: 'Expiry Date', cvv: 'CVV', completeOrder: 'Complete Order',
      loadingProducts: 'Loading products...', allCategories: 'All Categories', upTo: 'Up to'
    },
    hi: {
      home: 'होम', shop: 'दुकान', cart: 'कार्ट', about: 'हमारे बारे में', login: 'लॉगिन करें', signup: 'साइन अप करें',
      logout: 'लॉगआउट', account: 'खाता', language: 'भाषा', darkMode: 'डार्क मोड', lightMode: 'लाइट मोड',
      search: 'उत्पाद खोजें...', price: 'कीमत', category: 'श्रेणी', filter: 'फ़िल्टर', resetFilters: 'फ़िल्टर रीसेट करें',
      inStock: 'स्टॉक में है', outOfStock: 'स्टॉक से बाहर', addToCart: 'कार्ट में जोड़ें', viewDetails: 'विवरण देखें',
      relatedProducts: 'संबंधित उत्पाद', quantity: 'मात्रा', specifications: 'विशेषताएं',
      cartEmpty: 'आपकी कार्ट खाली है', continueShopping: 'खरीदारी जारी रखें', remove: 'हटाएं', checkout: 'चेकआउट',
      total: 'कुल', subtotal: 'कुल योग', shipping: 'शिपिंग', free: 'मुक्त', tax: 'कर',
      next: 'अगला', previous: 'पिछला', page: 'पृष्ठ', of: 'का', noResults: 'कोई उत्पाद नहीं मिला',
      welcome: 'TechHub में आपका स्वागत है', tagline: 'अपराजेय कीमतों पर प्रीमियम इलेक्ट्रॉनिक्स खोजें',
      explore: 'खोजें', whyChoose: 'TechHub को क्यों चुनें?', fastShipping: 'तेज़ शिपिंग',
      bestPrices: 'सर्वश्रेष्ठ कीमतें', securePayment: 'सुरक्षित भुगतान', support24x7: '24/7 समर्थन',
      aboutTitle: 'TechHub के बारे में', aboutTagline: 'प्रीमियम इलेक्ट्रॉनिक्स के लिए आपका अंतिम गंतव्य',
      ourStory: 'हमारी कहानी', innovation: 'हर उत्पाद में नवाचार', ourValues: 'हमारे मूल्य',
      quality: 'गुणवत्ता', qualityDesc: 'हम केवल विश्वस्त निर्माताओं से उत्पाद रखते हैं',
      innovationTitle: 'नवाचार', innovationDesc: 'हमेशा आपको नवीनतम तकनीक लाना',
      customerFocus: 'ग्राहक फोकस', customerFocusDesc: 'आपकी संतुष्टि हमारी प्राथमिकता है',
      newsletter: 'हमारे न्यूजलेटर को सब्सक्राइब करें', newsletterDesc: 'विशेष सौदे और उत्पाद अपडेट प्राप्त करें',
      enterEmail: 'ईमेल दर्ज करें', subscribe: 'सब्सक्राइब करें', email: 'ईमेल', password: 'पासवर्ड',
      confirmPassword: 'पासवर्ड की पुष्टि करें', firstName: 'नाम', lastName: 'उपनाम',
      phoneNumber: 'फोन नंबर', createAccount: 'खाता बनाएं', alreadyHaveAccount: 'पहले से खाता है?',
      dontHaveAccount: 'खाता नहीं है?', addedToCart: 'कार्ट में जोड़ा गया!', goToCart: 'कार्ट पर जाएं',
      removedFromCart: 'कार्ट से हटा दिया गया', cartUpdated: 'कार्ट अपडेट हो गई', checkoutTitle: 'चेकआउट',
      shippingAddress: 'शिपिंग पता', billingAddress: 'बिलिंग पता', paymentMethod: 'भुगतान विधि',
      cardNumber: 'कार्ड नंबर', expiryDate: 'समाप्ति तारीख', cvv: 'सीवीवी', completeOrder: 'ऑर्डर पूरा करें',
      loadingProducts: 'उत्पाद लोड हो रहे हैं...', allCategories: 'सभी श्रेणियां', upTo: 'तक'
    }
  };

  constructor() {
    const saved = localStorage.getItem('language');
    if (saved === 'hi') {
      this.currentLanguage.set('hi');
    }
  }

  setLanguage(lang: 'en' | 'hi') {
    this.currentLanguage.set(lang);
    localStorage.setItem('language', lang);
  }

  getLabel(key: string): string {
    const lang = this.currentLanguage();
    return (this.translations as any)[lang]?.[key] || key;
  }
}