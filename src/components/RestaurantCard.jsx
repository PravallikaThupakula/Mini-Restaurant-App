import { useNavigate } from "react-router-dom";
import { getData, setData } from "../utils/localStorage";

const RestaurantCard = ({ data, isAdmin }) => {
  const navigate = useNavigate();

  const deleteRestaurant = () => {
    if (confirm("Are you sure you want to delete?")) {
      const updated = getData().filter(r => r.restaurantID !== data.restaurantID);
      setData(updated);
      alert("Deleted successfully");
      window.location.reload();
    }
  };

  return (
    <div>
      <img src={data.image} width="200" />
      <h3>{data.restaurantName}</h3>
      <p>{data.address}</p>
      <p>{data.type}</p>
      <p>{data.parkingLot ? "Parking Available" : "No Parking"}</p>

      {isAdmin && (
        <>
          <button onClick={() => navigate(`/admin/restaurants/update`, { state: data })}>
            Update
          </button>
          <button onClick={deleteRestaurant}>Delete</button>
        </>
      )}
    </div>
  );
};

export default RestaurantCard;
