
import { useState, useEffect, useCallback, memo } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About Us" },
  { path: "/impact", label: "Our Impact" },
  { path: "/products", label: "Products" },
  { path: "/bulk-orders", label: "Bulk Orders" },
  { path: "/careers", label: "Careers" },
  { path: "/contact", label: "Contact" },
];

export const Header = memo(() => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/";
  const isAtTop = !isScrolled && !isMobileMenuOpen;
  const useLightNavigation = isHome && isAtTop;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleNavClick = useCallback(
    (path: string) => {
      setIsMobileMenuOpen(false);

      if (location.pathname === path) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [location.pathname]
  );

  const toggleMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full transition-all duration-300",
        isAtTop
          ? "border-b border-transparent bg-transparent shadow-none"
          : "border-b border-border/70 bg-background/95 shadow-sm backdrop-blur-xl"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-[76px] items-center justify-between sm:h-20">
          {/* Brand */}
          <Link
            to="/"
            onClick={() => handleNavClick("/")}
            aria-label="Mint & Honey homepage"
            className="flex shrink-0 items-center transition-opacity hover:opacity-85"
          >
            <span className="inline-flex items-center rounded-lg bg-white px-2 py-1 sm:px-2.5">
              <img
                src={logo}
                alt="Mint & Honey"
                className="h-9 w-auto max-w-[190px] object-contain sm:h-12 sm:max-w-none md:h-14"
                loading="eager"
              />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => handleNavClick(link.path)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-200",
                    useLightNavigation
                      ? isActive
                        ? "bg-white/15 text-white"
                        : "text-white/85 hover:bg-white/10 hover:text-white"
                      : isActive
                        ? "bg-mint-light text-mint-dark"
                        : "text-foreground/75 hover:bg-muted hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-10 w-10 shrink-0 rounded-full lg:hidden",
              useLightNavigation
                ? "text-white hover:bg-white/10"
                : "text-foreground hover:bg-muted"
            )}
            onClick={toggleMenu}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav
            id="mobile-navigation"
            className="border-t border-border/70 bg-background py-4 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;

                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => handleNavClick(link.path)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-mint-light text-mint-dark"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
});

Header.displayName = "Header";
