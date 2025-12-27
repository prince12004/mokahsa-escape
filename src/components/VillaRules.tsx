import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Clock,
  CreditCard,
  Volume2,
  Cigarette,
  PawPrint,
  Users,
  AlertTriangle,
  Sparkles,
  Shield,
  Home,
  Ban,
} from 'lucide-react';

const rules = [
  {
    icon: Clock,
    title: 'Check-in & Check-out',
    description: 'Check-in: 2 PM | Check-out: 11 AM',
    highlight: true,
  },
  {
    icon: CreditCard,
    title: 'Security Deposit',
    description: '₹3,000 - Refunded within 4-7 working days after property inspection',
  },
  {
    icon: Users,
    title: 'Standard Occupancy',
    description: '2 guests standard | Maximum 3 guests (additional guests need prior approval)',
  },
  {
    icon: Volume2,
    title: 'Noise & Disturbances',
    description: 'Keep noise levels reasonable, especially between 10 PM and 7 AM',
  },
  {
    icon: Cigarette,
    title: 'Smoking Policy',
    description: 'Strictly prohibited inside. Designated outdoor smoking areas available',
  },
  {
    icon: Ban,
    title: 'Chewing Tobacco',
    description: 'Strictly prohibited with no exceptions',
  },
  {
    icon: AlertTriangle,
    title: 'Damages',
    description: 'Guests are responsible for any damages. Charges may apply for repairs',
  },
  {
    icon: Sparkles,
    title: 'Cleanliness',
    description: 'Keep the villa clean. Daily cleaning is compulsory - cooperate with housekeeping',
  },
  {
    icon: Shield,
    title: 'Safety & Security',
    description: 'Lock all doors when leaving. We are not responsible for loss of personal belongings',
  },
  {
    icon: Home,
    title: 'Compliance',
    description: 'Follow local laws. Illegal activities will result in eviction and legal action',
  },
];

const petPolicy = {
  title: 'Pet Friendly Property 🐾',
  subtitle: 'Pets Are Family – And They\'re Welcome Here!',
  deposits: [
    { pets: '1 Pet', amount: '₹10,000 (Refundable)' },
    { pets: '2 Pets', amount: '₹15,000 (Refundable)' },
  ],
  sanitationFees: [
    { type: '1BHK', fee: '₹1,000' },
    { type: '2/3BHK', fee: '₹2,000' },
    { type: '4/5BHK+', fee: '₹3,000' },
  ],
  notes: [
    '🏊 Pets are not allowed in the pool – ₹10,000 care charge applies',
    '🧹 Clean-up is your responsibility',
    '🛠️ Damages will be charged at actuals',
  ],
};

const refundPolicy = [
  'Refunds only available if full payment has been made; partial payments are non-refundable',
  'Refunds will be processed within 7-9 days post cancellation request',
  'Security deposit refunded within 4-7 working days after property inspection',
];

const VillaRules = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section className="section-padding bg-background">
      <div className="container-custom" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-primary font-semibold tracking-wider uppercase text-sm"
          >
            Important Information
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title mt-2"
          >
            Villa Rules
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="section-subtitle"
          >
            Please read and follow these guidelines for a comfortable stay
          </motion.p>
        </div>

        {/* Rules Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-12">
          {rules.map((rule, index) => (
            <motion.div
              key={rule.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.05 * index }}
              className={`p-5 rounded-xl border ${
                rule.highlight
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card border-border hover:border-primary/30'
              } transition-colors`}
            >
              <rule.icon className={`w-6 h-6 mb-3 ${rule.highlight ? 'text-primary-foreground' : 'text-primary'}`} />
              <h3 className={`font-semibold mb-2 ${rule.highlight ? 'text-primary-foreground' : 'text-foreground'}`}>
                {rule.title}
              </h3>
              <p className={`text-sm ${rule.highlight ? 'text-primary-foreground/90' : 'text-muted-foreground'}`}>
                {rule.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Pet Policy & Refund Policy */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Pet Policy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-accent p-8 rounded-2xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <PawPrint className="w-8 h-8 text-primary" />
              <div>
                <h3 className="font-display text-xl font-semibold text-foreground">{petPolicy.title}</h3>
                <p className="text-primary text-sm">{petPolicy.subtitle}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Pet Security Deposit</h4>
                <div className="space-y-1">
                  {petPolicy.deposits.map((item) => (
                    <div key={item.pets} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{item.pets}</span>
                      <span className="font-medium text-foreground">{item.amount}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">Sanitation Fee (One-time)</h4>
                <div className="space-y-1">
                  {petPolicy.sanitationFees.map((item) => (
                    <div key={item.type} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{item.type}</span>
                      <span className="font-medium text-foreground">{item.fee}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <h4 className="font-semibold text-foreground mb-2">Please Note</h4>
                <ul className="space-y-2">
                  {petPolicy.notes.map((note, index) => (
                    <li key={index} className="text-sm text-muted-foreground">{note}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Refund Policy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-card p-8 rounded-2xl border border-border"
          >
            <div className="flex items-center gap-3 mb-6">
              <CreditCard className="w-8 h-8 text-primary" />
              <h3 className="font-display text-xl font-semibold text-foreground">Refund Policy</h3>
            </div>

            <ul className="space-y-4">
              {refundPolicy.map((policy, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold shrink-0">
                    {index + 1}
                  </span>
                  <p className="text-muted-foreground">{policy}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-4 bg-accent rounded-xl">
              <h4 className="font-semibold text-foreground mb-2">🔥 Stay Upgrades Available</h4>
              <p className="text-muted-foreground text-sm">
                Bonfire, BBQ with veg/non-veg snacks available on request. Contact us for custom arrangements!
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VillaRules;
