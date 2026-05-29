import { useParams } from "react-router-dom";

function TrainDetails() {
  const { id } = useParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Train Details</h1>

      <h2>Train ID: {id}</h2>

      <p>This page shows train information.</p>
    </div>
  );
}

export default TrainDetails;