import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

// Replace with your Stripe publishable key (test key is free)
const stripePromise = loadStripe(
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_REPLACE_WITH_YOUR_KEY'
);

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: '14px',
      fontFamily: '"Inter", sans-serif',
      color: '#2D2D2D',
      letterSpacing: '0.02em',
      '::placeholder': { color: 'rgba(45,45,45,0.35)' },
    },
    invalid: { color: '#f87171' },
  },
};

function CheckoutForm({ items, onRemoveItem, onUpdateQuantity, onClearCart }) {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [step, setStep] = useState('info'); // info | payment | success
  const [form, setForm] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zip: '',
    country: '',
  });
  const [errors, setErrors] = useState({});
  const [cardError, setCardError] = useState('');
  const [processing, setProcessing] = useState(false);

  const total = items.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(/[€,]/g, ''));
    return sum + price * item.quantity;
  }, 0);

  const shipping = total > 500 ? 0 : 25;
  const grandTotal = total + shipping;

  const set = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validateInfo = () => {
    const errs = {};
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.firstName.trim()) errs.firstName = 'Required';
    if (!form.lastName.trim()) errs.lastName = 'Required';
    if (!form.address.trim()) errs.address = 'Required';
    if (!form.city.trim()) errs.city = 'Required';
    if (!form.zip.trim()) errs.zip = 'Required';
    if (!form.country.trim()) errs.country = 'Required';
    return errs;
  };

  const handleCardChange = (event) => {
    setCardError(event.error ? event.error.message : '');
  };

  const handleContinueToPayment = (e) => {
    e.preventDefault();
    const errs = validateInfo();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setCardError('');

    const cardElement = elements.getElement(CardElement);

    // Create a payment method via Stripe
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
      billing_details: {
        name: `${form.firstName} ${form.lastName}`,
        email: form.email,
        address: {
          line1: form.address,
          city: form.city,
          postal_code: form.zip,
          country: form.country,
        },
      },
    });

    if (error) {
      setCardError(error.message);
      setProcessing(false);
      return;
    }

    // In production, send paymentMethod.id to your backend to create a PaymentIntent
    // For demo purposes, we treat the payment as successful
    console.log('Stripe PaymentMethod created:', paymentMethod.id);
    setProcessing(false);
    setStep('success');
    onClearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (items.length === 0 && step !== 'success') {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="font-serif text-charcoal text-4xl mb-4">Your Bag is Empty</h1>
          <p className="text-warm-gray text-sm mb-8">Add something beautiful before checking out.</p>
          <Link
            to="/"
            className="clickable px-10 py-4 bg-teal text-cream text-xs tracking-[0.3em] uppercase hover:bg-teal-dark transition-colors duration-400"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  // Success screen
  if (step === 'success') {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-6"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0D7377" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </motion.div>
          <h1 className="font-serif text-charcoal text-3xl md:text-4xl mb-3">Thank You</h1>
          <p className="text-warm-gray text-sm leading-relaxed mb-2">
            Your order has been placed successfully.
          </p>
          <p className="text-charcoal-light text-sm font-light mb-1">
            Order #{Math.random().toString(36).substring(2, 10).toUpperCase()}
          </p>
          <p className="text-warm-gray text-xs mb-8">
            A confirmation email has been sent to <span className="text-charcoal">{form.email}</span>.
          </p>
          <Link
            to="/"
            className="clickable inline-block px-10 py-4 bg-teal text-cream text-xs tracking-[0.3em] uppercase hover:bg-teal-dark transition-colors duration-400"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  const inputClass = (field) =>
    `clickable w-full bg-transparent border-b ${
      errors[field] ? 'border-red-400' : 'border-charcoal/15'
    } text-charcoal text-sm py-3 px-0 focus:outline-none focus:border-teal placeholder:text-warm-gray/60 transition-colors`;

  return (
    <div className="min-h-screen bg-cream pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-12">
          <Link to="/" className="clickable text-teal text-xs tracking-[0.2em] uppercase hover:text-teal-dark transition-colors">
            ← Back to Shop
          </Link>
          <h1 className="font-serif text-charcoal text-3xl md:text-5xl mt-4">Checkout</h1>
          {/* Step indicator */}
          <div className="flex gap-4 mt-6 text-xs tracking-[0.2em] uppercase">
            <span className={step === 'info' ? 'text-teal' : 'text-warm-gray'}>1. Information</span>
            <span className="text-warm-gray">/</span>
            <span className={step === 'payment' ? 'text-teal' : 'text-warm-gray'}>2. Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {step === 'info' && (
                <motion.form
                  key="info"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleContinueToPayment}
                  className="space-y-10"
                >
                  {/* Contact */}
                  <div>
                    <h2 className="text-[10px] tracking-[0.3em] uppercase text-warm-gray mb-6">Contact</h2>
                    <div>
                      <input type="email" placeholder="Email address" value={form.email} onChange={set('email')} className={inputClass('email')} />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Shipping */}
                  <div>
                    <h2 className="text-[10px] tracking-[0.3em] uppercase text-warm-gray mb-6">Shipping Address</h2>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-0">
                      <div>
                        <input type="text" placeholder="First name" value={form.firstName} onChange={set('firstName')} className={inputClass('firstName')} />
                        {errors.firstName && <p className="text-red-400 text-xs mt-1">{errors.firstName}</p>}
                      </div>
                      <div>
                        <input type="text" placeholder="Last name" value={form.lastName} onChange={set('lastName')} className={inputClass('lastName')} />
                        {errors.lastName && <p className="text-red-400 text-xs mt-1">{errors.lastName}</p>}
                      </div>
                      <div className="col-span-2">
                        <input type="text" placeholder="Address" value={form.address} onChange={set('address')} className={inputClass('address')} />
                        {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
                      </div>
                      <div>
                        <input type="text" placeholder="City" value={form.city} onChange={set('city')} className={inputClass('city')} />
                        {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
                      </div>
                      <div>
                        <input type="text" placeholder="ZIP / Postal Code" value={form.zip} onChange={set('zip')} className={inputClass('zip')} />
                        {errors.zip && <p className="text-red-400 text-xs mt-1">{errors.zip}</p>}
                      </div>
                      <div className="col-span-2">
                        <input type="text" placeholder="Country" value={form.country} onChange={set('country')} className={inputClass('country')} />
                        {errors.country && <p className="text-red-400 text-xs mt-1">{errors.country}</p>}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="clickable w-full py-4 bg-teal text-cream text-xs tracking-[0.3em] uppercase hover:bg-teal-dark transition-colors duration-400"
                  >
                    Continue to Payment
                  </button>
                </motion.form>
              )}

              {step === 'payment' && (
                <motion.form
                  key="payment"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  onSubmit={handlePlaceOrder}
                  className="space-y-10"
                >
                  <div>
                    <h2 className="text-[10px] tracking-[0.3em] uppercase text-warm-gray mb-6">Payment Details</h2>
                    <p className="text-charcoal-light text-xs mb-4 font-light">Powered by Stripe · Secure & encrypted</p>
                    <div className="border border-charcoal/15 rounded-sm px-4 py-4 focus-within:border-teal transition-colors duration-300">
                      <CardElement options={CARD_ELEMENT_OPTIONS} onChange={handleCardChange} />
                    </div>
                    {cardError && <p className="text-red-400 text-xs mt-2">{cardError}</p>}
                    <p className="text-warm-gray/60 text-[10px] mt-3 tracking-wide">
                      Use test card 4242 4242 4242 4242 · Any future date · Any 3 digits
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => { setStep('info'); setErrors({}); setCardError(''); }}
                      className="clickable flex-1 py-4 border border-charcoal/15 text-charcoal text-xs tracking-[0.25em] uppercase hover:border-teal hover:text-teal transition-all duration-300"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={!stripe || processing}
                      className="clickable flex-[2] py-4 bg-teal text-cream text-xs tracking-[0.3em] uppercase hover:bg-teal-dark transition-colors duration-400 disabled:opacity-50"
                    >
                      {processing ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="40 20" /></svg>
                          Processing…
                        </span>
                      ) : (
                        `Pay — €${grandTotal.toLocaleString('en-US', { minimumFractionDigits: 0 })}`
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Order summary sidebar */}
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-28">
              <h2 className="text-[10px] tracking-[0.3em] uppercase text-warm-gray mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-20 shrink-0 overflow-hidden rounded-sm bg-cream-dark">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-serif text-charcoal text-sm">{item.name}</h4>
                        {item.size && (
                          <p className="text-warm-gray text-[10px] tracking-[0.2em] uppercase">Size: {item.size}</p>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <p className="text-charcoal text-sm font-light">{item.price}</p>
                          <span className="text-warm-gray text-xs">× {item.quantity}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center border border-charcoal/15 rounded-sm">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              className="clickable w-6 h-6 flex items-center justify-center text-charcoal/60 hover:text-teal text-xs transition-colors"
                            >
                              −
                            </button>
                            <span className="w-5 h-6 flex items-center justify-center text-charcoal text-[10px] font-medium">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="clickable w-6 h-6 flex items-center justify-center text-charcoal/60 hover:text-teal text-xs transition-colors"
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            className="clickable text-warm-gray hover:text-red-400 transition-colors"
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-cream-dark pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-warm-gray">Subtotal</span>
                  <span className="text-charcoal">€{total.toLocaleString('en-US', { minimumFractionDigits: 0 })}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-warm-gray">Shipping</span>
                  <span className="text-charcoal">{shipping === 0 ? 'Complimentary' : `€${shipping}`}</span>
                </div>
                <div className="flex justify-between text-base pt-3 border-t border-cream-dark mt-2">
                  <span className="text-charcoal tracking-[0.1em] uppercase text-sm">Total</span>
                  <span className="font-serif text-charcoal text-xl">€{grandTotal.toLocaleString('en-US', { minimumFractionDigits: 0 })}</span>
                </div>
              </div>

              {total < 500 && (
                <p className="text-teal text-xs mt-4">
                  Add €{(500 - total).toLocaleString('en-US', { minimumFractionDigits: 0 })} more for complimentary shipping.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Checkout(props) {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm {...props} />
    </Elements>
  );
}