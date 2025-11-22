import React, { useState } from "react";
import axios from "axios";
import { UserRound, Upload } from "lucide-react";
import Sidebar from "../components/Sidebar";

export default function MyProfile() {
  const [cvUploaded, setCvUploaded] = useState(false);
  const [skill, setSkill] = useState("");
  const [skills, setSkills] = useState([]);

  const [formData, setFormData] = useState({
    studentId: "hyujj",
    fullName: "Grade Mate",
    email: "grademateuae@gmail.com",
    phone: "856432567",
    department: "",
    year: "",
    gpa: "",
    status: "Interviewing",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddSkill = () => {
    if (skill.trim() !== "") {
      setSkills([...skills, skill]);
      setSkill("");
    }
  };

  const handleSubmit = async () => {
    try {
      const response = await axios.post("http://localhost:8080/api/profile/save", {
        ...formData,
        skills,
      });

      alert(response.data.message);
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
          <UserRound size={32} /> My Profile
        </h1>
        <p className="text-gray-600 mb-8">Update your personal information</p>

        <div className="bg-white p-8 rounded-xl shadow-sm border max-w-5xl mx-auto">
          <h2 className="text-xl font-bold mb-6">Personal Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Student ID *" name="studentId" value={formData.studentId} onChange={handleChange} />
            <Input label="Full Name *" name="fullName" value={formData.fullName} onChange={handleChange} />
            <Input label="Email *" name="email" value={formData.email} onChange={handleChange} />
            <Input label="Phone" name="phone" value={formData.phone} onChange={handleChange} />
            <Select label="Department *" name="department" options={["Computer Science", "Business", "Engineering"]} onChange={handleChange} />
            <Select label="Academic Year *" name="year" options={["1st Year", "2nd Year", "3rd Year", "4th Year"]} onChange={handleChange} />
            <Input label="GPA" name="gpa" value={formData.gpa} onChange={handleChange} />
          </div>

          <div className="mt-6">
            <label className="text-sm font-semibold">Skills</label>
            <div className="flex gap-2 mt-2">
              <input
                placeholder="Add a skill"
                value={skill}
                onChange={(e) => setSkill(e.target.value)}
                className="border p-3 rounded-lg flex-1"
              />
              <button
                onClick={handleAddSkill}
                className="bg-green-600 text-white px-4 rounded-lg font-semibold"
              >
                +
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mt-3">
              {skills.map((s, i) => (
                <span key={i} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <button
            className="mt-8 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
            onClick={handleSubmit}
          >
            Save Changes
          </button>
        </div>
      </main>
    </div>
  );
}

/* INPUT COMPONENT */
function Input({ label, name, value, onChange }) {
  return (
    <div>
      <label className="text-sm font-semibold">{label}</label>
      <input name={name} value={value} onChange={onChange} className="border p-3 rounded-lg w-full mt-1" />
    </div>
  );
}

/* SELECT COMPONENT */
function Select({ label, name, options, onChange }) {
  return (
    <div>
      <label className="text-sm font-semibold">{label}</label>
      <select name={name} onChange={onChange} className="border p-3 rounded-lg w-full mt-1">
        <option disabled>Select</option>
        {options.map((o, i) => <option key={i}>{o}</option>)}
      </select>
    </div>
  );
}
