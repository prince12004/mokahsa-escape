import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Trees,
  Waves,
  BedDouble,
  ChefHat,
  PartyPopper,
  Wifi,
  Shield,
  Car,
  Flower2,
  Wine,
} from "lucide-react";
// import barImg from "../assets/bar.png";

const amenities = [
  {
    icon: Trees,
    title: "Lush Green Garden",
    description: "Sprawling manicured lawns and beautiful landscaping",
  },
  {
    icon: Waves,
    title: "Large Swimming Pool",
    description: "Crystal clear pool for refreshing dips",
  },
  {
    icon: Wine,
    // image: barImg,
    title: "Fully Equipped Bar",
    description: "Stocked bar for memorable evenings",
  },
  {
    icon: BedDouble,
    title: "Three Spacious Bedrooms",
    description: "Luxuriously appointed rooms with premium bedding",
  },
  {
    icon: ChefHat,
    title: "Modern Kitchen",
    description: "Fully equipped kitchen with premium appliances",
  },
  {
    icon: PartyPopper,
    title: "Event & Party Spaces",
    description: "Perfect venues for celebrations and gatherings",
  },
  {
    icon: Wifi,
    title: "High-Speed WiFi",
    description: "Stay connected with seamless connectivity",
  },
  {
    icon: Shield,
    title: "24/7 Security",
    description: "Round-the-clock security for your peace of mind",
  },
  {
    icon: Car,
    title: "Private Parking",
    description: "Ample parking space for multiple vehicles",
  },
  {
    icon: Flower2,
    title: "Private Garden",
    description: "Exclusive garden space for your enjoyment",
  },
];

const Amenities = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="amenities" className="section-padding bg-background">
      <div className="container-custom" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-primary font-semibold tracking-wider uppercase text-sm"
          >
            Premium Features
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title mt-2"
          >
            Our Amenities
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="section-subtitle"
          >
            Everything you need for a perfect stay, thoughtfully curated for
            your comfort
          </motion.p>
        </div>

        {/* Amenities Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {amenities.map((amenity, index) => (
            <motion.div
              key={amenity.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="group bg-card p-6 rounded-xl border border-border hover:border-primary/30 transition-all duration-500 card-hover text-center"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-accent rounded-xl mb-4 group-hover:bg-primary transition-colors duration-300">
                {/* Render image if available, otherwise icon */}
                {amenity.image ? (
                  <img
                    src={amenity.image}
                    alt={amenity.title}
                    className="w-7 h-7 object-cover rounded"
                  />
                ) : (
                  <amenity.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                )}
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                {amenity.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {amenity.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;
