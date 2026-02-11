import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PropertyCard } from "@/components/property-card";
import { properties, getNeighborhoodNames, getPropertyTypes } from "@/data/realtor-data";
import { cn } from "@/lib/utils";

type StatusFilter = "All" | "Active" | "Pending" | "Sold";
type SortOption = "price-desc" | "price-asc" | "newest" | "sqft";

export default function Properties() {
  const [search, setSearch] = useState("");
  const [selectedNeighborhood, setSelectedNeighborhood] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>("All");
  const [sortBy, setSortBy] = useState<SortOption>("price-desc");
  const [showFilters, setShowFilters] = useState(false);

  const neighborhoodOptions = ["All", ...getNeighborhoodNames()];
  const typeOptions = ["All", ...getPropertyTypes()];
  const statusOptions: StatusFilter[] = ["All", "Active", "Pending", "Sold"];

  const filtered = useMemo(() => {
    let result = [...properties];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.address.toLowerCase().includes(q) ||
          p.neighborhood.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q)
      );
    }

    if (selectedNeighborhood !== "All") {
      result = result.filter((p) => p.neighborhood === selectedNeighborhood);
    }

    if (selectedType !== "All") {
      result = result.filter((p) => p.type === selectedType);
    }

    if (selectedStatus !== "All") {
      result = result.filter((p) => p.status === selectedStatus);
    }

    switch (sortBy) {
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "newest":
        result.sort((a, b) => a.daysOnMarket - b.daysOnMarket);
        break;
      case "sqft":
        result.sort((a, b) => b.sqft - a.sqft);
        break;
    }

    return result;
  }, [search, selectedNeighborhood, selectedType, selectedStatus, sortBy]);

  const hasActiveFilters =
    selectedNeighborhood !== "All" || selectedType !== "All" || selectedStatus !== "All" || search !== "";

  function clearFilters() {
    setSearch("");
    setSelectedNeighborhood("All");
    setSelectedType("All");
    setSelectedStatus("All");
  }

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="bg-primary py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm tracking-[0.3em] uppercase text-accent mb-3">
              Our Portfolio
            </p>
            <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4 text-white">
              Properties
            </h1>
            <div className="elegant-divider mx-auto mb-4" />
            <p className="text-white/70 max-w-xl mx-auto">
              Explore our curated collection of luxury homes across San Diego's premier communities
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="sticky top-[64px] z-30 bg-white border-b border-border/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by address, neighborhood..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-border rounded-sm text-sm bg-white focus:border-accent"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "px-4 py-2.5 border rounded-sm text-sm font-medium flex items-center gap-2 transition-colors",
                showFilters
                  ? "bg-primary text-white border-primary"
                  : "border-border text-muted-foreground hover:border-primary hover:text-primary"
              )}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {hasActiveFilters && (
                <span className="w-2 h-2 bg-accent rounded-full" />
              )}
            </button>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-4 py-2.5 border border-border rounded-sm text-sm bg-white text-muted-foreground focus:border-accent"
            >
              <option value="price-desc">Price: High to Low</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="newest">Newest First</option>
              <option value="sqft">Largest First</option>
            </select>
          </div>

          {/* Expandable Filter Bar */}
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="pt-4 mt-4 border-t border-border/50"
            >
              <div className="flex flex-wrap items-center gap-4">
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wide mb-1 block">
                    Neighborhood
                  </label>
                  <select
                    value={selectedNeighborhood}
                    onChange={(e) => setSelectedNeighborhood(e.target.value)}
                    className="px-3 py-2 border border-border rounded-sm text-sm bg-white focus:border-accent"
                  >
                    {neighborhoodOptions.map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wide mb-1 block">
                    Type
                  </label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="px-3 py-2 border border-border rounded-sm text-sm bg-white focus:border-accent"
                  >
                    {typeOptions.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wide mb-1 block">
                    Status
                  </label>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value as StatusFilter)}
                    className="px-3 py-2 border border-border rounded-sm text-sm bg-white focus:border-accent"
                  >
                    {statusOptions.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="flex items-center gap-1 text-sm text-accent hover:text-accent/80 mt-5"
                  >
                    <X className="w-4 h-4" />
                    Clear Filters
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Results */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-muted-foreground mb-8">
            Showing {filtered.length} {filtered.length === 1 ? "property" : "properties"}
          </p>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl font-display font-bold text-muted-foreground/50 mb-4">
                No properties found
              </p>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search or filters
              </p>
              <button
                onClick={clearFilters}
                className="px-6 py-2.5 bg-primary text-white text-sm rounded-sm hover:bg-primary/90 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((property, i) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(i * 0.05, 0.3), duration: 0.5 }}
                >
                  <PropertyCard property={property} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
