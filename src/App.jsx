import { useEffect, useState } from "react";

const API = "https://momina-backend2212.centralus.cloudapp.azure.com/students";

export default function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const load = async () => setStudents(await (await fetch(API)).json());
  useEffect(() => { load(); }, []);

  const send = async (url, method, body) => {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) alert("Error");
    load();
  };

  const add = () => {
    if (!name || !course) return alert("Dono fields bharo");
    send(API, "POST", { name, course });
    setName("");
    setCourse("");
  };

  const update = (s) => {
    const n = prompt("Name", s.name);
    const c = prompt("Course", s.course);
    if (n && c) send(`${API}/${s.id}`, "PUT", { name: n, course: c });
  };

  return (
    <div style={{ maxWidth: 500, margin: "30px auto", fontFamily: "Arial" }}>
      <h2>Students</h2>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Course" value={course} onChange={(e) => setCourse(e.target.value)} />
      <button onClick={add}>Add</button>
      <ul>
        {students.map((s) => (
          <li key={s.id}>
            {s.name} - {s.course}{" "}
            <button onClick={() => update(s)}>Update</button>
            <button onClick={() => send(`${API}/${s.id}`, "DELETE")}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
