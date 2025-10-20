export default function UserCard({ user }) {
  return (
    <div className="user-card">
      <img src={user.fotoUrl} alt={user.nombre} className="user-photo" />
      <div className="user-info">
        <h3>{user.nombre}</h3>
        <p>📧 {user.email}</p>
        <p>📞 {user.telefono}</p>
        <p>🏠 {user.direccion}</p>
        <p>🎂 {user.edad} años</p>
      </div>
    </div>
  );
}

