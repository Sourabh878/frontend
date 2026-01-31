import { useState } from "react";
import { FaTrash, FaEdit, FaSave, FaTimes } from "react-icons/fa";
import { getToken } from "../../utils/auth";
import "./PropertyManagementSection.css";

const PropertyManagementSection = ({ properties, refresh }) => {

    const initialState = {
        property_name: "",
        property_type: "Hall",
        capacity: "",
        price_per_day: "",
        img1: "",
        img2: "",
        img3: "",
        is_active: true
    };

    const [formData, setFormData] = useState(initialState);
    const [editId, setEditId] = useState(null);

    /* ======================
       HANDLE INPUT CHANGE
    ======================= */
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    /* ======================
       ADD PROPERTY
    ======================= */
    const handleAddProperty = async (e) => {
        e.preventDefault();
      const API = import.meta.env.VITE_API_BASE_URL;
        await fetch(`${API}/api/properties`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${getToken()}`
            },
            body: JSON.stringify(formData)
        });

        setFormData(initialState);
        refresh();
    };

    /* ======================
       EDIT PROPERTY
    ======================= */
    const handleEdit = (property) => {
        setEditId(property.property_id);
        setFormData(property);
    };

    const handleUpdate = async (id) => {

        const API = import.meta.env.VITE_API_BASE_URL;
        await fetch(`${API}/api/properties/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${getToken()}`
            },
            body: JSON.stringify(formData)
        });

        setEditId(null);
        setFormData(initialState);
        refresh();
    };

    /* ======================
       DELETE PROPERTY
    ======================= */
    const handleDelete = async (id) => {
        if (window.confirm("Delete this property?")) {
            const API = import.meta.env.VITE_API_BASE_URL;
            await fetch(`${API}/api/properties/${id}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${getToken()}`
                }
            });
            refresh();
        }
    };

    /* ======================
       TOGGLE AVAILABILITY
    ======================= */
    const toggleAvailability = async (property) => {
        const API = import.meta.env.VITE_API_BASE_URL;
        await fetch(`${API}/api/properties/${property.property_id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${getToken()}`
            },
            body: JSON.stringify({
                ...property,
                is_active: !property.is_active
            })
        });

        refresh();
    };

    return (
        <div className="prop-mgmt">

            {/* ================= ADD / EDIT FORM ================= */}
            <div className="add-prop-form">
                <h3>{editId ? "Edit Property" : "Add New Property"}</h3>

                <form onSubmit={editId ? () => handleUpdate(editId) : handleAddProperty}>
                    <input name="property_name" placeholder="Property Name" value={formData.property_name} onChange={handleChange} required />

                    <select name="property_type" value={formData.property_type} onChange={handleChange}>
                        <option>Hall</option>
                        <option>Room</option>
                        <option>Ground</option>
                    </select>

                    <input name="capacity" type="number" placeholder="Capacity" value={formData.capacity} onChange={handleChange} />
                    <input name="price_per_day" type="number" placeholder="Price per Day" value={formData.price_per_day} onChange={handleChange} />

                    {/* Multiple Images */}
                    <input name="img1" placeholder="Image URL 1" value={formData.img1} onChange={handleChange} />
                    <input name="img2" placeholder="Image URL 2" value={formData.img2} onChange={handleChange} />
                    <input name="img3" placeholder="Image URL 3" value={formData.img3} onChange={handleChange} />

                    <label>
                        <input type="checkbox" name="is_active" checked={formData.is_active} onChange={handleChange} />
                        Active
                    </label>

                    <button type="submit">
                        {editId ? <><FaSave /> Update</> : "Add Property"}
                    </button>

                    {editId && (
                        <button type="button" onClick={() => {
                            setEditId(null);
                            setFormData(initialState);
                        }}>
                            <FaTimes /> Cancel
                        </button>
                    )}
                </form>
            </div>

            {/* ================= PROPERTY LIST ================= */}
            <div className="prop-list">
                <h3>Existing Properties</h3>

                {properties.map(p => (
                    <div className={`prop-item ${!p.is_active ? "inactive" : ""}`} key={p.property_id}>
                        <img src={p.img1} alt={p.property_name} />

                        <div className="prop-info">
                            <h4>{p.property_name}</h4>
                            <p>₹{p.price_per_day} / Day</p>
                            <p>Status: {p.is_active ? "Active" : "Disabled"}</p>
                        </div>

                        <div className="actions">
                            <button onClick={() => handleEdit(p)}><FaEdit /></button>
                            <button onClick={() => handleDelete(p.property_id)}><FaTrash /></button>
                            <button onClick={() => toggleAvailability(p)}>
                                {p.is_active ? "Disable" : "Enable"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PropertyManagementSection;
