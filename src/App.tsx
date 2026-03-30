import { 
  Sparkles, 
  Verified, 
  Star, 
  Zap, 
  CreditCard, 
  Heart, 
  Briefcase, 
  Church, 
  Wallet, 
  Activity, 
  MoreHorizontal, 
  MessageCircle, 
  Users,
  ShieldCheck,
  Award,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';

const testimonials = [
  {
    name: "प्रिया शर्मा",
    location: "दिल्ली",
    text: "शादी को लेकर बहुत उलझन में थी, लेकिन यहाँ बात करके मन शांत हुआ। भविष्यवाणी एकदम सही निकली।",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7mX2xl2HQPxKxBHXdwXlM4bXECr8Gyp80ga0qh-p3JO8g4q1m44jPnZ7faV23rrgXsiGFuLNcey0RQKGCWzys4O4hHu46FP-iM8wiJ3m3w6KapT5GstRsQjQ5YqIiigkQhHFtfQYCXDXaRzdQ4Td9FHK-7IO82e826-dwZ5fnbD3HOMfgrUYUIAf-E-HGMdi8dOq-uBDe-ZzLyCgNWOMFey89c1IMvBYNb_UDYXS-gvhust0en9k73n71bxpGjDmTNh2EdgY-iylX"
  },
  {
    name: "राहुल वर्मा",
    location: "मुंबई",
    text: "करियर में आ रही बाधाओं का समाधान मिला। अब मैं अपने काम में ज्यादा फोकस्ड महसूस करता हूँ।",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB7vPmWUvXDq6EXUKveONtpnEFiVZ3krI9acEuEgg0XmV0AF7cu5YKyeilrGmUDuXk9BqVJSe7MNHyb5ksbEDlOI2CqTQq_rOA3QCrWoZVftNR_hqrVS1z1tPd3GZonqm67YZliKJhW13wpLbNpVF5PHEc4vox-p_bKPvuBu5rSUL6Ucco79kupNo5EECKWZch-wIZJ8SI4lrUujZdRgdpUFiYgjVsBfa6n_T1EiBsjVCDwYK8r0Iokt9gjkqnt8cfDCYm0w6I0F-rO"
  },
  {
    name: "अंजली गुप्ता",
    location: "बेंगलुरु",
    text: "सबसे अच्छी बात यह है कि ज्योतिषी आपकी बात बहुत धैर्य से सुनते हैं। ₹199 में बेहतरीन सेवा।",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDn2FY64cVU88mb6PYCrN8GaYjJK5ta6SQ5bWDZJ8RyiuYblDSSeTnM9siPqphpb0jvONXd2yoM72CP1joQp_ZeiAOx-_IRAsjM2BmUAQqOPECJFbD7vYNkacB4PN3--21nRVCWxJU2dR1G-PEYQ1ozUh_YgXNJD7XAquwklMvMF2rN_rY4fYwexi39V0sst3dT06XnmD95Hnkpt9fvMZAd9RsF5YFp7udPKrS0G5KePYJb4HYmqFS8PdfcRx6hwMJQ9NSUg20cxS6j"
  }
];

const topics = [
  { icon: <Heart className="w-8 h-8" />, label: "लव लाइफ" },
  { icon: <Briefcase className="w-8 h-8" />, label: "करियर" },
  { icon: <Church className="w-8 h-8" />, label: "शादी" },
  { icon: <Wallet className="w-8 h-8" />, label: "आर्थिक स्थिति" },
  { icon: <Activity className="w-8 h-8" />, label: "स्वास्थ्य" },
  { icon: <MoreHorizontal className="w-8 h-8" />, label: "अन्य" },
];

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-surface sticky top-0 z-50 border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-center">
          <div className="flex items-center gap-2 text-primary font-headline font-extrabold text-xl tracking-tight">
            <Sparkles className="text-primary-container fill-primary-container" />
            <span>NBT Astro</span>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 pt-12 pb-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative order-2 md:order-1"
          >
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-primary-container/10 rounded-full blur-3xl" />
            <div className="relative rounded-3xl overflow-hidden editorial-shadow transform -rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAv8iJ4dmVnZKdUVML9XAmWpIPo0DJ95CxRGLTc1_MulKPwV27p7RCK9xS3j-0g-MthPUPuKoWtNSoRGKDfXqHFef48X6JJdGWjLJPGeGVqAy-OnAn3b2QYXH1bTbnaU1IUuXaOkgDEX1sig7PZyR-3O13VeKNiDTB_DkZr-F1rQ4ZX22xYi2IHotdcnaWPA4LNMQLlpStz8tH14Jhv5E58TUSKZz25IsUB8ZhJU_Xal3dUkoWx2WlHl8Xs0l9UidU_R8-k_q1wjGfY" 
                alt="Expert Astrologer"
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 right-4 glass-effect p-4 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-white">
                  <Verified className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-headline font-bold text-on-surface">एस्ट्रोलॉजर श्रेया</p>
                  <p className="text-sm text-on-surface-variant">✔ 15,000+ सेशन | ✔ 4.9⭐ रेटिंग | ✔ NBT Verified</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2 space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-medium text-sm">
              <Star className="w-4 h-4 fill-current" />
              100% सटीक भविष्यवाणियां
            </div>
            <h1 className="font-headline font-extrabold text-4xl lg:text-5xl leading-tight text-primary">
              सिर्फ ₹199 में 30 मिनट – एक्सपर्ट ज्योतिषी से पाएं अपने हर सवाल का सटीक जवाब
            </h1>
            <p className="text-xl text-on-surface-variant leading-relaxed">
              लव, करियर, शादी या पैसा – पर्सनल गाइडेंस, तुरंत। आपकी समस्याओं का समाधान अब सिर्फ एक चैट दूर है।
            </p>
            <div className="flex flex-col gap-4">
              <button className="bg-primary-container hover:opacity-90 transition-all text-white font-headline font-extrabold text-xl px-8 py-5 rounded-2xl editorial-shadow flex items-center justify-center gap-3 transform active:scale-95 duration-150">
                🔮 ₹199 में अभी चैट शुरू करें
              </button>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <img 
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                      src={`https://picsum.photos/seed/user${i}/100/100`}
                      alt={`User ${i}`}
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <p className="text-sm font-medium text-on-surface-variant flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  2,400+ लोग अभी ऑनलाइन चैट कर रहे हैं
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Chat Preview Section */}
        <section className="bg-surface-container-low py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-headline font-bold text-3xl mb-4">रियल-टाइम समाधान</h2>
              <p className="text-on-surface-variant">देखिए हमारे ज्योतिषी कैसे आपकी मदद करते हैं</p>
            </div>
            <div className="bg-surface-container-lowest rounded-3xl editorial-shadow p-6 md:p-10 space-y-6 max-w-2xl mx-auto border border-outline-variant/10">
              <div className="flex justify-end">
                <div className="bg-secondary-container text-on-secondary-container px-6 py-4 rounded-3xl rounded-tr-none max-w-[85%]">
                  <p className="font-medium">प्रणाम, मेरी शादी कब तक होगी? घर वाले बहुत परेशान हैं।</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-container shrink-0 flex items-center justify-center text-white">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="bg-surface-container text-on-surface px-6 py-4 rounded-3xl rounded-tl-none max-w-[85%]">
                  <p className="font-medium">नमस्ते! आपकी कुंडली के अनुसार सप्तम भाव में बृहस्पति की दृष्टि है। अगले 6 महीनों में विवाह के प्रबल योग बन रहे हैं।</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-container shrink-0 flex items-center justify-center text-white opacity-50">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="bg-surface-container text-on-surface px-4 py-3 rounded-full flex gap-1.5 items-center">
                  <div className="w-2 h-2 bg-on-surface-variant/30 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-on-surface-variant/30 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-2 h-2 bg-on-surface-variant/30 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid Section */}
        <section className="py-24 px-6 max-w-7xl mx-auto">
          <h2 className="font-headline font-bold text-4xl text-center mb-16">NBT Astro ही क्यों चुनें?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-primary-fixed/30 p-10 rounded-3xl flex flex-col justify-between border border-primary/5">
              <div>
                <ShieldCheck className="w-12 h-12 text-primary mb-6" />
                <h3 className="font-headline font-bold text-2xl mb-3">100% प्राइवेट और सुरक्षित</h3>
                <p className="text-on-surface-variant text-lg">आपकी सभी चैट और जानकारी पूरी तरह से गोपनीय रखी जाती है।</p>
              </div>
              <div className="mt-8 flex gap-3">
                <span className="px-4 py-1.5 bg-white/50 rounded-full text-xs font-bold text-primary tracking-wider">ENCRYPTED</span>
                <span className="px-4 py-1.5 bg-white/50 rounded-full text-xs font-bold text-primary tracking-wider">PRIVATE</span>
              </div>
            </div>
            <div className="bg-secondary-fixed p-10 rounded-3xl border border-secondary/5">
              <Zap className="w-12 h-12 text-on-secondary-fixed-variant mb-6" />
              <h3 className="font-headline font-bold text-2xl mb-3">इंस्टेंट चैट</h3>
              <p className="text-on-surface-variant text-lg">बिना किसी वेटिंग के तुरंत एक्सपर्ट्स से जुड़ें।</p>
            </div>
            <div className="bg-surface-container-high p-10 rounded-3xl border border-outline-variant/10">
              <Award className="w-12 h-12 text-primary mb-6" />
              <h3 className="font-headline font-bold text-2xl mb-3">वेरिफाइड एक्सपर्ट्स</h3>
              <p className="text-on-surface-variant text-lg">सभी ज्योतिषियों का कड़ा बैकग्राउंड चेक।</p>
            </div>
            <div className="md:col-span-2 bg-surface-container-low p-10 rounded-3xl flex items-center gap-10 border border-outline-variant/10">
              <div className="shrink-0 w-24 h-24 bg-white rounded-3xl flex items-center justify-center editorial-shadow">
                <CreditCard className="w-12 h-12 text-primary" />
              </div>
              <div>
                <h3 className="font-headline font-bold text-2xl mb-3">किफायती दरें</h3>
                <p className="text-on-surface-variant text-lg">सिर्फ ₹199 से शुरू। कोई छुपी हुई फीस नहीं।</p>
              </div>
            </div>
          </div>
        </section>

        {/* Topic Selection */}
        <section className="bg-surface py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-headline font-bold text-3xl text-center mb-12">किस विषय पर बात करना चाहते हैं?</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {topics.map((topic, idx) => (
                <button 
                  key={idx}
                  className="flex flex-col items-center p-8 bg-surface-container-lowest rounded-3xl hover:bg-primary-container hover:text-white transition-all group border border-outline-variant/10 editorial-shadow"
                >
                  <div className="text-primary group-hover:text-white transition-colors mb-4">
                    {topic.icon}
                  </div>
                  <span className="font-bold text-lg">{topic.label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Stats */}
        <section className="py-24 px-6 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="max-w-xl text-center lg:text-left">
              <h2 className="font-headline font-bold text-4xl mb-8">विश्वसनीय ज्योतिषीय समाधान</h2>
              <p className="text-on-surface-variant text-xl leading-relaxed">
                NBT Astro भारत का अग्रणी ज्योतिष प्लेटफॉर्म है जहाँ परंपरा और आधुनिकता का मिलन होता है। हमारे एक्सपर्ट्स प्राचीन वैदिक ज्योतिष, हस्तरेखा और न्यूमरोलॉजी में माहिर हैं।
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-12 gap-y-12 w-full lg:w-auto">
              <div className="text-center">
                <p className="text-5xl font-extrabold text-primary mb-2">5M+</p>
                <p className="text-on-surface-variant font-bold">डाउनलोड्स</p>
              </div>
              <div className="text-center">
                <p className="text-5xl font-extrabold text-primary mb-2">4.8/5</p>
                <p className="text-on-surface-variant font-bold">यूजर रेटिंग</p>
              </div>
              <div className="text-center">
                <p className="text-5xl font-extrabold text-primary mb-2">1000+</p>
                <p className="text-on-surface-variant font-bold">एक्सपर्ट्स</p>
              </div>
              <div className="text-center">
                <p className="text-5xl font-extrabold text-primary mb-2">24/7</p>
                <p className="text-on-surface-variant font-bold">सपोर्ट</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-headline font-bold text-4xl text-center mb-16">हमारे ग्राहकों की जुबानी</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-surface-container-lowest p-10 rounded-3xl editorial-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="flex gap-1 text-[#FFB600] mb-6">
                      {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-5 h-5 fill-current" />)}
                    </div>
                    <p className="text-on-surface font-medium text-lg leading-relaxed mb-8 italic">
                      "{t.text}"
                    </p>
                  </div>
                  <div className="flex items-center gap-4 pt-6 border-t border-outline-variant/10">
                    <img 
                      className="w-14 h-14 rounded-full object-cover border-2 border-primary/10" 
                      src={t.image} 
                      alt={t.name}
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="font-bold text-on-surface text-lg">{t.name}</p>
                      <p className="text-sm text-on-surface-variant font-medium">{t.location}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 px-6 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-primary-container/5 -z-10" />
          <div className="max-w-3xl mx-auto">
            <h2 className="font-headline font-extrabold text-4xl lg:text-5xl mb-8">क्या आप तैयार हैं अपना भविष्य जानने के लिए?</h2>
            <p className="text-xl text-on-surface-variant mb-12">देर न करें, आज ही अपने सितारों का हाल जानें। पहला परामर्श केवल ₹199 में।</p>
            <button className="bg-primary-container text-white px-12 py-6 rounded-2xl font-headline font-extrabold text-2xl editorial-shadow hover:scale-105 transition-transform active:scale-95 duration-150 flex items-center justify-center gap-4 mx-auto">
              🔮 अभी चैट शुरू करें
            </button>
            <p className="mt-8 text-on-surface-variant font-bold flex items-center justify-center gap-2">
              <CheckCircle2 className="text-green-600 w-5 h-5" />
              सुरक्षित पेमेंट • 100% मनी-बैक गारंटी
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-low py-16 px-6 border-t border-outline-variant/10">
        <div className="max-w-7xl mx-auto flex flex-col items-center space-y-8 text-center">
          <div className="font-headline font-extrabold text-2xl text-primary flex items-center gap-2">
            <Sparkles className="text-primary-container fill-primary-container" />
            NBT Astro
          </div>
          <div className="flex flex-wrap justify-center gap-8 font-medium">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Refund Policy</a>
          </div>
          <p className="text-on-surface-variant text-sm">
            © 2024 NBT Astro. 100% Private & Confidential.
          </p>
        </div>
      </footer>

      {/* Floating Desktop CTA */}
      <div className="fixed bottom-10 right-10 z-[100] hidden lg:block">
        <button className="flex items-center gap-3 bg-primary-container text-white px-8 py-5 rounded-full editorial-shadow hover:-translate-y-1 transition-all duration-300 font-headline font-bold text-lg">
          <MessageCircle className="w-6 h-6" />
          एक्स्पर्ट से पूछें
        </button>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 w-full z-50 lg:hidden px-4 pb-8 pt-4 bg-white/90 backdrop-blur-md border-t border-outline-variant/10 flex gap-4">
        <button className="flex-1 bg-primary-container text-white rounded-2xl py-4 font-headline font-bold flex items-center justify-center gap-2 editorial-shadow">
          <MessageCircle className="w-5 h-5" />
          Chat Now
        </button>
        <button className="flex-1 bg-secondary-container text-on-secondary-container rounded-2xl py-4 font-headline font-bold flex items-center justify-center gap-2">
          <Users className="w-5 h-5" />
          Profiles
        </button>
      </nav>
    </div>
  );
}
