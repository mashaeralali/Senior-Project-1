import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import { Building2 } from "lucide-react";

export default function EmployerProfile() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [formData, setFormData] = useState({
    employerId: user?._id,
    companyName: "",
    hrName: "",
    hrEmail: user?.email,
    phone: "",
    industry: "",
    companySize: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ⭐ SAVE PROFILE USING FETCH
  const saveProfile = async () => {
    try {
      const res = await fetch("https://interntrack-server-sptb.onrender.com/api/employer/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        alert("Profile saved successfully!");
      } else {
        alert(data.message || "Error saving profile");
      }
    } catch (error) {
      console.error(error);
      alert("Server unreachable");
    }
  };

  return (
    <div className="flex bg-gray-50">
      <Sidebar />

      <main className="flex-1 ml-64 p-10 min-h-screen overflow-y-auto">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Building2 size={32} /> Employer Profile
        </h1>
        <p className="text-gray-600 mb-8">Update your company details</p>

        <div className="bg-white p-8 rounded-xl border shadow-sm max-w-5xl mx-auto">
          <h2 className="text-xl font-bold mb-6">Company Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <Input label="Company Name *" name="companyName" onChange={handleChange} />
            <Input label="HR Name *" name="hrName" onChange={handleChange} />

            <Input label="HR Email *" name="hrEmail" value={formData.hrEmail} onChange={handleChange} />
            <Input label="Phone *" name="phone" onChange={handleChange} />

            <Input label="Industry *" name="industry" onChange={handleChange} />
            <Input label="Company Size" name="companySize" onChange={handleChange} />
            <Input label="Address" name="address" onChange={handleChange} />
          </div>

          <button
            onClick={saveProfile}
            className="mt-8 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
          >
            Save Profile
          </button>
        </div>
      </main>
    </div>
  );
}

function Input({ label, name, value, onChange }) {
  return (
    <div>
      <label className="text-sm font-semibold">{label}</label>
      <input
        name={name}
        value={value}
        onChange={onChange}
        className="border p-3 rounded-lg w-full mt-1"
      />
    </div>
  );
}
