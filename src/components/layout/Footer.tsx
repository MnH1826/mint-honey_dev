
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import logo from "@/assets/logo.png";
import proudlySALogo from "@/assets/proudly-sa-logo.png";
import halaalLogo from "@/assets/icsa_logo.webp";

const quickLinks = [
  { path: "/", label: "Home" },
  { path: "/products", label: "Products" },
  { path: "/bulk-orders", label: "Bulk Orders" },
  { path: "/about", label: "About Us" },
  { path: "/impact", label: "Our Impact" },
  { path: "/careers", label: "Careers" },
  { path: "/brochure", label: "Brochure" },
  { path: "/privacy-policy", label: "Privacy Policy" },
  { path: "/terms-conditions", label: "Terms & Conditions" },
];

const socialLinks = [
  {
    href: "https://www.facebook.com/MintAndHoneySA",
    label: "Follow Mint & Honey on Facebook",
    icon: Facebook,
  },
  {
    href: "https://www.instagram.com/mintandhoney_sa",
    label: "Follow Mint & Honey on Instagram",
    icon: Instagram,
  },
  {
    href: "https://www.linkedin.com/company/mint-honey/posts/?feedView=all",
    label: "Follow Mint & Honey on LinkedIn",
    icon: Linkedin,
  },
];

const products = [
  "Vuma Instant Porridge",
  "Super Cereal (CSB++)",
  "Fortified Maize Meal",
  "Soya Flour",
  "Soya Mince — Chicken, Beef, Oxtail",
];

export const Footer = () => {
  const navigate = useNavigate();

  const handleNavClick = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-auto border-t border-border bg-beige">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => handleNavClick("/")}
              aria-label="Go to homepage"
              className="flex items-center transition-opacity hover:opacity-80"
            >
              <img
                src={logo}
                alt="Mint & Honey Logo"
                className="h-14 w-auto object-contain md:h-16"
              />
            </button>

            <p className="text-sm text-muted-foreground">
              Manufacturer of non-GMO fortified cereals, corn & soya
              products for food manufacturers, NGOs, and feeding
              programmes across Africa.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-background text-muted-foreground transition-colors hover:bg-mint-light hover:text-mint"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            {/* Certification logos */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <img
                src={proudlySALogo}
                alt="Proudly South African Member"
                className="h-16 w-auto object-contain"
              />

              <img
                src={halaalLogo}
                alt="Halaal Certified — HT 2076"
                className="h-20 w-auto object-contain"
              />
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">
              Quick Links
            </h4>

            <ul className="space-y-2 text-sm">
              {quickLinks.map(({ path, label }) => (
                <li key={path}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(path)}
                    className="text-left text-muted-foreground transition-colors hover:text-mint"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">
              Our Products
            </h4>

            <ul className="space-y-2 text-sm text-muted-foreground">
              {products.map((product) => (
                <li key={product}>{product}</li>
              ))}
            </ul>

            <Button
              variant="mint"
              size="sm"
              className="mt-2"
              onClick={() => handleNavClick("/products")}
            >
              View All Products
              <ArrowRight className="ml-2 h-3 w-3" />
            </Button>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">
              Contact
            </h4>

            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-mint" />
                <span>
                  30 Charles Matthews Street, Atlantis Industrial,
                  Western Cape, South Africa, 7349
                </span>
              </li>

              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 flex-shrink-0 text-mint" />
                <a
                  href="tel:+27218790592"
                  className="transition-colors hover:text-mint"
                >
                  +27 21 879 0592
                </a>
              </li>

              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 flex-shrink-0 text-mint" />
                <a
                  href="mailto:info@mintandhoney.co.za"
                  className="transition-colors hover:text-mint"
                >
                  info@mintandhoney.co.za
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row">
          <p>
            Copyright © {new Date().getFullYear()}, Mint And Honey
            (Pty) Ltd. All rights reserved.
          </p>

          <p>
            Website crafted by{" "}
            <a
              href="https://dynamicgenholdings.co.za/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative font-medium text-foreground transition-all duration-300 hover:text-mint after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-honey after:transition-all after:duration-300 hover:after:w-full"
            >
              DynamicGen Holdings
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
