import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import { Building2, Upload } from "lucide-react";
import axios from "axios";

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

  const [logo, setLogo] = useState(null);
  const [logoUploaded, setLogoUploaded] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const uploadLogo = async () => {
    if (!logo) return alert("Choose a logo first");

    const data = new FormData();
    data.append("logo", logo);
    data.append("employerId", formData.employerId);

    try {
      await axios.post("http://localhost:8080/api/employer/uploadLogo", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setLogoUploaded(true);
      alert("Company logo uploaded!");
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    }
  };

  const saveProfile = async () => {
    try {
      await axios.post("http://localhost:8080/api/employer/save", formData);
      alert("Profile saved successfully!");
    } catch (error) {
      console.error(error);
      alert("Error saving profile");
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

          {/* Form Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <Input label="Company Name *" name="companyName" onChange={handleChange} />
            <Input label="HR Name *" name="hrName" onChange={handleChange} />

            <Input label="HR Email *" name="hrEmail" value={formData.hrEmail} onChange={handleChange} />
            <Input label="Phone *" name="phone" onChange={handleChange} />

            <Input label="Industry *" name="industry" onChange={handleChange} />
            <Input label="Company Size" name="companySize" onChange={handleChange} />
            <Input label="Address" name="address" onChange={handleChange} />

          </div>

          {/* Logo Upload */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold mb-2">Company Logo</h2>

            <input type="file" onChange={(e) => setLogo(e.target.files[0])} />
            <button
              onClick={uploadLogo}
              className="mt-3 bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
            >
              <Upload size={18} /> Upload Logo
            </button>

            {logoUploaded && (
              <p className="text-green-600 text-sm mt-2">Logo uploaded ✔</p>
            )}
          </div>

          <button
            onClick={saveProfile}
            className="mt-8 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold"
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
