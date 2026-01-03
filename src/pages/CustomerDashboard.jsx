import { useEffect, useState } from "react";
import { getData } from "../utils/localStorage";
import RestaurantCard from "../components/RestaurantCard";

const CustomerDashboard = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getData());
  }, []);

  return (
    <div>
      {data.map(r => (
        <RestaurantCard key={r.restaurantID} data={r} />
      ))}
    </div>
  );
};

export default CustomerDashboard;
