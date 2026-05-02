import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "",
    customStatus: "",
    date: ""
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("jobs")) || [];
    setJobs(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (e) => {
    e.preventDefault();

    if (!form.company || !form.role) return;

    const finalStatus =
      form.status === "Other" ? form.customStatus : form.status;

    setJobs([
      ...jobs,
      {
        company: form.company,
        role: form.role,
        status: finalStatus,
        date: form.date,
        id: Date.now()
      }
    ]);

    setForm({
      company: "",
      role: "",
      status: "",
      customStatus: "",
      date: ""
    });
  };

  const updateStatus = (id, status) => {
    const updated = jobs.map(job =>
      job.id === id ? { ...job, status } : job
    );
    setJobs(updated);
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter(job => job.id !== id));
  };

  return (
    <div className="container">
      <h2>Job Application Tracker</h2>

      <form onSubmit={addJob} className="form">
        <input
          placeholder="Company"
          value={form.company}
          onChange={e => setForm({ ...form, company: e.target.value })}
        />

        <input
          placeholder="Role"
          value={form.role}
          onChange={e => setForm({ ...form, role: e.target.value })}
        />

        <input
          type="date"
          value={form.date}
          onChange={e => setForm({ ...form, date: e.target.value })}
        />

        {/* ✅ Dropdown with realistic stages */}
        <select
          value={form.status}
          onChange={e => setForm({ ...form, status: e.target.value })}
        >
          <option value="">Select Status</option>
          <option>Applied</option>
          <option>Application Viewed</option>
          <option>HR Screening</option>
          <option>Technical Round 1</option>
          <option>Technical Round 2</option>
          <option>Managerial Round</option>
          <option>Final Interview</option>
          <option>Offer Received</option>
          <option>Rejected</option>
          <option>Other</option>
        </select>

        {/* ✅ Show custom input only when "Other" selected */}
        {form.status === "Other" && (
          <input
            placeholder="Enter custom status"
            value={form.customStatus}
            onChange={e =>
              setForm({ ...form, customStatus: e.target.value })
            }
          />
        )}

        <button type="submit">Add</button>
      </form>

      <ul>
        {jobs.map(job => (
          <li key={job.id}>
            <b>{job.company}</b> - {job.role} - {job.status || "No status"}
            <br />
            <button onClick={() => updateStatus(job.id, "Interview")}>
              Interview
            </button>
            <button onClick={() => updateStatus(job.id, "Offer")}>
              Offer
            </button>
            <button onClick={() => updateStatus(job.id, "Rejected")}>
              Reject
            </button>
            <button onClick={() => deleteJob(job.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;