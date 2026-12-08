
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Transportation from "./pages/Transportation/Transportation";
import Trips from "./pages/Trips/Trips";
import TripDetails from "./pages/TripDetails/TripDetails";
import Stays from "./pages/Stays/Stays";
import Contact from "./pages/Contact/Contact";

import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";

import Profile from "./pages/Profile/Profile";
import EditProfile from "./pages/EditProfile/EditProfile";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/transportation" element={<Transportation />} />
      <Route path="/trips" element={<Trips />} />
      <Route path="/trips/:slug" element={<TripDetails />} />
      <Route path="/stays" element={<Stays />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/profile/edit" element={<EditProfile />} />
    </Routes>
  );
}

export default App;
