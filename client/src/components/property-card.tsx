import { Link } from "wouter";
import { Bed, Bath, Maximize, MapPin } from "lucide-react";
import { type Property, formatPriceFull } from "@/data/realtor-data";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
  variant?: "default" | "compact" | "featured";
}

export function PropertyCard({ property, variant = "default" }: PropertyCardProps) {
  const statusColors: Record<string, string> = {
    Active: "bg-green-600 text-white",
    Pending: "bg-amber-500 text-white",
    Sold: "bg-red-600 text-white",
  };

  return (
    <Link href={`/properties/${property.id}`}>
      <div
        className={cn(
          "group cursor-pointer bg-white rounded-sm overflow-hidden transition-all duration-500",
          variant === "featured"
            ? "shadow-lg hover:shadow-xl"
            : "shadow-sm hover:shadow-md border border-border/50"
        )}
      >
        {/* Image */}
        <div className={cn(
          "relative overflow-hidden",
          variant === "featured" ? "h-72" : variant === "compact" ? "h-48" : "h-60"
        )}>
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover property-image-hover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Status Badge */}
          <div className="absolute top-4 left-4">
            <span className={cn(
              "px-3 py-1 text-xs font-semibold tracking-wide uppercase rounded-sm",
              statusColors[property.status]
            )}>
              {property.status}
            </span>
          </div>

          {/* Price */}
          <div className="absolute bottom-4 left-4">
            <span className="text-white text-2xl font-display font-bold drop-shadow-lg">
              {formatPriceFull(property.price)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-display text-lg font-semibold text-primary mb-1 group-hover:text-accent transition-colors duration-300">
            {property.title}
          </h3>
          <div className="flex items-center gap-1.5 text-muted-foreground mb-4">
            <MapPin className="w-3.5 h-3.5 text-accent" />
            <span className="text-sm">
              {property.address}, {property.neighborhood}
            </span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 pt-4 border-t border-border/50">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Bed className="w-4 h-4" />
              <span>{property.beds} Beds</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Bath className="w-4 h-4" />
              <span>{property.baths} Baths</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Maximize className="w-4 h-4" />
              <span>{property.sqft.toLocaleString()} Sqft</span>
            </div>
          </div>

          {variant === "featured" && (
            <div className="mt-3 flex flex-wrap gap-2">
              {property.features.slice(0, 3).map((feature) => (
                <span
                  key={feature}
                  className="text-xs px-2.5 py-1 bg-secondary text-muted-foreground rounded-sm"
                >
                  {feature}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
