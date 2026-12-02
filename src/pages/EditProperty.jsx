import { useNavigate, useParams } from "react-router-dom";
import PropertyForm from "../components/PropertyForm";
import { getProperties, saveProperties } from "../data/propertyStore";

function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();

  const property = getProperties().find((p) => String(p.id) === String(id));

  if (!property) {
    return (
      <div className="form-container">
        <h2>Property not found</h2>
      </div>
    );
  }

  function handleSubmit(data) {
    saveProperties(
      getProperties().map((p) => (String(p.id) === String(id) ? { ...data, id: p.id } : p))
    );
    alert("Property updated successfully!");
    navigate("/properties");
  }

  return (
    <div className="form-container">
      <h2>Edit Property</h2>
      <PropertyForm initial={property} onSubmit={handleSubmit} submitLabel="Update Property" />
    </div>
  );
}

export default EditProperty;
