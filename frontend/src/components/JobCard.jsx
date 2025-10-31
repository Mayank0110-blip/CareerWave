import React from "react";
import axios from "axios";

const JobCard = ({ job, onDelete }) => {
  const handleDelete = async () => {
    const token = localStorage.getItem("token");
    await axios.delete(`http://localhost:5000/api/jobs/${job._id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    onDelete();
  };

  return (
    <div className="p-4 border rounded-lg shadow-md bg-white">
      <h3 className="text-xl font-semibold text-blue-800">{job.title}</h3>
      <p className="text-gray-700">{job.description}</p>
      <p className="text-sm text-gray-500">
        📍 {job.location} | 💰 {job.salary || "N/A"}
      </p>
      <button
        onClick={handleDelete}
        className="mt-2 text-red-500 hover:text-red-700"
      >
        Delete
      </button>
    </div>
  );
};

export default JobCard;
