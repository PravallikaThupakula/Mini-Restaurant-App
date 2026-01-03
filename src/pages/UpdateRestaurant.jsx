import { useLocation, useNavigate } from "react-router-dom";
import { getData, setData } from "../utils/localStorage";
import { useState } from "react";

const UpdateRestaurant = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState(state);

  const update = () => {
    if (confirm("Are you sure you want to update?")) {
      const updated = getData().map(r =>
        r.restaurantID === form.restaurantID ? form : r
      );
      setData(updated);
      alert("Updated successfully");
      navigate("/admin/dashboard");
    }
  };

  return (
    <div>
      <input value={form.restaurantName} onChange={e => setForm({ ...form, restaurantName: e.target.value })} />
      <button onClick={update}>Update</button>
    </div>
  );
};

export default UpdateRestaurant;
