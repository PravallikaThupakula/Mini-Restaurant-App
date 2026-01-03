import { useEffect, useState } from "react";
import { getData, setData } from "../utils/localStorage";
import RestaurantCard from "../components/RestaurantCard";

const AdminDashboard = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [form, setForm] = useState({
    restaurantName: "",
    address: "",
    type: "",
    parkingLot: "",
    image: "https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg"
  });

  useEffect(() => {
    setRestaurants(getData());
  }, []);

  const addRestaurant = () => {
    if (!form.restaurantName || !form.address || !form.type) {
      alert("Fill all fields");
      return;
    }

    const newRestaurant = {
      ...form,
      restaurantID: Date.now(),
      parkingLot: form.parkingLot === "true"
    };

    const updated = [...restaurants, newRestaurant];
    setData(updated);
    setRestaurants(updated);
    alert("Restaurant Added");
    setForm({ ...form, restaurantName: "", address: "" });
  };

  return (
    <div style={{ display: "flex" }}>
      <aside>
        <h3>Add Restaurant</h3>
        <input placeholder="Name" onChange={e => setForm({ ...form, restaurantName: e.target.value })} />
        <input placeholder="Address" onChange={e => setForm({ ...form, address: e.target.value })} />
        <select onChange={e => setForm({ ...form, type: e.target.value })}>
          <option value="">Select Type</option>
          <option>Rajasthani</option>
          <option>Gujarati</option>
          <option>Mughlai</option>
          <option>Jain</option>
          <option>Thai</option>
          <option>North Indian</option>
          <option>South Indian</option>
        </select>
        <select onChange={e => setForm({ ...form, parkingLot: e.target.value })}>
          <option value="">Parking?</option>
          <option value="true">Yes</option>
          <option value="false">No</option>
        </select>
        <button onClick={addRestaurant}>Add</button>
      </aside>

      <main>
        {restaurants.map(r => (
          <RestaurantCard key={r.restaurantID} data={r} isAdmin />
        ))}
      </main>
    </div>
  );
};

export default AdminDashboard;
