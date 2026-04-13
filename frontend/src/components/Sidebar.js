import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Respire</h2>

      <Link to="/dashboard">Dashboard</Link>
      <Link to="/detector">Detector</Link>
    </div>
  );
}

export default Sidebar;