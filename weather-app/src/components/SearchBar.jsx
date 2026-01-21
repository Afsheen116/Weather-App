import { useState } from "react";

function SearchBar({ onSearch , loading }) {
  const [city, setCity] = useState("");

  const submit = () => {
    if (!city.trim()) return;
    onSearch(city.trim());
  };

  return (
    <div className="search">
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
        onKeyDown={(e) => e.key === "Enter" && submit()}
        disabled={loading}
      />
      <button onClick={submit} disabled={loading}>
        {loading ? "Loading..." : "Search"}
      </button>
    </div>
  );
}

export default SearchBar;