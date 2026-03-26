import { useEffect, useState } from "react";
import { getContacts } from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [group, setGroup] = useState("All");
  const [dark, setDark] = useState(false);
  const [activeLetter, setActiveLetter] = useState("");

  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  // ✅ Load contacts
  useEffect(() => {

    const loadContacts = async () => {
      try {
        if (!user) return;

        const res = await getContacts(user);
        setContacts(res.data || []);
      } catch (err) {
        console.error("Error loading contacts:", err);
      }
    };

    loadContacts();

  }, [user]);

  // ✅ Highlight letter on scroll
  useEffect(() => {

    const handleScroll = () => {

      const sections = document.querySelectorAll("[id^='section-']");
      let current = "";

      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();

        if (rect.top <= 100) {
          current = sec.id.replace("section-", "");
        }
      });

      setActiveLetter(current);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  // ✅ Drag / hover A-Z scroll
  useEffect(() => {

    let isDragging = false;
    const sidebar = document.querySelector(".az-sidebar");

    if (!sidebar) return;

    sidebar.addEventListener("mousedown", () => {
      isDragging = true;
    });

    window.addEventListener("mouseup", () => {
      isDragging = false;
    });

    sidebar.addEventListener("mousemove", (e) => {

      if (!isDragging) return;

      const element = document.elementFromPoint(
        e.clientX,
        e.clientY
      );

      if (element && element.innerText.length === 1) {
        const letter = element.innerText;
        const el = document.getElementById(`section-${letter}`);
        if (el) el.scrollIntoView();
      }
    });

  }, []);

  // ✅ Filter contacts
  const filteredContacts = contacts.filter((c) => {

    const matchesSearch = c.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesGroup =
      group === "All" || c.groupName === group;

    return matchesSearch && matchesGroup;
  });

  // 🔤 Group contacts
  const groupedContacts = filteredContacts.reduce((acc, contact) => {

    const letter = contact.name?.charAt(0).toUpperCase() || "#";

    if (!acc[letter]) acc[letter] = [];

    acc[letter].push(contact);

    return acc;

  }, {});

  return (
    <div className={`dashboard ${dark ? "dark" : ""}`}>

      {/* 🔝 HEADER */}
      <div className="header">
        <h2>Contacts</h2>

        <div style={{ display: "flex", gap: "10px" }}>
          <span className="toggle" onClick={() => setDark(!dark)}>
            🌙
          </span>

          <button
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem("user");
              navigate("/login");
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* 🔍 SEARCH */}
      <input
        className="search"
        placeholder="Search contacts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🗂️ GROUP FILTER */}
      <div className="group-tabs">
        {["All", "Friends", "Family", "Work", "Others"].map((g) => (
          <button
            key={g}
            className={group === g ? "active" : ""}
            onClick={() => setGroup(g)}
          >
            {g}
          </button>
        ))}
      </div>

      {/* 🔥 LIST WRAPPER */}
      <div className="list-wrapper">

        {/* 📋 CONTACT LIST */}
        <div className="contact-list">

          {Object.keys(groupedContacts).length === 0 && (
            <p style={{ textAlign: "center" }}>No contacts found</p>
          )}

          {Object.keys(groupedContacts)
            .sort()
            .map((letter) => (

              <div key={letter} id={`section-${letter}`}>

                <div className="letter-header">{letter}</div>

                {groupedContacts[letter].map((c) => (

                  <div
                    key={c.id}
                    className="contact-card"
                    onClick={() => navigate("/profile", { state: c })}
                  >

                    <div className="avatar">
                      {c.imageUrl ? (
                        <img src={c.imageUrl} alt="dp" />
                      ) : (
                        c.name?.charAt(0).toUpperCase()
                      )}
                    </div>

                    <div className="contact-info">
                      <span>{c.name}</span>
                    </div>

                  </div>

                ))}

              </div>

            ))}

        </div>

        {/* 🔤 A-Z SIDEBAR */}
        <div className="az-sidebar">
          {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((l) => (
            <span
              key={l}
              className={activeLetter === l ? "active-letter" : ""}
              onMouseEnter={() => {
                const el = document.getElementById(`section-${l}`);
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              onClick={() => {
                const el = document.getElementById(`section-${l}`);
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {l}
            </span>
          ))}
        </div>

      </div>

      {/* ➕ FLOAT BUTTON */}
      <button
        className="fab"
        onClick={() => navigate("/add")}
      >
        +
      </button>

    </div>
  );
}

export default Dashboard;