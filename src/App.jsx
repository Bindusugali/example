import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import TrainDetails from "./pages/TrainDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/train/:id" element={<TrainDetails />} />
    </Routes>
  );
}

export default App;