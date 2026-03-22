import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  return (
    <div className="header">
      <h1 className="logo" onClick={() => navigate("/admin")} style={{cursor: 'pointer'}}>
        THƯ VIỆN XYZ
      </h1>
      <div className="user-info">
        <span className="me-2">Admin</span>
        <button className="logout-btn" onClick={() => navigate("/login")}>➜]</button>
      </div>
    </div>
  );
}