import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Leaf, Heart, Star, Shield, Users, Camera } from 'lucide-react';
import galleryGarden from '../assets/sec1.png';

const features = [
  {
    icon: Leaf,
    title: "Nature's Embrace",
    description: '2000 sq yards of lush greenery',
  },
  {
    icon: Heart,
    title: 'Warm Hospitality',
    description: 'Personalized service that feels like home',
  },
  {
    icon: Users,
    title: '100+ Guests',
    description: 'Perfect for weddings & large events',
  },
  {
    icon: Camera,
    title: 'Insta-Worthy',
    description: 'Picture-perfect backdrops everywhere',
  },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="about" className="section-padding bg-cream">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={galleryGarden}
                alt="Beautiful garden at Moksha Farmvilla"
                className="w-full h-[500px] object-cover"
              />
              {/* Accent Border */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-4 border-primary rounded-2xl -z-10" />
            </div>
            
            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-elegant"
            >
              <div className="text-4xl font-display font-bold text-primary">2000</div>
              <div className="text-muted-foreground">Sq. Yards</div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-primary font-semibold tracking-wider uppercase text-sm">
              Welcome to Moksha
            </span>
            <h2 className="section-title mt-2">
              Your Perfect Getaway in Noida
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Nestled in the heart of Sector 148, Noida, <strong>Moksha Farmvilla</strong> is a serene escape 
              that offers the ideal blend of comfort, luxury, and aesthetics. Just a <strong>5-minute drive</strong> from 
              the Sector 148 Metro Station and the expressway, this property combines the best of both 
              worlds—easy access to the city while providing a peaceful, green retreat.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              The villa boasts <strong>three beautifully designed bedrooms</strong>, each thoughtfully crafted with 
              warm lighting to create a cozy and inviting atmosphere. During the day, the rooms are 
              flooded with natural sunlight, perfect for those Instagram-worthy moments. At night, 
              the lighting transforms the space into a magical sanctuary.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              The heart of Moksha Farmvilla is its stunning outdoor space—an expansive, lush garden 
              with a <strong>centrally located swimming pool</strong> surrounded by rich greenery and aqua blue interiors 
              providing a refreshing and vibrant atmosphere.
            </p>

            {/* Feature Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="p-3 bg-accent rounded-lg">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
