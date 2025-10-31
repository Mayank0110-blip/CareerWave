import React, { useState } from "react";
import axios from "axios";

const JobForm = ({ onJobCreated }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    salary: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5000/api/jobs", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Job posted successfully!");
      setFormData({ title: "", description: "", location: "", salary: "" });
      onJobCreated();
    } catch (error) {
      alert("Failed to post job");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-100 p-4 rounded-lg shadow-md space-y-3"
    >
      <h3 className="font-semibold text-xl">Post a New Job</h3>
      <input
        type="text"
        name="title"
        placeholder="Job Title"
        value={formData.title}
        onChange={handleChange}
        className="w-full p-2 border rounded"
      />
      <textarea
        name="description"
        placeholder="Job Description"
        value={formData.description}
        onChange={handleChange}
        className="w-full p-2 border rounded"
      ></textarea>
      <input
        type="text"
        name="location"
        placeholder="Location"
        value={formData.location}
        onChange={handleChange}
        className="w-full p-2 border rounded"
      />
      <input
        type="text"
        name="salary"
        placeholder="Salary (optional)"
        value={formData.salary}
        onChange={handleChange}
        className="w-full p-2 border rounded"
      />
      <button
        type="submit"
        className="bg-amber-600 text-white px-4 py-2 rounded hover:bg-amber-700"
      >
        Post Job
      </button>
    </form>
  );
};

export default JobForm;
