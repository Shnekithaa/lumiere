import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

/* ── Knowledge base ── */
const knowledgeBase = [
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy', 'greetings'],
    response:
      'Welcome to LUMIÈRE. I\'m your personal style concierge. How may I assist you today? I can help with sizing, shipping, product details, care instructions, or anything about our maison.',
  },
  {
    keywords: ['shipping', 'delivery', 'ship', 'deliver', 'how long', 'dispatch'],
    response:
      'We offer complimentary express shipping on all orders over €500. Standard delivery takes 3–5 business days, while express delivery arrives within 1–2 business days. All orders are dispatched from our Paris atelier in signature packaging.\n\nWould you like more details? Visit our [Shipping & Returns](/shipping-returns) page.',
    link: '/shipping-returns',
  },
  {
    keywords: ['return', 'refund', 'exchange', 'send back'],
    response:
      'We offer a 30-day return policy for all unworn items in original packaging. Complimentary return shipping is provided for all full-price purchases. Refunds are processed within 5–7 business days.\n\nFor full details, see our [Shipping & Returns](/shipping-returns) page.',
    link: '/shipping-returns',
  },
  {
    keywords: ['size', 'sizing', 'fit', 'measurement', 'size guide', 'what size', 'too big', 'too small'],
    response:
      'Our pieces follow European sizing. For the best fit, we recommend consulting our detailed [Size Guide](/size-guide) which includes measurements for Tops, Outerwear, Trousers, and Dresses across EU, US, and UK sizes.\n\nGeneral tip: Our silk blouses run relaxed — take your usual size. Outerwear may benefit from sizing up if you plan to layer.',
    link: '/size-guide',
  },
  {
    keywords: ['care', 'wash', 'clean', 'iron', 'maintain', 'stain', 'dry clean'],
    response:
      'Each LUMIÈRE piece comes with specific care instructions. As a general guide:\n\n• **Silk** — Hand wash cold or dry clean, never wring\n• **Cashmere** — Fold flat, use cedar to prevent moths\n• **Wool** — Professional dry clean recommended\n• **Linen** — Machine wash cold, air dry\n• **Leather** — Store in dust bag, condition regularly\n\nVisit our [Care Instructions](/care-instructions) page for complete details.',
    link: '/care-instructions',
  },
  {
    keywords: ['product', 'collection', 'new arrival', 'what do you sell', 'items', 'catalog', 'catalogue'],
    response:
      'Our current Autumn/Winter 2026 collection features:\n\n• **Silk Draped Blouse** — €890\n• **Tailored Wool Coat** — €2,450\n• **Cashmere Midi Skirt** — €1,120\n• **Linen Wide Trousers** — €780\n• **Embroidered Evening Gown** — €4,200\n• **Structured Leather Bag** — €1,650\n\nEach piece is crafted in European ateliers using the finest materials.',
  },
  {
    keywords: ['silk', 'blouse', 'draped'],
    response:
      'The **Silk Draped Blouse** (€890) is crafted from 100% Mulberry Silk in Italy. It features an artful draped neckline with a fluid, relaxed silhouette perfect for day-to-evening wear. Available in Cream, Charcoal, and Teal.',
  },
  {
    keywords: ['coat', 'wool', 'tailored', 'outerwear'],
    response:
      'The **Tailored Wool Coat** (€2,450) is made from 100% Virgin Wool with a silk lining, crafted in England. It features a clean architectural silhouette with horn buttons. Structured fit — consider sizing up for layering.',
  },
  {
    keywords: ['cashmere', 'skirt', 'midi'],
    response:
      'The **Cashmere Midi Skirt** (€1,120) is woven from 100% Mongolian Cashmere in Scotland. High-waisted with a gentle A-line shape and elasticated waistband for a true-to-size fit.',
  },
  {
    keywords: ['trouser', 'linen', 'pant', 'wide leg'],
    response:
      'The **Linen Wide Trousers** (€780) are crafted from 100% European Linen in France. High-rise with a relaxed wide-leg silhouette — breathable and sophisticated for warm weather.',
  },
  {
    keywords: ['gown', 'evening', 'embroidered', 'dress'],
    response:
      'The **Embroidered Evening Gown** (€4,200) is made from Silk Organza with hand-embroidered floral motifs. Over 200 hours of artisanal work go into each piece. Crafted in France with a fitted bodice and flared skirt.',
  },
  {
    keywords: ['bag', 'leather', 'accessory', 'accessories'],
    response:
      'The **Structured Leather Bag** (€1,650) is crafted from full-grain Calfskin Leather in Italy. Features clean geometric lines, hand-stitched details, interior suede lining, and gold-tone hardware. Dimensions: 28cm × 22cm × 12cm.',
  },
  {
    keywords: ['story', 'about', 'brand', 'history', 'founded', 'who', 'lumiere', 'lumière'],
    response:
      'LUMIÈRE was founded in 2019 with a vision to redefine luxury fashion through timeless elegance and conscious craftsmanship. Every piece is thoughtfully designed and ethically crafted using the finest materials sourced from artisan workshops across Europe.\n\nDiscover more on our [Our Story](/our-story) page.',
    link: '/our-story',
  },
  {
    keywords: ['sustainability', 'sustainable', 'eco', 'ethical', 'environment', 'green', 'organic'],
    response:
      'Sustainability is core to LUMIÈRE:\n\n• 100% Carbon Neutral operations\n• 4.2M litres of water saved annually\n• 98% waste diverted from landfill\n• 100% fair wages across our supply chain\n\nLearn more on our [Sustainability](/sustainability) page.',
    link: '/sustainability',
  },
  {
    keywords: ['craft', 'craftsmanship', 'artisan', 'handmade', 'hand made', 'technique'],
    response:
      'Our atelier masters employ time-honoured techniques including hand-stitched seams, natural dyeing, and precision pattern-making. Every LUMIÈRE piece embodies generations of artisanal knowledge.\n\nExplore our [Craftsmanship](/craftsmanship) page to learn more.',
    link: '/craftsmanship',
  },
  {
    keywords: ['contact', 'email', 'phone', 'reach', 'help', 'support', 'customer service'],
    response:
      'You can reach us at:\n\n• **General**: hello@lumiere.com\n• **Press**: press@lumiere.com\n• **Returns**: returns@lumiere.com\n\nOr visit our [Contact](/contact) page to send us a message directly. Our atelier is open Monday–Saturday, 10:00–19:00 CET.',
    link: '/contact',
  },
  {
    keywords: ['price', 'cost', 'expensive', 'cheap', 'affordable', 'how much', 'budget'],
    response:
      'Our pieces range from €780 to €4,200. Each price reflects the quality of materials, the craftsmanship involved, and the ethical production standards we uphold. Complimentary shipping is included on orders over €500.',
  },
  {
    keywords: ['atelier', 'exclusive', 'limited', 'access', 'request'],
    response:
      'Our Atelier Exclusives are limited-edition, hand-crafted pieces available only through our maison. Each creation is numbered and unique. You can [Request Access](/request-access) to view these exclusive collections.',
    link: '/request-access',
  },
  {
    keywords: ['payment', 'pay', 'credit card', 'stripe', 'visa', 'mastercard'],
    response:
      'We accept all major credit and debit cards (Visa, Mastercard, American Express) through our secure Stripe payment processing. Your payment information is encrypted and never stored on our servers.',
  },
  {
    keywords: ['order', 'track', 'status', 'where is my'],
    response:
      'Once your order ships, you\'ll receive a confirmation email with a tracking link. You can also reach our team at hello@lumiere.com for any order inquiries. Standard orders ship within 1–2 business days.',
  },
  {
    keywords: ['press', 'media', 'magazine', 'vogue', 'featured'],
    response:
      'LUMIÈRE has been featured in Vogue, Financial Times, Harper\'s Bazaar, Wallpaper*, Business of Fashion, and Elle. Visit our [Press](/press) page for the full coverage.',
    link: '/press',
  },
  {
    keywords: ['thank', 'thanks', 'bye', 'goodbye', 'see you'],
    response:
      'Thank you for visiting LUMIÈRE. It was a pleasure assisting you. If you need anything else, I\'m always here. À bientôt! ✨',
  },
];

/* ── Fallback response ── */
const fallbackResponse =
  'I appreciate your question. While I may not have a specific answer for that, I\'d recommend:\n\n• Browsing our [Size Guide](/size-guide) for fit questions\n• Checking [Shipping & Returns](/shipping-returns) for order inquiries\n• Visiting our [Contact](/contact) page to reach our team directly\n\nIs there anything else I can help with?';

/* ── Quick reply suggestions ── */
const quickReplies = [
  'What products do you offer?',
  'Shipping information',
  'Size guide help',
  'Care instructions',
  'About LUMIÈRE',
  'Contact support',
];

/* ── Match function ── */
function findResponse(input) {
  const lower = input.toLowerCase().trim();

  let bestMatch = null;
  let bestScore = 0;

  for (const entry of knowledgeBase) {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (lower.includes(keyword)) {
        score += keyword.length; // longer keyword matches = higher relevance
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  return bestMatch ? bestMatch.response : fallbackResponse;
}

/* ── Parse markdown-lite in responses ── */
function parseMessage(text) {
  // Split by newlines to preserve formatting
  return text.split('\n').map((line, i) => {
    // Parse bold
    let parsed = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Parse links [text](url)
    parsed = parsed.replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" class="text-teal underline underline-offset-2 hover:text-teal-dark transition-colors" data-link="$2">$1</a>'
    );
    return (
      <span key={i}>
        {i > 0 && <br />}
        <span dangerouslySetInnerHTML={{ __html: parsed }} />
      </span>
    );
  });
}

/* ── Chat bubble component ── */
function ChatMessage({ message, isUser }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}
    >
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-teal flex items-center justify-center mr-2 mt-1 shrink-0">
          <span className="text-cream text-[10px] font-serif font-bold">L</span>
        </div>
      )}
      <div
        className={`max-w-[80%] px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? 'bg-teal text-cream rounded-2xl rounded-br-sm'
            : 'bg-white/80 text-charcoal border border-cream-dark rounded-2xl rounded-bl-sm'
        }`}
      >
        {isUser ? message.text : parseMessage(message.text)}
      </div>
    </motion.div>
  );
}

/* ── Typing indicator ── */
function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="flex items-center gap-2 mb-3"
    >
      <div className="w-7 h-7 rounded-full bg-teal flex items-center justify-center mr-2 shrink-0">
        <span className="text-cream text-[10px] font-serif font-bold">L</span>
      </div>
      <div className="bg-white/80 border border-cream-dark rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-warm-gray"
            animate={{ y: [0, -4, 0] }}
            transition={{
              repeat: Infinity,
              duration: 0.6,
              delay: i * 0.15,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}

/* ── Main Chatbot component ── */
export default function Chatbot() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Welcome to LUMIÈRE. I\'m your personal style concierge. How may I assist you today?',
      isUser: false,
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
      setHasUnread(false);
    }
  }, [isOpen]);

  // Handle internal link clicks
  useEffect(() => {
    const handleClick = (e) => {
      const link = e.target.closest('[data-link]');
      if (link) {
        e.preventDefault();
        const href = link.getAttribute('data-link');
        if (href.startsWith('/')) {
          navigate(href);
          setIsOpen(false);
        }
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [navigate]);

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const userMsg = { id: Date.now(), text: text.trim(), isUser: true };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate typing delay (300–800ms based on response length)
    const response = findResponse(text);
    const delay = Math.min(400 + response.length * 2, 1200);

    setTimeout(() => {
      setIsTyping(false);
      const botMsg = { id: Date.now() + 1, text: response, isUser: false };
      setMessages((prev) => [...prev, botMsg]);

      if (!isOpen) setHasUnread(true);
    }, delay);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleQuickReply = (text) => {
    sendMessage(text);
  };

  return (
    <>
      {/* Chat button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="clickable fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-teal text-cream flex items-center justify-center shadow-lg shadow-teal/25 hover:bg-teal-dark transition-colors duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open chat"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.svg
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </motion.svg>
          ) : (
            <motion.svg
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
            </motion.svg>
          )}
        </AnimatePresence>

        {/* Unread indicator */}
        {hasUnread && !isOpen && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"
          />
        )}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-20 right-4 z-50 w-[320px] max-w-[calc(100vw-2rem)] h-[420px] max-h-[calc(100vh-6rem)] flex flex-col rounded-2xl overflow-hidden shadow-2xl shadow-charcoal/15 border border-cream-dark"
          >
            {/* Header */}
            <div className="bg-charcoal px-5 py-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-teal flex items-center justify-center">
                <span className="text-cream text-xs font-serif font-bold">L</span>
              </div>
              <div className="flex-1">
                <h3 className="text-cream text-sm font-medium tracking-wide">LUMIÈRE Concierge</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-cream/50 text-[10px] tracking-wider">Online</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="clickable text-cream/50 hover:text-cream transition-colors"
                aria-label="Close chat"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 bg-cream">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} isUser={msg.isUser} />
              ))}
              <AnimatePresence>{isTyping && <TypingIndicator />}</AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies — show only at start */}
            {messages.length <= 1 && (
              <div className="bg-cream px-4 pb-2 flex flex-wrap gap-1.5">
                {quickReplies.map((text) => (
                  <button
                    key={text}
                    onClick={() => handleQuickReply(text)}
                    className="clickable text-[11px] px-3 py-1.5 rounded-full border border-teal/30 text-teal hover:bg-teal hover:text-cream transition-all duration-300 tracking-wide"
                  >
                    {text}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="bg-white border-t border-cream-dark px-4 py-3 flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="clickable flex-1 bg-transparent text-charcoal text-sm placeholder:text-warm-gray/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="clickable w-8 h-8 rounded-full bg-teal text-cream flex items-center justify-center hover:bg-teal-dark transition-colors disabled:opacity-30 disabled:hover:bg-teal"
                aria-label="Send message"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
