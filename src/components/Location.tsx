import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Train, Car, Clock, Navigation } from 'lucide-react';

const locationFeatures = [
  {
    icon: Train,
    title: '5-Minute Drive',
    description: 'From Sector 148 Metro Station',
  },
  {
    icon: Car,
    title: '5-Minute Drive',
    description: 'From Noida-Greater Noida Expressway',
  },
  {
    icon: Clock,
    title: '45 Minutes',
    description: 'From IGI Airport',
  },
  {
    icon: MapPin,
    title: 'Prime Location',
    description: 'Sector 148, Noida, UP',
  },
];

const Location = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="location" className="section-padding bg-cream">
      <div className="container-custom" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-primary font-semibold tracking-wider uppercase text-sm"
          >
            Find Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title mt-2"
          >
            Our Location
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="section-subtitle"
          >
            Conveniently located yet peacefully secluded
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Location Features */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Full Address Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              className="bg-primary p-6 rounded-xl text-primary-foreground"
            >
              <div className="flex items-start gap-3 mb-3">
                <Navigation className="w-5 h-5 mt-1 shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2">Full Address</h3>
                  <p className="text-primary-foreground/90 text-sm leading-relaxed">
                    Farmhouse no. 01, Khasra no 750,<br />
                    Village Tughalpur, Sector 148,<br />
                    Badauli Bangar, Noida,<br />
                    Uttar Pradesh 201310
                  </p>
                </div>
              </div>
              <p className="text-primary-foreground/70 text-xs mt-3">
                FF5G+74C Moksha Farmvilla, Noida
              </p>
            </motion.div>

            {locationFeatures.map((feature, index) => (
              <motion.div
                key={feature.title + index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="flex items-start gap-4 bg-card p-5 rounded-xl border border-border"
              >
                <div className="p-3 bg-accent rounded-lg shrink-0">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 rounded-2xl overflow-hidden shadow-elegant h-[400px] lg:h-auto"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.0!2d77.4285!3d28.4825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce9e4e7e7e7e7%3A0x1234567890123456!2sSector%20148%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1703073600000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '500px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Moksha Farmvilla Location - Sector 148, Noida"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;
