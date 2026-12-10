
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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleNavClick = useCallback(
    (path: string) => {
      setIsMobileMenuOpen(false);

      if (location.pathname === path) {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }
    },
    [location.pathname]
  );

  const toggleMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  // Transparent at the top of every page.
  const isAtTop = !isScrolled && !isMobileMenuOpen;

  // Only the homepage has a dark hero behind the navigation.
  const useLightNavigation = isHome && isAtTop;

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
        <div className="flex h-20 items-center justify-between">
          {/* Brand */}
          <Link
            to="/"
            onClick={() => handleNavClick("/")}
            aria-label="Mint & Honey homepage"
            className="flex shrink-0 items-center transition-opacity hover:opacity-85"
          >
            <span className="rounded-lg bg-white px-2 py-1">
              <img
                src={logo}
                alt="Mint & Honey"
                className="h-12 w-auto object-contain md:h-14"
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
              "h-11 w-11 rounded-full hover:bg-muted lg:hidden",
              useLightNavigation
                ? "text-white hover:bg-white/10"
                : "text-foreground"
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
            className="border-t border-border/70 bg-background py-5 lg:hidden"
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
                      "rounded-lg px-4 py-3.5 text-sm font-medium transition-colors",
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
