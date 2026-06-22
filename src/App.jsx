import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [assignments, setAssignments] = useState([]);
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [filter, setFilter] = useState("");

  // Load
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("assignments"));
    if (data) setAssignments(data);
  }, []);

  // Save
  useEffect(() => {
    localStorage.setItem("assignments", JSON.stringify(assignments));
  }, [assignments]);

  // Status
  const getStatus = (item) => {
    if (item.status === "Submitted") return "Submitted";
    const today = new Date();
    const due = new Date(item.date);
    return due < today ? "Late" : "Pending";
  };

  // Add
  const handleAdd = () => {
    if (!name || !roll || !title || !subject || !date) {
      alert("Fill all fields");
      return;
    }

    const newItem = {
      id: Date.now(),
      name,
      roll,
      title,
      subject,
      date,
      status: "Pending",
    };

    setAssignments([...assignments, newItem]);

    setName("");
    setRoll("");
    setTitle("");
    setSubject("");
    setDate("");
  };

  // Update
  const changeStatus = (id, value) => {
    setAssignments(
      assignments.map((a) =>
        a.id === id ? { ...a, status: value } : a
      )
    );
  };

  // Delete
  const deleteItem = (id) => {
    setAssignments(assignments.filter((a) => a.id !== id));
  };

  // Filter
  const filtered = assignments.filter((a) =>
    a.subject.toLowerCase().includes(filter.toLowerCase())
  );

  // Counts
  const submitted = assignments.filter(
    (a) => getStatus(a) === "Submitted"
  ).length;
  const pending = assignments.filter(
    (a) => getStatus(a) === "Pending"
  ).length;
  const late = assignments.filter(
    (a) => getStatus(a) === "Late"
  ).length;

  return (
    <div className="container">
      <h1>📊 Assignment Dashboard</h1>

      {/* FORM */}
      <div className="form">
        <input
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Roll No"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
        />

        <input
          placeholder="Assignment Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button onClick={handleAdd}>Add</button>
      </div>

      {/* Filter */}
      <input
        className="filter"
        placeholder="Search by subject..."
        onChange={(e) => setFilter(e.target.value)}
      />

      {/* Cards */}
      <div className="cards">
        <div className="card green">✅ Submitted: {submitted}</div>
        <div className="card blue">⏳ Pending: {pending}</div>
        <div className="card red">⚠️ Late: {late}</div>
      </div>

      {/* TABLE */}
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Roll No</th>
            <th>Title</th>
            <th>Subject</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Update</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((item) => {
            const status = getStatus(item);

            return (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.roll}</td>
                <td>{item.title}</td>
                <td>{item.subject}</td>
                <td>{item.date}</td>
                <td>{status}</td>

                <td>
                  <select
                    value={item.status}
                    onChange={(e) =>
                      changeStatus(item.id, e.target.value)
                    }
                  >
                    <option>Pending</option>
                    <option>Submitted</option>
                    <option>Late</option>
                  </select>
                </td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteItem(item.id)}
                  >
                    ❌
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default App;

