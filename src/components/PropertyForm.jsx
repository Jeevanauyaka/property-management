import { useState } from "react";
import { CATEGORIES } from "../data/propertyStore";

const emptyForm = {
  name: "",
  builder: "",
  category: "Apartment",
  type: "",
  listingType: "Sale",
  location: "",
  city: "",
  area: "",
  bedrooms: 0,
  bathrooms: 0,
  furnishing: "Unfurnished",
  price: "",
  image: "",
  description: "",
  rating: 4.5,
  reviewsCount: 0,
  units: 1,
  badge: "",
  amenities: ""
};

function PropertyForm({ initial, onSubmit, submitLabel }) {
  const [form, setForm] = useState({
    ...emptyForm,
    ...initial,
    amenities: Array.isArray(initial?.amenities)
      ? initial.amenities.join(", ")
      : initial?.amenities || ""
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    onSubmit({
      ...form,
      price: Number(form.price),
      area: Number(form.area),
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      rating: Number(form.rating),
      reviewsCount: Number(form.reviewsCount),
      units: Number(form.units),
      amenities: form.amenities
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Property name (e.g. Skyline Heights 3 BHK)" value={form.name} onChange={handleChange} required />
      <input name="builder" placeholder="Builder / Owner" value={form.builder} onChange={handleChange} required />

      <select name="category" value={form.category} onChange={handleChange}>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <input name="type" placeholder="Type (e.g. 3 BHK, Office Space, Residential Plot)" value={form.type} onChange={handleChange} required />

      <select name="listingType" value={form.listingType} onChange={handleChange}>
        <option value="Sale">For Sale</option>
        <option value="Rent">For Rent (per month)</option>
      </select>

      <input name="location" placeholder="Locality (e.g. Madhapur)" value={form.location} onChange={handleChange} required />
      <input name="city" placeholder="City" value={form.city} onChange={handleChange} required />
      <input type="number" name="price" placeholder="Price in ₹ (rent: per month)" value={form.price} onChange={handleChange} min="0" required />
      <input type="number" name="area" placeholder="Area (sq ft)" value={form.area} onChange={handleChange} min="0" />
      <input type="number" name="bedrooms" placeholder="Bedrooms" value={form.bedrooms} onChange={handleChange} min="0" />
      <input type="number" name="bathrooms" placeholder="Bathrooms" value={form.bathrooms} onChange={handleChange} min="0" />
      <input name="furnishing" placeholder="Furnishing (Fully Furnished, Semi-Furnished, Unfurnished)" value={form.furnishing} onChange={handleChange} />
      <input type="number" name="units" placeholder="Units available" value={form.units} onChange={handleChange} min="0" />
      <input name="badge" placeholder="Badge (e.g. Ready to Move, New Launch)" value={form.badge} onChange={handleChange} />
      <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} required />
      <input name="amenities" placeholder="Amenities, comma separated (Lift, Gym, Parking)" value={form.amenities} onChange={handleChange} />
      <input type="number" name="rating" placeholder="Rating (0 - 5)" value={form.rating} onChange={handleChange} min="0" max="5" step="0.1" />

      <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required />

      <button type="submit" className="submit-btn">{submitLabel}</button>
    </form>
  );
}

export default PropertyForm;
