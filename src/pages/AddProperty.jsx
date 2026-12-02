import { useNavigate } from "react-router-dom";
import PropertyForm from "../components/PropertyForm";
import { getProperties, saveProperties } from "../data/propertyStore";

function AddProperty() {
  const navigate = useNavigate();

  function handleSubmit(data) {
    saveProperties([...getProperties(), { ...data, id: Date.now() }]);
    alert("Property added successfully!");
    navigate("/properties");
  }

  return (
    <div className="form-container">
      <h2>Add New Property</h2>
      <PropertyForm onSubmit={handleSubmit} submitLabel="Add Property" />
    </div>
  );
}

export default AddProperty;
