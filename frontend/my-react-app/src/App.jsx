import React, { useEffect, useState } from 'react';

const App = () => {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const userData = async () => {
    const res = await fetch('http://localhost:3000/users');
    const data = await res.json();
    setUsers(data);
  };

  const createData = async () => {
    if (!name || !email || !age) return;

    const res = await fetch('http://localhost:3000/users', {
      method: "POST",
      headers: { 'Content-Type': "application/json" },
      body: JSON.stringify({ name, email, age: Number(age) })
    });

    const data = await res.json();
    setUsers([...users, data]);

    setName("");
    setEmail("");
    setAge("");
  };

  const deleteUser = async (_id) => {
    await fetch(`http://localhost:3000/users/${_id}`, {
      method: "DELETE",
    });

    setUsers(users.filter(user => user._id !== _id));
  };

  useEffect(() => {
    userData();
  }, []);

  return (
    <div>
      <div>
        <input type="text" placeholder="name" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="text" placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="text" placeholder="age" value={age} onChange={(e) => setAge(e.target.value)} />
        <button onClick={createData}>Add</button>
      </div>

      {users.map((item) => (
        <ul key={item._id}>
          <li>{item.name}</li>
          <li>{item.email}</li>
          <li>{item.age}</li>
          <button onClick={() => deleteUser(item._id)}>Delete</button>
        </ul>
      ))}
    </div>
  );
};

export default App;
