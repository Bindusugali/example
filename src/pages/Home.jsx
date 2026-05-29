import { Link } from "react-router-dom";

function Home() {
  const trains = [
    {
      id: 1,
      name: "Express Train",
      price: 500,
      seats: 40,
      departure: "10:00 AM",
    },
    {
      id: 2,
      name: "Super Fast",
      price: 300,
      seats: 25,
      departure: "11:30 AM",
    },
    {
      id: 3,
      name: "Rajdhani",
      price: 700,
      seats: 10,
      departure: "01:00 PM",
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Train Schedule</h1>

      {trains.map((train) => (
        <div
          key={train.id}
          style={{
            border: "1px solid gray",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
          }}
        >
          <h2>{train.name}</h2>

          <p>Price: ₹{train.price}</p>
          <p>Seats Available: {train.seats}</p>
          <p>Departure: {train.departure}</p>

          <Link to={`/train/${train.id}`}>
            <button>View Details</button>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Home;