import { useNavigate } from "react-router-dom";

function ContactTable({ contacts }) {

  const navigate = useNavigate();

  return (
    <div>

      {contacts.map(c => (
        <div
          className="contact-row"
          key={c.id}
          onClick={() => navigate("/profile", { state: c })}
        >

          {/* 👤 Avatar */}
          <div className="avatar">
            {c.imageUrl ? (
              <img src={c.imageUrl} alt="dp" />
            ) : (
              c.name.charAt(0)
            )}
          </div>

          {/* 📄 Name */}
          <div className="contact-name">{c.name}</div>

        </div>
      ))}

    </div>
  );
}

export default ContactTable;