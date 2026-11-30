import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);

  const [form, setForm] = useState({
    name: "",
    company: "",
    rating: 5,
    message: "",
  });

  const fetchTestimonials = async () => {
    try {
      const res = await fetch(`${API_URL}/api/testimonials`);
      const data = await res.json();

      if (res.ok && data.success) {
        setTestimonials(data.testimonials || []);
      }
    } catch (error) {
      console.error("Fetch Testimonials Error:", error);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const addTestimonial = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_URL}/api/testimonials`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "Unable to add testimonial.");
        return;
      }

      alert("Testimonial Added Successfully!");

      setForm({
        name: "",
        company: "",
        rating: 5,
        message: "",
      });

      fetchTestimonials();
    } catch (error) {
      console.error("Add Testimonial Error:", error);
      alert("Server Error");
    }
  };

  const deleteTestimonial = async (id) => {
    if (!window.confirm("Delete testimonial?")) return;

    try {
      const res = await fetch(`${API_URL}/api/testimonials/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "Unable to delete testimonial.");
        return;
      }

      fetchTestimonials();
    } catch (error) {
      console.error("Delete Testimonial Error:", error);
      alert("Server Error");
    }
  };

  return (
    <>
      <Sidebar />

      <div
        style={{
          marginLeft: "260px",
          minHeight: "100vh",
          background: "#08101f",
          color: "#fff",
          padding: "30px",
        }}
      >
        <h1
          style={{
            color: "#00C2FF",
            marginBottom: "20px",
          }}
        >
          ⭐ Testimonials Management
        </h1>

        <div
          style={{
            background: "#111827",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "30px",
          }}
        >
          <form onSubmit={addTestimonial}>
            <input
              type="text"
              placeholder="Customer Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "10px",
                borderRadius: "8px",
                border: "none",
              }}
            />

            <input
              type="text"
              placeholder="Company"
              value={form.company}
              onChange={(e) =>
                setForm({ ...form, company: e.target.value })
              }
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "10px",
                borderRadius: "8px",
                border: "none",
              }}
            />

            <input
              type="number"
              min="1"
              max="5"
              value={form.rating}
              onChange={(e) =>
                setForm({ ...form, rating: e.target.value })
              }
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "10px",
                borderRadius: "8px",
                border: "none",
              }}
            />

            <textarea
              rows="4"
              placeholder="Review Message"
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "10px",
                borderRadius: "8px",
                border: "none",
              }}
            />

            <button
              type="submit"
              style={{
                background: "#00C2FF",
                color: "#fff",
                border: "none",
                padding: "12px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Add Testimonial
            </button>
          </form>
        </div>

        <h2>All Testimonials</h2>

        {testimonials.length === 0 ? (
          <p>No testimonials found.</p>
        ) : (
          testimonials.map((item) => (
            <div
              key={item._id}
              style={{
                background: "#111827",
                padding: "20px",
                borderRadius: "12px",
                marginBottom: "15px",
              }}
            >
              <h3>{item.name}</h3>
              <p>{item.company}</p>
              <p>{"⭐".repeat(item.rating)}</p>
              <p>{item.message}</p>

              <button
                onClick={() => deleteTestimonial(item._id)}
                style={{
                  background: "#ef4444",
                  color: "#fff",
                  border: "none",
                  padding: "10px 15px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Testimonials;