import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./common/Sidebar";
import TopBar from "./common/Topbar";
import DashBoard from "./component/pages/DashBoard";
import Booking from "./component/pages/Booking";
import Users from "./component/pages/Users";
import Photographers from "./component/pages/Photographers";
import QualityControl from "./component/pages/QualityControl";
import Payments from "./component/pages/Payments";
import CancellationAndDisputes from "./component/pages/CancellationsDisputes";
import Reports from "./component/pages/Reports";
import Settings from "./component/pages/Settings";
import AdminAndRoles from "./component/pages/AdminRoles";

const App = () => {
  return (
    <BrowserRouter>
      <TopBar />

      <div className="d-flex">
        <Sidebar />

        <div className="flex-grow-1 p-4 bg-light" style={{ minHeight: "100vh" }}>
          <Routes>
            <Route path="/" element={<DashBoard />} />
            <Route path="/bookings" element={<Booking />} />
            <Route path="/users" element={<Users />} />
            <Route path="/photographers" element={<Photographers />} />
            <Route path="/qualityControl" element={<QualityControl />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/cancellationAndDisputes" element={<CancellationAndDisputes />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/adminAndRoles" element={<AdminAndRoles />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
