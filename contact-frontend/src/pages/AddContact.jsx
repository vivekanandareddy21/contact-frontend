import { useState } from "react";
import { addContact, uploadImage } from "../services/api";
import { useNavigate } from "react-router-dom";

function AddContact() {

  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    category: "Friends",
    imageUrl: ""
  });

  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  const userEmail = localStorage.getItem("userEmail");

  const handleChange = (e) => {
    setContact({ ...contact, [e.target.name]: e.target.value });
  };

  const handleImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));

    try {
      const res = await uploadImage(file);
      setContact({ ...contact, imageUrl: res.data });
    } catch (err) {
      console.error("Image upload failed:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!contact.name || !contact.phone) {
      alert("Name & Phone required");
      return;
    }

    if (!/^\d{10}$/.test(contact.phone)) {
      alert("Phone must be 10 digits");
      return;
    }

    try {
      await addContact({
        ...contact,
        userEmail: userEmail   // 🔥 IMPORTANT FIX
      });

      navigate("/");

    } catch (error) {
      console.error("Error:", error.response?.data || error);
      alert("Failed to add contact");
    }
  };

  return (
    <div className="add-page">

      {/* HEADER */}
      <div className="add-header">
        <button onClick={() => navigate("/")}>←</button>
        <h3>New Contact</h3>
        <span></span>
      </div>

      {/* IMAGE */}
      <div className="dp-upload">
        <label className="dp-wrapper">

          {preview ? (
            <img src={preview} className="dp-img" />
          ) : (
            <div className="dp-placeholder">+</div>
          )}

          <input type="file" hidden onChange={handleImage} />

        </label>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="add-form">

        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="phone" placeholder="Phone" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="address" placeholder="Address" onChange={handleChange} />

        <select name="category" onChange={handleChange}>
          <option>Friends</option>
          <option>Family</option>
          <option>Work</option>
          <option>Others</option>
        </select>

        <button type="submit" className="save-btn">
          Save Contact
        </button>

      </form>

    </div>
  );
}

export default AddContact;