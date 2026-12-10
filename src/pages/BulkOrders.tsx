
import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Package,
  FileText,
  Phone,
  ArrowRight,
  CheckCircle,
  X,
  ChevronDown,
  ChevronUp,
  Search,
  ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { products } from "@/lib/products";
import emailjs from "@emailjs/browser";

const benefits = [
  "Competitive pricing for large orders",
  "Customizable packaging options",
  "Dedicated account management",
  "Priority delivery scheduling",
  "Nutritional documentation provided",
  "Quality certificates included",
];

const BulkOrders = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [showProductDropdown, setShowProductDropdown] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const formRef = useRef<HTMLFormElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Preselect a product when navigating from the Products page.
  useEffect(() => {
    const productId = location.state?.selectedProduct;

    if (!productId) return;

    const product = products.find((item) => item.id === productId);

    if (product) {
      setSelectedProducts((previous) =>
        previous.includes(product.shortName)
          ? previous
          : [...previous, product.shortName]
      );
    }
  }, [location.state]);

  // Close the product dropdown when clicking outside.
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowProductDropdown(false);
        setSearchTerm("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const toggleProduct = (productName: string) => {
    setSelectedProducts((previous) =>
      previous.includes(productName)
        ? previous.filter((product) => product !== productName)
        : [...previous, productName]
    );
  };

  const removeProduct = (productName: string) => {
    setSelectedProducts((previous) =>
      previous.filter((product) => product !== productName)
    );
  };

  const filteredProducts = products.filter((product) =>
    product.shortName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formRef.current) return;

    setIsSubmitting(true);

    try {
      const formData = new FormData(formRef.current);

      const data = {
        name: formData.get("name") as string,
        organization: formData.get("organization") as string,
        email: formData.get("email") as string,
        phone: formData.get("phone") as string,
        type: formData.get("type") as string,
        products:
          selectedProducts.length > 0
            ? selectedProducts.join(", ")
            : "Not specified",
        quantity:
          (formData.get("quantity") as string) || "Not specified",
        message: (formData.get("message") as string) || "",
        date: new Date().toLocaleDateString("en-ZA", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
        time: new Date().toLocaleTimeString("en-ZA", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }),
      };

      const result = await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_BULK_TEAM_TEMPLATE,
        data,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      if (result.status === 200) {
        setSubmitted(true);
        formRef.current.reset();
        setSelectedProducts([]);
        setShowProductDropdown(false);
        setSearchTerm("");
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Email error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Compact page introduction */}
      <section className="border-b border-border bg-background">
        <div className="container mx-auto px-4 pb-8 pt-28 sm:pb-10 sm:pt-32">
          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-honey" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Mint & Honey Nourish
              </span>
            </div>

            <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Bulk & Institutional Orders
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Partner with us to provide nutritious food solutions for
              your organization, school or feeding programme. Let's
              discuss your product requirements and supply needs.
            </p>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="container mx-auto px-4 py-10 sm:py-14">
        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">

          {/* Information section */}
          <div className="space-y-7">
            <div>
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-mint-dark">
                Working together
              </span>

              <h2 className="mt-3 font-display text-2xl font-semibold leading-tight text-foreground sm:text-3xl">
                Why Choose Mint & Honey for Bulk Orders?
              </h2>

              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                We work with organizations and institutions looking
                for food products and supply solutions that meet
                their requirements.
              </p>
            </div>

            {/* Benefits */}
            <div className="grid gap-3 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                  <span className="text-sm leading-5 text-foreground">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            {/* Minimum order quantities */}
            <div className="border border-border bg-card p-5 sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <Package className="h-5 w-5 text-mint" />
                <h3 className="font-display text-lg font-semibold text-foreground">
                  Minimum Order Quantities
                </h3>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
                  <span className="text-muted-foreground">
                    Schools & NGOs
                  </span>
                  <span className="font-medium text-foreground">
                    100kg per product
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
                  <span className="text-muted-foreground">
                    Feeding Schemes
                  </span>
                  <span className="font-medium text-foreground">
                    250kg per product
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">
                    Institutional Buyers
                  </span>
                  <span className="font-medium text-foreground">
                    500kg per product
                  </span>
                </div>
              </div>
            </div>

            {/* Product range */}
            <div className="border border-border bg-card p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  Our Product Range
                </h3>

                <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                  {products.length} Products
                </span>
              </div>

              <div className="divide-y divide-border">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <span className="text-sm font-medium text-foreground">
                      {product.shortName}
                    </span>

                    <span className="shrink-0 text-xs text-muted-foreground">
                      {product.weight || "Various sizes"}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                to="/products"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mint-dark transition-colors hover:text-foreground"
              >
                Explore all products
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Brochure */}
            <div className="border border-mint/20 bg-mint-light/40 p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-white">
                  <FileText className="h-5 w-5 text-mint-dark" />
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Product Brochure
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Download our product brochure with nutritional
                    information, ingredient lists and packaging
                    specifications.
                  </p>

                  <Button
                    type="button"
                    onClick={() =>
                      window.open(
                        "/brochure/brochures.pdf",
                        "_blank",
                        "noopener,noreferrer"
                      )
                    }
                    className="mt-4 gap-2 rounded-none bg-mint text-white shadow-sm transition-colors hover:bg-mint-dark"
                  >
                    <FileText className="h-4 w-4" />
                    Download Brochure
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry form */}
          <div className="border border-border bg-card p-5 sm:p-8">
            <div className="mb-7 border-b border-border pb-6">
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-mint-dark">
                Get in touch
              </span>

              <h2 className="mt-3 font-display text-2xl font-semibold text-foreground sm:text-3xl">
                Request a Bulk Quote
              </h2>

              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Tell us about your organization and requirements.
                Our team will review your enquiry and get back to you.
              </p>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-mint-light">
                  <CheckCircle className="h-8 w-8 text-mint" />
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    Enquiry Sent!
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Our bulk sales team will contact you within 24 hours.
                  </p>
                </div>

                <Button
                  variant="mint"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 rounded-none"
                >
                  Send Another Enquiry
                </Button>
              </div>
            ) : (
              <form
                ref={formRef}
                className="space-y-5"
                onSubmit={handleSubmit}
              >
                {/* Contact details */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Contact Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Your full name"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="organization">Organization *</Label>
                    <Input
                      id="organization"
                      name="organization"
                      placeholder="Company or organization"
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="email@example.com"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+27 21 879 0592"
                      required
                    />
                  </div>
                </div>

                {/* Organization type */}
                <div className="space-y-2">
                  <Label htmlFor="type">Organization Type *</Label>

                  <select
                    id="type"
                    name="type"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    required
                  >
                    <option value="">Select type...</option>
                    <option value="School / Educational Institution">
                      School / Educational Institution
                    </option>
                    <option value="NGO / Non-profit">
                      NGO / Non-profit
                    </option>
                    <option value="Feeding Scheme">
                      Feeding Scheme
                    </option>
                    <option value="Healthcare Facility">
                      Healthcare Facility
                    </option>
                    <option value="Government Department">
                      Government Department
                    </option>
                    <option value="Private Business">
                      Private Business
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Product selection */}
                <div className="space-y-3" ref={dropdownRef}>
                  <Label>Products of Interest</Label>

                  <div className="min-h-16 border border-border bg-background p-3">
                    {selectedProducts.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {selectedProducts.map((name) => (
                          <span
                            key={name}
                            className="inline-flex items-center gap-1 rounded-full bg-mint-light px-3 py-1.5 text-xs font-medium text-mint-dark"
                          >
                            {name}

                            <button
                              type="button"
                              onClick={() => removeProduct(name)}
                              className="ml-1 rounded-full p-0.5 transition-colors hover:bg-mint/20"
                              aria-label={`Remove ${name}`}
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="py-2 text-sm text-muted-foreground">
                        No products selected yet.
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowProductDropdown((previous) => !previous)}
                    className="flex w-full items-center justify-between border border-dashed border-mint bg-mint-light/30 px-4 py-3 text-sm font-medium text-mint-dark transition-colors hover:bg-mint-light/50"
                    aria-expanded={showProductDropdown}
                  >
                    <span className="flex items-center gap-2">
                      <Package className="h-4 w-4" />
                      {showProductDropdown
                        ? "Close product selection"
                        : "Select Products"}
                    </span>

                    {showProductDropdown ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>

                  {showProductDropdown && (
                    <div className="overflow-hidden border border-border bg-card shadow-lg">
                      {/* Search */}
                      <div className="relative border-b border-border p-3">
                        <Search className="absolute left-6 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                        <Input
                          type="text"
                          placeholder="Search products..."
                          value={searchTerm}
                          onChange={(event) =>
                            setSearchTerm(event.target.value)
                          }
                          className="pl-9"
                        />
                      </div>

                      {/* Product list */}
                      <div className="max-h-60 overflow-y-auto p-2">
                        {filteredProducts.length > 0 ? (
                          <div className="grid gap-1 sm:grid-cols-2">
                            {filteredProducts.map((product) => {
                              const isSelected = selectedProducts.includes(
                                product.shortName
                              );

                              return (
                                <label
                                  key={product.id}
                                  className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted ${
                                    isSelected ? "bg-mint-light/50" : ""
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={isSelected}
                                    onChange={() =>
                                      toggleProduct(product.shortName)
                                    }
                                    className="h-4 w-4 rounded border-border accent-mint focus:ring-mint"
                                  />

                                  <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium text-foreground">
                                      {product.shortName}
                                    </p>

                                    <p className="text-xs text-muted-foreground">
                                      {product.weight || "Various sizes"}
                                    </p>
                                  </div>

                                  {isSelected && (
                                    <CheckCircle className="h-4 w-4 shrink-0 text-mint" />
                                  )}
                                </label>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="py-8 text-center text-sm text-muted-foreground">
                            No products found matching "{searchTerm}"
                          </div>
                        )}
                      </div>

                      {/* Dropdown footer */}
                      <div className="flex items-center justify-between gap-3 border-t border-border bg-muted/30 px-4 py-3">
                        <span className="text-xs text-muted-foreground">
                          {selectedProducts.length} product
                          {selectedProducts.length !== 1 ? "s" : ""} selected
                        </span>

                        <div className="flex gap-2">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedProducts([]);
                              setSearchTerm("");
                              setShowProductDropdown(false);
                            }}
                          >
                            Clear All
                          </Button>

                          <Button
                            type="button"
                            variant="mint"
                            size="sm"
                            onClick={() => {
                              setShowProductDropdown(false);
                              setSearchTerm("");
                            }}
                          >
                            Done
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  <p className="text-xs text-muted-foreground">
                    {selectedProducts.length > 0
                      ? `${selectedProducts.length} product${
                          selectedProducts.length > 1 ? "s" : ""
                        } selected for your quote`
                      : "Select one or more products you're interested in."}
                  </p>
                </div>

                {/* Quantity */}
                <div className="space-y-2">
                  <Label htmlFor="quantity">
                    Estimated Monthly Quantity
                  </Label>

                  <Input
                    id="quantity"
                    name="quantity"
                    placeholder="e.g., 500kg per month"
                  />
                </div>

                {/* Additional details */}
                <div className="space-y-2">
                  <Label htmlFor="message">Additional Details</Label>

                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your requirements, delivery location, timeline, etc."
                    rows={4}
                  />
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  className="w-full gap-2 rounded-none bg-mint py-6 text-xs font-semibold uppercase tracking-wider text-white hover:bg-mint-dark"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Inquiry"}
                  <ArrowRight className="h-4 w-4" />
                </Button>

                <p className="text-center text-[10px] leading-5 text-muted-foreground">
                  By submitting this form, you are requesting that our
                  team contact you about your bulk order enquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Direct contact section */}
      <section className="bg-muted/40">
        <div className="container mx-auto px-4 py-12 sm:py-16">
          <div className="border border-honey/30 bg-honey-light/40 px-6 py-10 text-center sm:px-10">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-white">
              <Phone className="h-5 w-5 text-honey-dark" />
            </div>

            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-honey-dark">
              Direct enquiries
            </span>

            <h2 className="mt-3 font-display text-2xl font-semibold text-foreground sm:text-3xl">
              Prefer to Talk Directly?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
              Our bulk sales team is available Monday to Friday,
              8am - 5pm SAST.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button
                onClick={() =>
                  (window.location.href = "tel:+27218790592")
                }
                className="rounded-none bg-honey px-6 text-white hover:bg-honey-dark"
              >
                <Phone className="mr-2 h-4 w-4" />
                Call +27 21 879 0592
              </Button>

              <Button
                onClick={() => navigate("/contact")}
                variant="outline"
                className="rounded-none border-honey text-honey-dark hover:bg-honey-light"
              >
                Contact Us
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default BulkOrders;
