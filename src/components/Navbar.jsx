import { useEffect, useRef } from "react";

const Navbar = ({
  search,
  setSearch,
  type,
  setType,
  parking,
  setParking
}) => {
  const searchRef = useRef(null);

  // auto focus search input
  useEffect(() => {
    searchRef.current.focus();
  }, []);

  return (
    <div style={{ padding: "10px", borderBottom: "1px solid gray" }}>
      {/* Search */}
      <input
        ref={searchRef}
        type="text"
        placeholder="Search by name or address"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginRight: "10px" }}
      />

      {/* Filter by Type */}
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        style={{ marginRight: "10px" }}
      >
        <option value="">All Types</option>
        <option value="Rajasthani">Rajasthani</option>
        <option value="Gujarati">Gujarati</option>
        <option value="Mughlai">Mughlai</option>
        <option value="Jain">Jain</option>
        <option value="Thai">Thai</option>
        <option value="North Indian">North Indian</option>
        <option value="South Indian">South Indian</option>
      </select>

      {/* Filter by Parking */}
      <select value={parking} onChange={(e) => setParking(e.target.value)}>
        <option value="">All Parking</option>
        <option value="true">Parking Available</option>
        <option value="false">No Parking</option>
      </select>
    </div>
  );
};

export default Navbar;

