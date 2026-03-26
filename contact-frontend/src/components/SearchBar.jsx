import { useState } from "react";

function SearchBar({ onSearch }) {

  const [text, setText] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);
    onSearch(value);   // live search
  };

  return (
    <input
      type="text"
      placeholder="Search contacts..."
      value={text}
      onChange={handleChange}
      style={{ padding: "10px", width: "300px" }}
    />
  );
}

export default SearchBar;