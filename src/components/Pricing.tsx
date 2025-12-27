import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Check,
  MessageCircle,
  Sparkles,
  Users,
  Sun,
  Calendar,
} from "lucide-react";

const WHATSAPP_NUMBER = "918178054145"; // Replace with actual number

const packages = [
  {
    name: "Day Stay",
    price: "₹15,000",
    period: "10 AM - 6 PM",
    icon: Sun,
    features: [
      "Full property access",
      "Swimming pool use",
      "Garden access",
      "Complimentary parking",
      "Basic kitchen access",
    ],
    popular: false,
  },
  {
    name: "Overnight Stay",
    price: "₹25,000",
    period: "per night",
    icon: Sparkles,
    features: [
      "Everything in Day Stay",
      "All 3 bedrooms",
      "Full kitchen access",
      "Bar facilities",
      "Breakfast included",
      "24/7 security",
    ],
    popular: true,
  },
  {
    name: "Weekend Getaway",
    price: "₹45,000",
    period: "Fri-Sun",
    icon: Calendar,
    features: [
      "Everything in Overnight",
      "2 nights accommodation",
      "Welcome refreshments",
      "BBQ setup available",
      "Event space access",
      "Complimentary decorations",
    ],
    popular: false,
  },
];

const eventCapacity = {
  title: "Perfect for Events",
  subtitle: "Host up to 100+ guests",
  events: [
    "Weddings & Engagements",
    "Birthday Parties",
    "Corporate Retreats",
    "Fashion & Photo Shoots",
    "Pool Parties",
    "Family Gatherings",
  ],
};

const Pricing = () => {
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
            Packages
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title mt-2"
          >
            Pricing & Packages
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="section-subtitle"
          >
            Flexible options to suit your needs
          </motion.p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className={`relative bg-card rounded-2xl border ${
                pkg.popular ? "border-primary shadow-glow" : "border-border"
              } overflow-hidden card-hover`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute top-0 right-0">
                  <div className="bg-primary text-primary-foreground px-4 py-1 text-sm font-medium flex items-center gap-1">
                    <Sparkles className="w-4 h-4" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-8">
                {/* Icon */}
                <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4">
                  <pkg.icon className="w-6 h-6 text-primary" />
                </div>

                {/* Package Name */}
                <h3 className="font-display text-2xl font-semibold text-foreground mb-2">
                  {pkg.name}
                </h3>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-4xl font-bold text-primary">
                    {pkg.price}
                  </span>
                  <span className="text-muted-foreground ml-2">
                    / {pkg.period}
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hello! I'm interested in the ${pkg.name} package at Moksha Farmvilla.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all duration-300 ${
                    pkg.popular ? "btn-primary" : "btn-outline"
                  }`}
                >
                  <MessageCircle className="w-5 h-5" />
                  Book Your Stay
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Event Capacity Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-primary rounded-2xl p-8 md:p-12 text-center"
        >
          <Users className="w-12 h-12 text-primary-foreground mx-auto mb-4" />
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-primary-foreground mb-2">
            {eventCapacity.title}
          </h3>
          <p className="text-primary-foreground/80 text-lg mb-8">
            {eventCapacity.subtitle}
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {eventCapacity.events.map((event) => (
              <span
                key={event}
                className="px-4 py-2 bg-primary-foreground/20 text-primary-foreground rounded-full text-sm font-medium"
              >
                {event}
              </span>
            ))}
          </div>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "Hello! I would like to inquire about hosting an event at Moksha Farmvilla."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-primary-foreground text-primary rounded-lg font-semibold hover:bg-primary-foreground/90 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Inquire for Events
          </a>
        </motion.div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center text-muted-foreground mt-8"
        >
          * Prices may vary during peak seasons and festivals. Contact us for
          custom packages and group bookings.
        </motion.p>
      </div>
    </section>
  );
};

export default Pricing;
