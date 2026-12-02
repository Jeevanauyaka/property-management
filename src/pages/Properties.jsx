import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PropertyCard from "../components/PropertyCard";
import { getProperties, CATEGORIES, BUDGETS } from "../data/propertyStore";

function Properties() {
  const [searchParams] = useSearchParams();

  const [properties, setProperties] = useState(getProperties);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [listing, setListing] = useState(searchParams.get("listing") || "All");
  const [budget, setBudget] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const budgetOptions = BUDGETS[listing] || [];
  const activeBudget = budgetOptions.find((b) => b.value === budget);

  const filtered = properties
    .filter((p) => {
      const text = search.toLowerCase();
      return (
        p.name?.toLowerCase().includes(text) ||
        p.builder?.toLowerCase().includes(text) ||
        p.location?.toLowerCase().includes(text) ||
        p.city?.toLowerCase().includes(text) ||
        p.type?.toLowerCase().includes(text) ||
        p.category?.toLowerCase().includes(text)
      );
    })
    .filter((p) => category === "All" || p.category?.toLowerCase() === category.toLowerCase())
    .filter((p) => listing === "All" || p.listingType === listing)
    .filter((p) => !activeBudget || activeBudget.test(p.price))
    .sort((a, b) => {
      if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
      if (sortBy === "lowToHigh") return a.price - b.price;
      if (sortBy === "highToLow") return b.price - a.price;
      if (sortBy === "area") return (b.area || 0) - (a.area || 0);
      return 0;
    });

  function handleListingChange(value) {
    setListing(value);
    setBudget("All");
  }

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setListing("All");
    setBudget("All");
    setSortBy("default");
  }

  function handleDeleted(id) {
    setProperties((prev) => prev.filter((p) => p.id !== id));
  }

  const isFiltered =
    search || category !== "All" || listing !== "All" || budget !== "All" || sortBy !== "default";

  return (
    <div className="products-page-container">
      <div className="products-hero-header">
        <div>
          <span className="products-subtag">Find Your Space</span>
          <h1>Property Listings</h1>
          <p>Browse apartments, villas, plots and commercial spaces for sale or rent.</p>
        </div>

        {localStorage.getItem("userRole") === "admin" && (
          <Link to="/add-property" className="add-product-cta-btn">
            <span>+</span> Add Property
          </Link>
        )}
      </div>

      <div className="category-pills-bar">
        {["All", ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            className={`cat-pill-btn ${category.toLowerCase() === cat.toLowerCase() ? "active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="catalog-controls-bar">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by name, locality, city, builder..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button type="button" className="clear-search-btn" onClick={() => setSearch("")}>
              ✕
            </button>
          )}
        </div>

        <select
          value={listing}
          onChange={(e) => handleListingChange(e.target.value)}
          className="filter-select"
        >
          <option value="All">Buy or Rent</option>
          <option value="Sale">For Sale</option>
          <option value="Rent">For Rent</option>
        </select>

        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="filter-select"
          disabled={listing === "All"}
          title={listing === "All" ? "Choose For Sale or For Rent to filter by budget" : "Budget"}
        >
          <option value="All">
            {listing === "All" ? "Budget (pick Sale/Rent first)" : "All Budgets"}
          </option>
          {budgetOptions.map((b) => (
            <option key={b.value} value={b.value}>{b.label}</option>
          ))}
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="filter-select">
          <option value="default">Featured</option>
          <option value="rating">Top Rated ⭐</option>
          <option value="lowToHigh">Price: Low to High</option>
          <option value="highToLow">Price: High to Low</option>
          <option value="area">Largest Area</option>
        </select>
      </div>

      <div className="results-count-bar">
        <span>
          Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? "property" : "properties"}
          {category !== "All" && ` in ${category}`}
        </span>

        {isFiltered && (
          <button type="button" className="reset-filters-btn" onClick={resetFilters}>
            Reset All Filters ✕
          </button>
        )}
      </div>

      <div className="products-grid">
        {filtered.length > 0 ? (
          filtered.map((p) => <PropertyCard key={p.id} property={p} onDelete={handleDeleted} />)
        ) : (
          <div className="empty-results-box">
            <div className="empty-results-icon">🔍</div>
            <h3>No Properties Found</h3>
            <p>We couldn't find any property matching your filters.</p>
            <button type="button" className="reset-filters-btn-large" onClick={resetFilters}>
              Clear Filters & Show All
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Properties;
