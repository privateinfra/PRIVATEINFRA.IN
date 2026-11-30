import { useState } from "react";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

function TestimonialsSection() {
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    company: "",
    rating: 5,
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.message.trim()) {
      alert("Please enter your name and review.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${API_URL}/api/testimonials`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "Unable to submit review.");
        return;
      }

      alert("Thank you! Your review has been submitted.");

      setForm({
        name: "",
        company: "",
        rating: 5,
        message: "",
      });

      setShowForm(false);
    } catch (error) {
      console.error("Review Submit Error:", error);
      alert("Server Error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      style={{
        background: "#f8fafc",
        padding: "120px 20px",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "auto" }}>
        <h2
          style={{
            fontSize: "60px",
            fontWeight: "700",
            color: "#08101f",
            marginBottom: "20px",
          }}
        >
          Client Testimonials
        </h2>

        <p
          style={{
            color: "#64748b",
            fontSize: "22px",
            marginBottom: "80px",
          }}
        >
          Don't just take our word for it - hear what our
          clients have to say
        </p>

        <p
          style={{
            color: "#64748b",
            fontSize: "18px",
            marginBottom: "40px",
          }}
        >
          No reviews yet. Be the first to share your experience!
        </p>

        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          style={{
            background: "#0f172a",
            color: "#fff",
            border: "none",
            padding: "16px 40px",
            borderRadius: "10px",
            fontSize: "18px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          + Write a Review
        </button>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            style={{
              marginTop: "50px",
              background: "#fff",
              padding: "30px",
              borderRadius: "15px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              textAlign: "left",
            }}
          >
            <input
              type="text"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              style={inputStyle}
            />

            <input
              type="text"
              placeholder="Company Name"
              value={form.company}
              onChange={(e) =>
                setForm({ ...form, company: e.target.value })
              }
              style={inputStyle}
            />

            <select
              value={form.rating}
              onChange={(e) =>
                setForm({ ...form, rating: Number(e.target.value) })
              }
              style={inputStyle}
            >
              <option value={5}>⭐⭐⭐⭐⭐</option>
              <option value={4}>⭐⭐⭐⭐</option>
              <option value={3}>⭐⭐⭐</option>
              <option value={2}>⭐⭐</option>
              <option value={1}>⭐</option>
            </select>

            <textarea
              placeholder="Write your review..."
              rows="5"
              required
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              style={inputStyle}
            />

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                background: "#00C2FF",
                color: "#fff",
                border: "none",
                padding: "14px",
                borderRadius: "10px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              {loading ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "15px",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  fontSize: "16px",
};

export default TestimonialsSection;