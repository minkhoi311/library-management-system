export default function Header() {
  return (
    <div className="header">
      <h1 className="logo">THƯ VIỆN XYZ</h1>
      <div className="user-info">
        <span>Admin</span>
        <button className="logout-btn">➜]</button> {/* Bạn có thể dùng icon ở đây */}
      </div>
    </div>
  );
}