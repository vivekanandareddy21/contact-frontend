import { useLocation, useNavigate } from "react-router-dom";

function ContactProfile() {

  const { state: contact } = useLocation();
  const navigate = useNavigate();

  if (!contact) return <p>No contact found</p>;

  return (
    <div className="profile-page">

      {/* 🔝 HEADER */}
      <div className="profile-header">

        <button onClick={() => navigate("/")}>←</button>

        <div className="profile-avatar">
          {contact.imageUrl ? (
            <img src={contact.imageUrl} alt="dp" />
          ) : (
            contact.name?.charAt(0).toUpperCase()
          )}
        </div>

        <h2>{contact.name}</h2>

      </div>

      {/* 🔥 ACTION BUTTONS */}
      <div className="action-row">

        <a href={`tel:${contact.phone}`} className="action-btn">
          📞
          <span>Call</span>
        </a>

        <a href={`sms:${contact.phone}`} className="action-btn">
          💬
          <span>Message</span>
        </a>

        <a
          href={`https://wa.me/${contact.phone}`}
          target="_blank"
          className="action-btn"
        >
          🟢
          <span>WhatsApp</span>
        </a>

      </div>

      {/* 📄 DETAILS */}
      <div className="details-card">

        <div className="detail-item">
          <span>Phone</span>
          <p>{contact.phone}</p>
        </div>

        <div className="detail-item">
          <span>Email</span>
          <p>{contact.email}</p>
        </div>

        <div className="detail-item">
          <span>Address</span>
          <p>{contact.address}</p>
        </div>

        <div className="detail-item">
          <span>Group</span>
          <p>{contact.groupName || "None"}</p>
        </div>

      </div>

      {/* ✏️ EDIT */}
      <button
        className="edit-btn"
        onClick={() => navigate(`/edit/${contact.id}`)}
      >
        Edit Contact
      </button>

    </div>
  );
}

export default ContactProfile;