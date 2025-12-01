import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from "./pages/Home";
import Map from "./pages/Map";
import Loading from "./pages/Loading";
import Hero from "./Hero";

export default function App() {
  return (
    <Router>
      <Hero />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/loading" element={<Loading />} />
        <Route path="/map" element={<Map />} />
      </Routes>
    </Router>
  );
}
