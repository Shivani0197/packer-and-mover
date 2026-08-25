import { useState } from "react";

export default function MovingForm() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    date: "",
    from: "",
    to: "",
  });

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const submitForm = (e) => {
    e.preventDefault();

    console.log("Moving enquiry:", form);

    alert(
      "Thank you! Your moving enquiry has been submitted."
    );
  };

  return (
    <form
      onSubmit={submitForm}
      className="rounded-2xl border border-white/30 bg-white/10 p-5 shadow-2xl backdrop-blur-md sm:p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          required
          value={form.name}
          onChange={(e) =>
            updateField("name", e.target.value)
          }
          placeholder="Name"
          className="rounded-lg border-0 bg-white px-4 py-3 text-sm text-gray-800 outline-none ring-0 placeholder:text-gray-400 focus:ring-2 focus:ring-yellow-400"
        />

        <input
          required
          value={form.mobile}
          onChange={(e) =>
            updateField("mobile", e.target.value)
          }
          placeholder="Mobile"
          type="tel"
          className="rounded-lg border-0 bg-white px-4 py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-yellow-400"
        />

        <input
          value={form.email}
          onChange={(e) =>
            updateField("email", e.target.value)
          }
          placeholder="Email"
          type="email"
          className="rounded-lg border-0 bg-white px-4 py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-yellow-400"
        />

        <input
          required
          value={form.date}
          onChange={(e) =>
            updateField("date", e.target.value)
          }
          type="date"
          className="rounded-lg border-0 bg-white px-4 py-3 text-sm text-gray-500 outline-none focus:ring-2 focus:ring-yellow-400"
        />

        <textarea
          required
          value={form.from}
          onChange={(e) =>
            updateField("from", e.target.value)
          }
          placeholder="Shifting From Address"
          rows={3}
          className="sm:col-span-2 rounded-lg border-0 bg-white px-4 py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-yellow-400"
        />

        <textarea
          required
          value={form.to}
          onChange={(e) =>
            updateField("to", e.target.value)
          }
          placeholder="Shifting To Address"
          rows={3}
          className="sm:col-span-2 rounded-lg border-0 bg-white px-4 py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-yellow-400"
        />

        <button
          type="submit"
          className="sm:col-span-2 rounded-lg bg-yellow-400 px-6 py-3 font-bold text-gray-900 shadow-lg transition hover:bg-yellow-300 hover:shadow-xl"
        >
          Get Free Quote
        </button>
      </div>
    </form>
  );
}