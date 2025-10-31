import React, { useEffect, useState } from "react";
import axios from "axios";
import JobForm from "../components/JobForm";
import JobCard from "../components/JobCard";

const EmployeeDashboard = () => {
  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {
    const res = await axios.get("http://localhost:5000/api/jobs");
    setJobs(res.data);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">
        CareerWave Employee Dashboard
      </h1>

      <JobForm onJobCreated={fetchJobs} />

      <h2 className="text-2xl mt-8 mb-4 font-semibold">Posted Jobs</h2>
      <div className="grid gap-4">
        {jobs.map((job) => (
          <JobCard key={job._id} job={job} onDelete={fetchJobs} />
        ))}
      </div>
    </div>
  );
};

export default EmployeeDashboard;
