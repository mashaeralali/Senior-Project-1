import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { UserRound, Pencil, X } from "lucide-react";

export default function StudentProfile() {
  const user = JSON.parse(localStorage.getItem("user"));
  const studentId = user?._id;

  const [profile, setProfile] = useState(null);
  const [editOpen, setEditOpen] = useState(false);

  const [formData, setFormData] = useState({
    studentId,
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    department: "",
    year: "",
    gpa: "",
    skills: [],
  });

  const [skillInput, setSkillInput] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await fetch(`https://interntrack-server-sptb.onrender.com/api/student/${studentId}`);
        const data = await res.json();

        if (data.success && data.profile) {
          setProfile(data.profile);
          setFormData(data.profile);
        }
      } catch (err) {
        console.error(err);
      }
    };
    loadProfile();
  }, [studentId]);


  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const addSkill = () => {
    if (skillInput.trim() !== "") {
      setFormData({ ...formData, skills: [...formData.skills, skillInput] });
      setSkillInput("");
    }
  };

  const saveProfile = async () => {
    try {
      const res = await fetch("https://interntrack-server-sptb.onrender.com/api/student/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        alert("Profile updated!");
        setProfile(formData);
        setEditOpen(false);
      } else {
        alert("Error saving profile");
      }
    } catch (err) {
      console.error(err);
      alert("Server unreachable");
    }
  };

  return (
    <div className="flex bg-gray-50">
      <Sidebar />

      <main className="flex-1 ml-64 p-10 min-h-screen">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <UserRound size={32} /> Student Profile
        </h1>
        <p className="text-gray-600 mb-8">Manage your student information</p>

        {/* VIEW MODE */}
        {profile ? (
          <div className="bg-white p-8 rounded-xl border shadow-sm max-w-4xl">
            <div className="flex justify-between">
              <h2 className="text-xl font-bold mb-4">Your Details</h2>
              <button
                onClick={() => setEditOpen(true)}
                className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg"
              >
                <Pencil size={16} /> Edit
              </button>
            </div>

            <Row label="Full Name" value={profile.fullName} />
            <Row label="Email" value={profile.email} />
            <Row label="Phone" value={profile.phone} />
            <Row label="Department" value={profile.department} />
            <Row label="Academic Year" value={profile.year} />
            <Row label="GPA" value={profile.gpa} />
            <Row label="Skills" value={(profile.skills || []).join(", ")} />
          </div>
        ) : (
          <>
            <h2 className="text-xl font-bold mb-4">Add Your Student Info</h2>
            <StudentForm
              formData={formData}
              handleChange={handleChange}
              saveProfile={saveProfile}
              skillInput={skillInput}
              setSkillInput={setSkillInput}
              addSkill={addSkill}
            />
          </>
        )}

        {/* EDIT MODAL */}
        {editOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
            <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-3xl relative">
              <button
                onClick={() => setEditOpen(false)}
                className="absolute top-4 right-4 text-gray-700"
              >
                <X size={22} />
              </button>

              <h2 className="text-xl font-bold mb-4">Edit Profile</h2>

              <StudentForm
                formData={formData}
                handleChange={handleChange}
                saveProfile={saveProfile}
                skillInput={skillInput}
                setSkillInput={setSkillInput}
                addSkill={addSkill}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <p className="mb-2">
      <span className="font-semibold">{label}: </span>
      {value || "Not provided"}
    </p>
  );
}

function StudentForm({ formData, handleChange, saveProfile, skillInput, setSkillInput, addSkill }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      <Input label="Full Name *" name="fullName" value={formData.fullName} onChange={handleChange} />
      <Input label="Email *" name="email" value={formData.email} onChange={handleChange} />
      <Input label="Phone *" name="phone" value={formData.phone} onChange={handleChange} />
      <Input label="Department *" name="department" value={formData.department} onChange={handleChange} />

      <Input label="Academic Year *" name="year" value={formData.year} onChange={handleChange} />
      <Input label="GPA" name="gpa" value={formData.gpa} onChange={handleChange} />

      {/* Skills */}
      <div>
        <label className="text-sm font-semibold">Skills</label>
        <div className="flex gap-2 mt-1">
          <input
            className="border p-3 rounded-lg flex-1"
            placeholder="Add a skill"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
          />
          <button onClick={addSkill} className="bg-green-600 text-white px-4 rounded-lg">
            +
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mt-2">
          {(formData.skills || []).map((s, i) => (
            <span key={i} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
              {s}
            </span>
          ))}
        </div>
      </div>

      <button
        onClick={saveProfile}
        className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold mt-4"
      >
        Save Profile
      </button>
    </div>
  );
}

function Input({ label, name, value, onChange }) {
  return (
    <div>
      <label className="text-sm font-semibold">{label}</label>
      <input
        name={name}
        value={value || ""}
        onChange={onChange}
        className="border p-3 rounded-lg w-full mt-1"
      />
    </div>
  );
}
