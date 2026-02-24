import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data.users))   // ✅ Correct
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container">
      <h2>User List</h2>

      <div className="grid">
        {users.map((u) => (
          <div className="card" key={u.id}>
            <img src={u.image} alt={u.firstName} />

            <div className="info">
              <h3>{u.firstName} {u.lastName}</h3>
              <p><b>ID:</b> {u.id}</p>
              <p><b>Age:</b> {u.age}</p>
              <p><b>Email:</b> {u.email}</p>
              <p><b>Phone:</b> {u.phone}</p>
              <p><b>City:</b> {u.address?.city}</p>
              <p><b>Company:</b> {u.company?.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
