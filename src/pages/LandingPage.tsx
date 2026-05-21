import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, X, Check, Smartphone, Zap, Sparkles, 
  Camera, Diamond, ImageIcon, Palette, Share2, 
  TrendingUp, Layers, Lock, ShieldBan, ShieldCheck,
  MessageCircle
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", whatsapp: "", city: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const scrollTo = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openModal = () => {
    setIsSubmitted(false);
    setErrors({});
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your name";
    if (!formData.whatsapp.trim()) newErrors.whatsapp = "Please enter your WhatsApp number";
    else if (!/^[0-9]{10}$/.test(formData.whatsapp.replace(/\s/g, ""))) newErrors.whatsapp = "Enter a valid 10-digit number";
    if (!formData.city.trim()) newErrors.city = "Please enter your city";
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      
      {/* SECTION 1: Navigation */}
      <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex-shrink-0">
            <span className="font-serif text-3xl font-bold text-primary">Karat</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollTo('features-grid')} className="text-[#4A4A4A] hover:text-primary transition-colors font-medium">Features</button>
            <button onClick={() => scrollTo('pricing')} className="text-[#4A4A4A] hover:text-primary transition-colors font-medium">Pricing</button>
            <button onClick={() => scrollTo('faq')} className="text-[#4A4A4A] hover:text-primary transition-colors font-medium">FAQ</button>
            <button onClick={() => scrollTo('contact')} className="text-[#4A4A4A] hover:text-primary transition-colors font-medium">Contact</button>
          </div>

          <div className="hidden md:block">
            <button onClick={openModal} data-testid="button-nav-cta" className="btn-primary">Start Free — 15 Images</button>
          </div>

          {/* Mobile Nav Toggle */}
          <button 
            className="md:hidden p-2 text-[#1A1A1A]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-background border-b border-primary/10 px-6 py-4 flex flex-col gap-4 absolute w-full shadow-lg">
            <button onClick={() => scrollTo('features-grid')} className="text-left text-lg py-2 text-[#4A4A4A] font-medium">Features</button>
            <button onClick={() => scrollTo('pricing')} className="text-left text-lg py-2 text-[#4A4A4A] font-medium">Pricing</button>
            <button onClick={() => scrollTo('faq')} className="text-left text-lg py-2 text-[#4A4A4A] font-medium">FAQ</button>
            <button onClick={() => scrollTo('contact')} className="text-left text-lg py-2 text-[#4A4A4A] font-medium">Contact</button>
            <button onClick={openModal} data-testid="button-mobile-nav-cta" className="btn-primary w-full mt-2">Start Free — 15 Images</button>
          </div>
        )}
      </nav>

      {/* SECTION 2: Hero */}
      <section className="pt-24 pb-20 px-6 max-w-5xl mx-auto text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.h1 
            variants={fadeInUp}
            className="text-5xl md:text-7xl font-bold leading-tight mb-6"
          >
            <span className="animate-shimmer block">Stop spending lakhs</span>
            <span className="animate-shimmer block">on shoots.</span>
          </motion.h1>
          
          <motion.p 
            variants={fadeInUp}
            className="text-xl md:text-2xl text-[#4A4A4A] mb-4 max-w-2xl mx-auto leading-relaxed"
          >
            Send your jewelry on WhatsApp.<br/>
            Get studio-quality images in 60 seconds.<br/>
            No studio. No editor. No learning.
          </motion.p>
          
          <motion.p 
            variants={fadeInUp}
            className="text-[#7A7A7A] italic mb-10 text-lg"
          >
            "If Maggi can be made in 2 minutes, your catalog can be ready in 1."
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <button onClick={openModal} data-testid="button-hero-cta" className="btn-primary w-full sm:w-auto text-lg">Start Free — 15 Images</button>
            <button onClick={() => scrollTo('features')} className="btn-secondary w-full sm:w-auto text-lg">See How It Works ↓</button>
          </motion.div>
          
          <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm md:text-base text-[#4A4A4A] font-medium">
            <span className="flex items-center gap-2"><Check className="text-success" size={20} /> No credit card required</span>
            <span className="flex items-center gap-2"><Check className="text-success" size={20} /> 15 images free</span>
            <span className="flex items-center gap-2"><Check className="text-success" size={20} /> Full refund if not satisfied</span>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 3: Social Proof Strip */}
      <section className="bg-secondary text-white py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-lg md:text-xl font-medium mb-2 opacity-90">Trusted by jewelers across</p>
          <p className="font-serif text-2xl md:text-3xl tracking-wide">Mumbai • Surat • Jaipur • Delhi • Hyderabad • Chennai</p>
        </div>
      </section>

      {/* SECTION 4: The Maggi Moment */}
      <section className="py-24 px-6 max-w-6xl mx-auto text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold mb-16 text-[#1A1A1A]">One photo. One minute. One catalog.</motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <motion.div variants={fadeInUp} className="flex flex-col items-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Smartphone className="text-primary w-10 h-10" />
              </div>
              <p className="text-xl text-[#1A1A1A] font-medium">Send your jewelry photo on WhatsApp</p>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="flex flex-col items-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Zap className="text-primary w-10 h-10" />
              </div>
              <p className="text-xl text-[#1A1A1A] font-medium">Karat processes it in 60 seconds</p>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="flex flex-col items-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="text-primary w-10 h-10" />
              </div>
              <p className="text-xl text-[#1A1A1A] font-medium">Receive studio-quality image. Ready to use.</p>
            </motion.div>
          </div>
          
          <motion.p variants={fadeInUp} className="text-lg text-[#4A4A4A] max-w-2xl mx-auto">
            No prompts to write. No buttons to learn. No app to download.<br/>
            If you can use WhatsApp, you can use Karat.
          </motion.p>
        </motion.div>
      </section>

      {/* SECTION 5: WhatsApp Demo Mockup */}
      <section id="features" className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">See exactly how simple it is</h2>
            <p className="text-xl text-[#4A4A4A]">This is your entire workflow. Just this.</p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="max-w-sm mx-auto bg-[#EFEAE2] rounded-[2rem] border-8 border-[#1A1A1A] overflow-hidden shadow-2xl relative"
          >
            {/* WhatsApp Header */}
            <div className="bg-whatsapp text-white px-4 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-serif text-whatsapp font-bold text-xl">K</div>
              <div>
                <div className="font-bold text-lg leading-tight">Karat</div>
                <div className="text-xs opacity-90">bot</div>
              </div>
            </div>
            
            {/* Chat Area */}
            <div className="p-4 space-y-4 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-opacity-10 h-[500px] overflow-y-auto">
              {/* Bot Msg 1 */}
              <div className="bg-white rounded-lg rounded-tl-none p-3 max-w-[85%] shadow-sm text-sm text-[#1A1A1A]">
                Namaste! 🙏 Main Karat hoon.<br/>
                Aap kya banana chahte hain?<br/>
                → Model par jewelry dikhao<br/>
                → Catalogue image banao<br/>
                → Gemstone colour badlo<br/>
                → Social media post banao<br/>
                → Diamond rate pata karo<br/>
                → Aaj ka gold/silver rate
              </div>
              
              {/* User Msg 1 */}
              <div className="bg-[#E7FFDB] rounded-lg rounded-tr-none p-3 max-w-[85%] ml-auto shadow-sm text-sm text-[#1A1A1A]">
                Model par jewelry dikhao
              </div>
              
              {/* Bot Msg 2 */}
              <div className="bg-white rounded-lg rounded-tl-none p-3 max-w-[85%] shadow-sm text-sm text-[#1A1A1A]">
                Bilkul! Apni jewelry ki photo bhejiye 📸
              </div>
              
              {/* User Msg 2 (Image) */}
              <div className="bg-[#E7FFDB] rounded-lg rounded-tr-none p-2 max-w-[70%] ml-auto shadow-sm text-sm">
                <div className="bg-black/5 aspect-square rounded flex flex-col items-center justify-center border border-black/10 text-[#4A4A4A]">
                  <Camera size={24} className="mb-2 opacity-50" />
                  <span className="text-xs font-medium">jewelry photo</span>
                </div>
              </div>
              
              {/* Bot Msg 3 */}
              <div className="bg-white rounded-lg rounded-tl-none p-3 max-w-[85%] shadow-sm text-sm text-[#1A1A1A]">
                Taiyaar hai! ✨<br/>
                <div className="mt-2 mb-1 bg-black/5 aspect-square rounded flex flex-col items-center justify-center border border-black/10 text-primary">
                  <Sparkles size={24} className="mb-2" />
                  <span className="text-xs font-medium text-[#4A4A4A]">studio-quality image</span>
                </div>
                Aapka image ready hai!
              </div>
            </div>
            
            {/* Input area */}
            <div className="bg-[#F0F0F0] p-2 flex gap-2 items-center">
              <div className="bg-white flex-1 rounded-full py-2 px-4 text-[#7A7A7A] text-sm">Message</div>
              <div className="w-10 h-10 bg-whatsapp rounded-full flex items-center justify-center text-white">
                <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="ml-1"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              </div>
            </div>
          </motion.div>
          
          <p className="text-center italic text-[#7A7A7A] mt-8">
            "Hindi mein baat kar sakte hain. English mein bhi. Karat dono samajhta hai."
          </p>
        </div>
      </section>

      {/* SECTION 6: Features */}
      <section id="features-grid" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1A1A1A]">Everything your jewelry business needs</h2>
          <p className="text-xl text-[#4A4A4A]">Six powerful tools. All on WhatsApp. No extra apps.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: <Diamond className="text-primary w-8 h-8" />, title: "Model Placement", desc: "Put your Polki, Kundan, Meenakari, Jadau or Temple jewelry on beautiful AI Indian models. Instantly." },
            { icon: <ImageIcon className="text-primary w-8 h-8" />, title: "Catalogue Images", desc: "Clean white background. Studio lighting. Professional quality. Ready for your website, Instagram or catalogue." },
            { icon: <Palette className="text-primary w-8 h-8" />, title: "Gemstone Colour Change", desc: "Ruby to Sapphire. Emerald to Yellow Sapphire. Any stone, any colour. Done in 60 seconds." },
            { icon: <Share2 className="text-primary w-8 h-8" />, title: "Social Media Campaigns", desc: "Diwali posts. Dhanteras offers. Wedding season promotions. Festive content ready before the season starts." },
            { icon: <TrendingUp className="text-primary w-8 h-8" />, title: "Diamond & Gold Rates", desc: "Enter carat, colour, clarity, cut — get instant market-rate pricing. Plus live IBJA gold and silver rates for your city." },
            { icon: <Layers className="text-primary w-8 h-8" />, title: "Bulk Generation", desc: "Need 30 catalog images at once? Upload once. Karat generates all variations while you have chai." },
          ].map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="karat-card p-8 flex flex-col items-start text-left"
            >
              <div className="mb-6 p-3 bg-primary/10 rounded-xl inline-block">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-3 font-serif text-[#1A1A1A]">{feature.title}</h3>
              <p className="text-[#4A4A4A] leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 7: Built for India */}
      <section className="bg-primary text-[#1A1A1A] py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight"
          >
            Built for Polki. Kundan. Meenakari. Jadau. Temple. And everything in between.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto mb-16 font-medium"
          >
            Most jewelry AI tools are built for western jewelry. Karat is built for Indian jewelry — the kind your customers actually buy.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col md:flex-row items-center justify-center gap-8 text-lg font-bold"
          >
            <span className="flex items-center gap-2 bg-white/20 px-6 py-3 rounded-full backdrop-blur-sm">🇮🇳 Made in India</span>
            <span className="flex items-center gap-2 bg-white/20 px-6 py-3 rounded-full backdrop-blur-sm">🏆 Understands Indian jewelry</span>
            <span className="flex items-center gap-2 bg-white/20 px-6 py-3 rounded-full backdrop-blur-sm">💬 Works in Hindi & English</span>
          </motion.div>
        </div>
      </section>

      {/* SECTION 8: Trust Section */}
      <section className="bg-white py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-8 text-[#1A1A1A]"
          >
            Your designs stay yours. Always.
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-[#4A4A4A] space-y-2 mb-10 leading-relaxed"
          >
            <p>We never save your jewelry photos.</p>
            <p>We never share them with anyone.</p>
            <p>We never sell them.</p>
            <p>What you send on WhatsApp stays between you and Karat.</p>
            <p>No one — not even us — can see your designs.</p>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="font-bold text-2xl mb-16 text-[#1A1A1A] font-serif"
          >
            Your secret designs stay secret.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-12 text-[#1A1A1A] font-medium"
          >
            <div className="flex flex-col items-center gap-4">
              <Lock size={40} className="text-primary" />
              <span>Never stored</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <ShieldBan size={40} className="text-primary" />
              <span>Never shared</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <ShieldCheck size={40} className="text-primary" />
              <span>100% private</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 9: Pricing */}
      <section id="pricing" className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1A1A1A]">Simple, honest pricing</h2>
            <p className="text-xl text-[#4A4A4A] mb-8">Try 15 images free. Not satisfied? Full refund. No questions asked.</p>
            <span className="inline-block bg-success/10 text-success font-bold px-4 py-2 rounded-full border border-success/20">
              15-image Risk Free Trial
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-center">
            {/* STARTER */}
            <div className="karat-card p-8 flex flex-col h-full">
              <h3 className="font-serif font-bold text-2xl mb-2">STARTER</h3>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#7A7A7A] line-through">₹7,500</span>
              </div>
              <div className="text-4xl font-bold mb-4">₹5,999<span className="text-lg text-[#7A7A7A] font-normal">/mo</span></div>
              <div className="bg-success/10 text-success text-sm font-bold px-3 py-1 rounded w-fit mb-8">
                ₹99.98 / image
              </div>
              
              <ul className="space-y-4 mb-8 flex-1 text-[#4A4A4A]">
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>60 Image Generations</span></li>
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>1 User</span></li>
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>All 6 features</span></li>
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>WhatsApp support</span></li>
              </ul>
              
              <button onClick={openModal} className="btn-secondary w-full">Start Free Trial</button>
            </div>

            {/* GROWTH */}
            <div className="karat-card p-8 flex flex-col h-full">
              <h3 className="font-serif font-bold text-2xl mb-2">GROWTH</h3>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#7A7A7A] line-through">₹11,000</span>
              </div>
              <div className="text-4xl font-bold mb-4">₹8,999<span className="text-lg text-[#7A7A7A] font-normal">/mo</span></div>
              <div className="bg-success/10 text-success text-sm font-bold px-3 py-1 rounded w-fit mb-8">
                ₹89.99 / image
              </div>
              
              <ul className="space-y-4 mb-8 flex-1 text-[#4A4A4A]">
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>100 Image Generations</span></li>
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>2 Users</span></li>
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>All 6 features</span></li>
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>WhatsApp support</span></li>
              </ul>
              
              <button onClick={openModal} className="btn-secondary w-full">Start Free Trial</button>
            </div>

            {/* STUDIO - BEST SELLER */}
            <div className="karat-card p-8 flex flex-col h-full border-primary/50 relative transform md:-translate-y-4 shadow-2xl z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-[#1A1A1A] font-bold text-xs px-4 py-1 rounded-full uppercase tracking-wider">
                ⭐ BEST SELLER
              </div>
              <h3 className="font-serif font-bold text-2xl mb-2 mt-2">STUDIO</h3>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#7A7A7A] line-through">₹17,000</span>
              </div>
              <div className="text-4xl font-bold mb-4 text-primary">₹13,999<span className="text-lg text-[#7A7A7A] font-normal">/mo</span></div>
              <div className="bg-success/10 text-success text-sm font-bold px-3 py-1 rounded w-fit mb-8">
                ₹55.99 / image
              </div>
              
              <ul className="space-y-4 mb-8 flex-1 text-[#1A1A1A] font-medium">
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>250 Image Generations</span></li>
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>3 Users</span></li>
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>All 6 features</span></li>
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>Priority WhatsApp support</span></li>
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>Bulk generation included</span></li>
              </ul>
              
              <button onClick={openModal} className="btn-primary w-full shadow-lg shadow-primary/20">Start Free Trial</button>
            </div>

            {/* ENTERPRISE */}
            <div className="karat-card p-8 flex flex-col h-full">
              <h3 className="font-serif font-bold text-2xl mb-2">ENTERPRISE</h3>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#7A7A7A] line-through">₹21,000</span>
              </div>
              <div className="text-4xl font-bold mb-4">₹16,999<span className="text-lg text-[#7A7A7A] font-normal">/mo</span></div>
              <div className="bg-success/10 text-success text-sm font-bold px-3 py-1 rounded w-fit mb-8">
                ₹33.99 / image
              </div>
              
              <ul className="space-y-4 mb-8 flex-1 text-[#4A4A4A]">
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>500 Image Generations</span></li>
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>5 Users</span></li>
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>All 6 features</span></li>
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>Dedicated support</span></li>
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>Bulk generation included</span></li>
                <li className="flex gap-2"><Check className="text-success shrink-0" size={20} /> <span>Custom festive templates</span></li>
              </ul>
              
              <button onClick={openModal} className="btn-secondary w-full">Start Free Trial</button>
            </div>
          </div>
          
          <p className="text-center text-[#7A7A7A] mt-10 text-sm">
            *All prices include GST. Prices valid for monthly billing. Annual plans available at 20% discount.
          </p>
        </div>
      </section>

      {/* SECTION 10: FAQ */}
      <section id="faq" className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-2 text-[#1A1A1A]">Aapke sawaal. Hamare jawab.</h2>
            <p className="text-[#7A7A7A] italic text-lg">(Your questions. Our answers.)</p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-[#E8D5A3]">
              <AccordionTrigger className="text-left text-lg font-bold text-[#1A1A1A] hover:text-primary transition-colors">
                Karat kaise kaam karta hai?
              </AccordionTrigger>
              <AccordionContent className="text-[#4A4A4A] text-base leading-relaxed">
                Bahut simple hai. WhatsApp pe 'Hi' bhejiye. Karat aapko ek menu dega. Aap kya banana chahte hain woh choose kariye. Apni jewelry ki photo bhejiye. 60 seconds mein aapka image taiyaar.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-2" className="border-[#E8D5A3]">
              <AccordionTrigger className="text-left text-lg font-bold text-[#1A1A1A] hover:text-primary transition-colors">
                Kya mujhe kuch seekhna padega?
              </AccordionTrigger>
              <AccordionContent className="text-[#4A4A4A] text-base leading-relaxed">
                Bilkul nahi. Agar aap WhatsApp use karte hain, aap Karat use kar sakte hain. Koi prompt nahi. Koi app nahi. Koi training nahi.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-3" className="border-[#E8D5A3]">
              <AccordionTrigger className="text-left text-lg font-bold text-[#1A1A1A] hover:text-primary transition-colors">
                Kya free trial hai?
              </AccordionTrigger>
              <AccordionContent className="text-[#4A4A4A] text-base leading-relaxed">
                Haan! Pehle 15 images bilkul free hain. Agar aapko pasand nahi aaya, poora paisa wapas. Koi sawaal nahi.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-4" className="border-[#E8D5A3]">
              <AccordionTrigger className="text-left text-lg font-bold text-[#1A1A1A] hover:text-primary transition-colors">
                Konsi jewelry ke liye best hai?
              </AccordionTrigger>
              <AccordionContent className="text-[#4A4A4A] text-base leading-relaxed">
                Polki, Kundan, Meenakari, Jadau, Temple, Diamond, Gold, Silver — sab ke liye kaam karta hai. Indian jewelry ke liye specially trained hai.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-5" className="border-[#E8D5A3]">
              <AccordionTrigger className="text-left text-lg font-bold text-[#1A1A1A] hover:text-primary transition-colors">
                Meri designs safe hain?
              </AccordionTrigger>
              <AccordionContent className="text-[#4A4A4A] text-base leading-relaxed">
                Haan. 100%. Hum aapki photos kabhi save nahi karte. Kabhi share nahi karte. Aapke designs sirf aapke hain.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* SECTION 11: Final CTA */}
      <section className="bg-primary text-[#1A1A1A] py-32 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold mb-6 font-serif leading-tight"
          >
            Ek photo. Ek minute.<br/>Ek catalog.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl font-medium mb-12 opacity-90"
          >
            Join 100+ Indian jewelers who stopped spending lakhs on shoots.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <button onClick={openModal} data-testid="button-final-cta" className="bg-[#1A1A1A] text-white font-bold rounded-[8px] px-[40px] py-[20px] text-xl hover:bg-[#333333] transition-colors shadow-2xl">
              Start Free — 15 Images
            </button>
            <p className="mt-4 text-[#1A1A1A] font-medium opacity-80">No credit card required</p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 12: Footer */}
      <footer id="contact" className="bg-[#1A1A1A] text-white pt-20 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-16">
            
            <div className="text-center md:text-left">
              <h3 className="font-serif text-4xl font-bold text-primary mb-2">Karat</h3>
              <p className="text-[#EFEAE2] opacity-80">One photo. One minute. One catalog.</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-[#EFEAE2] font-medium opacity-90">
              <button onClick={() => scrollTo('features-grid')} className="hover:text-primary transition-colors">Features</button>
              <button onClick={() => scrollTo('pricing')} className="hover:text-primary transition-colors">Pricing</button>
              <button onClick={() => scrollTo('faq')} className="hover:text-primary transition-colors">FAQ</button>
              <button onClick={() => scrollTo('contact')} className="hover:text-primary transition-colors">Contact</button>
              <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
            </div>
            
            <div className="text-center md:text-right text-[#EFEAE2] opacity-80 space-y-2">
              <p>Email: hello@karat.ai</p>
              <p>Instagram: @karat.ai</p>
            </div>
            
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#EFEAE2] opacity-60">
            <p>Made with 💛 in India 🇮🇳</p>
            <p>© 2026 Karat. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Lead Capture Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden"
            >
              {/* Gold top bar */}
              <div className="h-2 bg-primary w-full" />

              <div className="p-8">
                {/* Close button */}
                <button
                  onClick={closeModal}
                  data-testid="button-modal-close"
                  className="absolute top-5 right-5 text-[#7A7A7A] hover:text-[#1A1A1A] transition-colors"
                >
                  <X size={22} />
                </button>

                {!isSubmitted ? (
                  <>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl font-serif font-bold text-primary">Karat</span>
                    </div>
                    <h2 className="text-2xl font-bold text-[#1A1A1A] mb-1">Start your free trial</h2>
                    <p className="text-[#7A7A7A] text-sm mb-6">15 free images. No credit card. We'll send your access on WhatsApp.</p>

                    <form onSubmit={handleSubmit} noValidate className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-[#1A1A1A] mb-1" htmlFor="modal-name">
                          Your Name
                        </label>
                        <input
                          id="modal-name"
                          data-testid="input-name"
                          type="text"
                          placeholder="e.g. Ramesh Mehta"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`w-full border rounded-lg px-4 py-3 text-[#1A1A1A] placeholder-[#B0B0B0] outline-none focus:ring-2 focus:ring-primary/40 transition ${errors.name ? "border-red-400" : "border-[#E8D5A3]"}`}
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#1A1A1A] mb-1" htmlFor="modal-whatsapp">
                          WhatsApp Number
                        </label>
                        <div className="flex">
                          <span className="flex items-center px-3 bg-[#F5F0E8] border border-r-0 border-[#E8D5A3] rounded-l-lg text-[#4A4A4A] text-sm font-medium">🇮🇳 +91</span>
                          <input
                            id="modal-whatsapp"
                            data-testid="input-whatsapp"
                            type="tel"
                            inputMode="numeric"
                            maxLength={10}
                            placeholder="9876543210"
                            value={formData.whatsapp}
                            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value.replace(/\D/g, "") })}
                            className={`w-full border rounded-r-lg px-4 py-3 text-[#1A1A1A] placeholder-[#B0B0B0] outline-none focus:ring-2 focus:ring-primary/40 transition ${errors.whatsapp ? "border-red-400" : "border-[#E8D5A3]"}`}
                          />
                        </div>
                        {errors.whatsapp && <p className="text-red-500 text-xs mt-1">{errors.whatsapp}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#1A1A1A] mb-1" htmlFor="modal-city">
                          Your City
                        </label>
                        <input
                          id="modal-city"
                          data-testid="input-city"
                          type="text"
                          placeholder="e.g. Mumbai, Surat, Jaipur..."
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className={`w-full border rounded-lg px-4 py-3 text-[#1A1A1A] placeholder-[#B0B0B0] outline-none focus:ring-2 focus:ring-primary/40 transition ${errors.city ? "border-red-400" : "border-[#E8D5A3]"}`}
                        />
                        {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                      </div>

                      <button
                        type="submit"
                        data-testid="button-modal-submit"
                        className="btn-primary w-full text-base py-3 mt-2"
                      >
                        Get My 15 Free Images →
                      </button>

                      <p className="text-center text-[#7A7A7A] text-xs pt-1">
                        ✓ No credit card &nbsp;·&nbsp; ✓ Full refund if not satisfied &nbsp;·&nbsp; ✓ 100% private
                      </p>
                    </form>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#25D366]/10 flex items-center justify-center mx-auto mb-4">
                      <MessageCircle className="text-[#25D366] w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2">Shukriya, {formData.name.split(" ")[0]}! 🙏</h2>
                    <p className="text-[#4A4A4A] mb-6">
                      We'll send your free trial access to<br/>
                      <span className="font-semibold text-[#1A1A1A]">+91 {formData.whatsapp}</span> on WhatsApp shortly.
                    </p>
                    <div className="bg-[#25D366]/10 rounded-xl p-4 text-left mb-6 border border-[#25D366]/20">
                      <p className="text-sm text-[#1A1A1A] font-medium mb-1">While you wait — save our number:</p>
                      <p className="text-sm text-[#4A4A4A]">Send <span className="font-bold">"Hi"</span> to Karat on WhatsApp and your 15 free images start immediately.</p>
                    </div>
                    <button onClick={closeModal} className="btn-primary w-full">Done</button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919999999999?text=Hi%20Karat!%20I%27d%20like%20to%20start%20my%20free%20trial."
        target="_blank"
        rel="noopener noreferrer"
        data-testid="button-whatsapp-float"
        className="group fixed bottom-6 right-6 z-50 flex items-center gap-3"
        aria-label="Chat with Karat on WhatsApp"
      >
        {/* Tooltip */}
        <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#1A1A1A] text-white text-sm font-medium px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg">
          Chat with Karat
        </span>

        {/* Button */}
        <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] shadow-xl hover:bg-[#1ebe5d] transition-colors duration-200">
          {/* Pulse ring */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
          {/* WhatsApp SVG icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="white"
            className="w-7 h-7 relative z-10"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </span>
      </a>
    </div>
  );
}
