import {
  Heart,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";
import logonew from "../assets/logonew.png";

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#amenities", label: "Amenities" },
  { href: "#gallery", label: "Gallery" },
  { href: "#location", label: "Location" },
  { href: "#contact", label: "Contact" },
];

const WHATSAPP_NUMBER = "918178054145";

// Client Social Links
const socialLinks = [
  {
    href: "https://www.instagram.com/mokshafarmvilla?igsh=eGsyemg4OTJvM3di&utm_source=qr",
    label: "Instagram",
    icon: Instagram,
  },
  {
    href: "https://www.facebook.com/share/17f9HsUPTq/?mibextid=wwXIfr",
    label: "Facebook",
    icon: Facebook,
  },
  {
    href: "https://x.com/mokshafarmvilla?s=21",
    label: "X",
    icon: Twitter,
  },
  {
    href: "https://www.threads.com/@mokshafarmvilla?igshid=NTc4MTIwNjQ2YQ==",
    label: "Threads",
    icon: MessageCircle, // Threads icon alternative
  },
];

const Footer = () => {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-primary-foreground/80">
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img
                src={logonew}
                alt="Moksha Farmvilla"
                className="w-15 h-14"
              />
            </div>

            <p className="text-primary-foreground/70 leading-relaxed mb-4 max-w-md">
              Where serenity meets nature 🍃 Escape • Unwind • Feel the bliss ✨
              Your perfect getaway in the lap of nature 🌾
            </p>

            <p className="text-primary-foreground/70 leading-relaxed mb-6 max-w-md">
              Experience bliss at Moksha Farmvilla. Fresh air, open skies &
              peaceful living. Where every sunrise feels like a new beginning ☀️
            </p>

            <div className="flex items-start gap-2 text-primary-foreground/60 text-sm">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
              <span>
                Farmhouse no. 01, Khasra no 750, Village Tughalpur,
                <br />
                Sector 148, Noida, Uttar Pradesh 201310
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-primary-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Social */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-4">
              Contact
            </h4>

            <ul className="space-y-4 mb-6">
              <li>
                <a
                  href="tel:+918178054145"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  +91 8178054145
                </a>
              </li>

              <li>
                <a
                  href="mailto:mokshafarmvilla@gmail.com"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  mokshafarmvilla@gmail.com
                </a>
              </li>

              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    "Hello! I would like to book Moksha Farmvilla."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>
              </li>
            </ul>

            {/* Social Icons */}
            <h4 className="font-semibold text-primary-foreground mb-3">
              Follow Us
            </h4>

            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-primary-foreground/70 hover:text-primary transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Moksha Farmvilla. All rights reserved.
          </p>

          <p className="text-primary-foreground/60 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-primary fill-primary" /> in
            Noida
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
