import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getContactById, updateContact, uploadImage } from "../services/api";

function EditContact() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    groupName: "Friends",
    imageUrl: ""
  });

  const [preview, setPreview] = useState(null);

  // ✅ Load contact
  useEffect(() => {
    getContactById(id).then(res => {
      setContact(res.data);
      setPreview(res.data.imageUrl);
    });
  }, []);

  // ✅ Input change
  const handleChange = (e) => {
    setContact({ ...contact, [e.target.name]: e.target.value });
  };

  // ✅ Image upload
  const handleImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));

    try {
      const res = await uploadImage(file);
      setContact({ ...contact, imageUrl: res.data });
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateContact(id, contact);
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  return (
    <div className="edit-page">

      {/* 🔝 HEADER */}
      <div className="add-header">
        <button onClick={() => navigate(-1)}>←</button>
        <h3>Edit Contact</h3>
        <span></span>
      </div>

      {/* 📸 DP */}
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

      {/* 📄 FORM */}
      <form onSubmit={handleSubmit} className="add-form">

        <input
          name="name"
          value={contact.name}
          onChange={handleChange}
          placeholder="Name"
        />

        <input
          name="phone"
          value={contact.phone}
          onChange={handleChange}
          placeholder="Phone"
        />

        <input
          name="email"
          value={contact.email}
          onChange={handleChange}
          placeholder="Email"
        />

        <input
          name="address"
          value={contact.address}
          onChange={handleChange}
          placeholder="Address"
        />

        <select
          name="groupName"
          value={contact.groupName}
          onChange={handleChange}
        >
          <option>Friends</option>
          <option>Family</option>
          <option>Work</option>
          <option>Others</option>
        </select>

        <button type="submit" className="save-btn">
          Update Contact
        </button>

      </form>

    </div>
  );
}

export default EditContact;