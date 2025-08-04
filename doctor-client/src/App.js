import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/ClientLogin";
import Register from "./pages/ClientRegister";
import DoctorLogin from "./pages/DoctorLogin";
import DoctorRegister from "./pages/DoctorRegister";
import DoctorHomePage from "./pages/DoctorHomePage";
import ClientHomePage from "./pages/ClientHomePage";
import Appointment from "./pages/Appointment";
import Main from "./components/Main";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Main></Main>} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/doctorlogin" element={<DoctorLogin />} />
          <Route path="/doctorregister" element={<DoctorRegister />} />
          <Route path="/doctorhomepage" element={<DoctorHomePage />} />
          <Route path="/clienthomepage" element={<ClientHomePage />} />
          <Route path="/appoinmentstatus" element={<Appointment />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
