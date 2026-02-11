import { Layout } from "@/components/layout";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Bed,
  Bath,
  Maximize,
  Calendar,
  Car,
  Layers,
  MapPin,
  Share2,
  Heart,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react";
import {
  getPropertyById,
  formatPriceFull,
  realtorInfo,
  images,
  properties,
} from "@/data/realtor-data";
import { PropertyCard } from "@/components/property-card";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function PropertyDetail() {
  const [, params] = useRoute("/properties/:id");
  const property = params?.id ? getPropertyById(params.id) : undefined;
  const [activeImage, setActiveImage] = useState(0);
  const [saved, setSaved] = useState(false);

  if (!property) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-display font-bold mb-4">Property Not Found</h1>
            <p className="text-muted-foreground mb-6">This listing may no longer be available.</p>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-sm text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Properties
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const similar = properties
    .filter((p) => p.id !== property.id && p.neighborhood === property.neighborhood)
    .slice(0, 3);

  const statusColors: Record<string, string> = {
    Active: "bg-green-600 text-white",
    Pending: "bg-amber-500 text-white",
    Sold: "bg-red-600 text-white",
  };

  return (
    <Layout>
      {/* Back Navigation */}
      <div className="bg-secondary/50 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Properties
          </Link>
        </div>
      </div>

      {/* Image Gallery */}
      <section className="bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Main Image */}
            <div className="lg:col-span-2 aspect-[16/10] rounded-sm overflow-hidden">
              <img
                src={property.images[activeImage]}
                alt={property.title}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Thumbnails */}
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
              {property.images.slice(0, 4).map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    "aspect-[16/10] rounded-sm overflow-hidden border-2 transition-all duration-200",
                    activeImage === i ? "border-accent" : "border-transparent opacity-70 hover:opacity-100"
                  )}
                >
                  <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Property Info */}
      <section className="py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className={cn("px-3 py-1 text-xs font-semibold tracking-wide uppercase rounded-sm", statusColors[property.status])}>
                        {property.status}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        MLS# {property.mlsNumber}
                      </span>
                    </div>
                    <h1 className="text-3xl lg:text-4xl font-display font-bold mb-2">
                      {property.title}
                    </h1>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <MapPin className="w-4 h-4 text-accent" />
                      <span>
                        {property.address}, {property.neighborhood}, {property.city}, {property.state} {property.zip}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSaved(!saved)}
                      className={cn(
                        "p-2.5 rounded-sm border transition-colors",
                        saved ? "bg-red-50 border-red-200 text-red-500" : "border-border text-muted-foreground hover:text-primary"
                      )}
                    >
                      <Heart className={cn("w-5 h-5", saved && "fill-current")} />
                    </button>
                    <button className="p-2.5 rounded-sm border border-border text-muted-foreground hover:text-primary transition-colors">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <span className="text-4xl font-display font-bold text-primary">
                    {formatPriceFull(property.price)}
                  </span>
                  <span className="text-muted-foreground ml-3">
                    ${property.pricePerSqft}/sqft
                  </span>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10 p-6 bg-secondary/50 rounded-sm">
                  <div className="text-center">
                    <Bed className="w-5 h-5 mx-auto mb-1 text-accent" />
                    <div className="font-semibold">{property.beds}</div>
                    <div className="text-xs text-muted-foreground">Beds</div>
                  </div>
                  <div className="text-center">
                    <Bath className="w-5 h-5 mx-auto mb-1 text-accent" />
                    <div className="font-semibold">{property.baths}{property.halfBaths > 0 ? `.${property.halfBaths}` : ''}</div>
                    <div className="text-xs text-muted-foreground">Baths</div>
                  </div>
                  <div className="text-center">
                    <Maximize className="w-5 h-5 mx-auto mb-1 text-accent" />
                    <div className="font-semibold">{property.sqft.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">Sqft</div>
                  </div>
                  <div className="text-center">
                    <Car className="w-5 h-5 mx-auto mb-1 text-accent" />
                    <div className="font-semibold">{property.garage}</div>
                    <div className="text-xs text-muted-foreground">Garage</div>
                  </div>
                  <div className="text-center">
                    <Layers className="w-5 h-5 mx-auto mb-1 text-accent" />
                    <div className="font-semibold">{property.stories}</div>
                    <div className="text-xs text-muted-foreground">Stories</div>
                  </div>
                  <div className="text-center">
                    <Calendar className="w-5 h-5 mx-auto mb-1 text-accent" />
                    <div className="font-semibold">{property.yearBuilt}</div>
                    <div className="text-xs text-muted-foreground">Built</div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-10">
                  <h2 className="text-2xl font-display font-bold mb-4">About This Property</h2>
                  <div className="elegant-divider mb-6" />
                  <p className="text-muted-foreground leading-relaxed">{property.description}</p>
                </div>

                {/* Features */}
                <div className="mb-10">
                  <h2 className="text-2xl font-display font-bold mb-4">Features & Amenities</h2>
                  <div className="elegant-divider mb-6" />
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {property.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 py-2 px-3 bg-secondary/50 rounded-sm text-sm"
                      >
                        <div className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Property Details */}
                <div className="mb-10">
                  <h2 className="text-2xl font-display font-bold mb-4">Property Details</h2>
                  <div className="elegant-divider mb-6" />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex justify-between py-3 border-b border-border/50">
                      <span className="text-muted-foreground text-sm">Property Type</span>
                      <span className="font-medium text-sm">{property.type}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-border/50">
                      <span className="text-muted-foreground text-sm">Lot Size</span>
                      <span className="font-medium text-sm">{property.lotSize}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-border/50">
                      <span className="text-muted-foreground text-sm">Year Built</span>
                      <span className="font-medium text-sm">{property.yearBuilt}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-border/50">
                      <span className="text-muted-foreground text-sm">MLS Number</span>
                      <span className="font-medium text-sm">{property.mlsNumber}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-border/50">
                      <span className="text-muted-foreground text-sm">Days on Market</span>
                      <span className="font-medium text-sm">{property.daysOnMarket || "Just Listed"}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-border/50">
                      <span className="text-muted-foreground text-sm">Price/Sqft</span>
                      <span className="font-medium text-sm">${property.pricePerSqft}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar - Agent Contact */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-white border border-border/50 rounded-sm p-6 shadow-sm mb-6"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src={images.agent}
                      alt={realtorInfo.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold">{realtorInfo.name}</h3>
                      <p className="text-xs text-muted-foreground">{realtorInfo.license}</p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <a
                      href={`tel:${realtorInfo.phone}`}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-white text-sm font-semibold rounded-sm hover:bg-primary/90 transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      {realtorInfo.phone}
                    </a>
                    <a
                      href={`mailto:${realtorInfo.email}`}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-primary text-primary text-sm font-semibold rounded-sm hover:bg-primary hover:text-white transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      Email Agent
                    </a>
                  </div>

                  <Link
                    href={`/contact?property=${property.id}`}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-accent text-white text-sm font-semibold rounded-sm hover:bg-accent/90 transition-colors"
                  >
                    Inquire About This Property
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>

                {/* Schedule Tour Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-primary text-white p-6 rounded-sm"
                >
                  <h3 className="font-display text-lg font-bold mb-2">Schedule a Tour</h3>
                  <p className="text-sm text-white/70 mb-4">
                    See this property in person. I'll arrange a private showing at your convenience.
                  </p>
                  <Link
                    href={`/contact?property=${property.id}`}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-accent text-white text-sm font-semibold rounded-sm hover:bg-accent/90 transition-colors"
                  >
                    Request Tour
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Similar Properties */}
      {similar.length > 0 && (
        <section className="py-16 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-display font-bold mb-8">
              More in {property.neighborhood}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {similar.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}
