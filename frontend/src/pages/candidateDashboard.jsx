import { useEffect, useState } from "react";
import API from "../api/axiosInstance";
import { toast } from "react-toastify";

const CandidateDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data } = await API.get("/api/jobs");
        setJobs(data);
      } catch (error) {
        console.error("Error fetching jobs:", error);
        toast.error("Failed to load jobs");
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  if (loading) return <p className="text-center mt-10 text-gray-600">Loading jobs...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Available Jobs</h1>

      {jobs.length === 0 ? (
        <p className="text-center text-gray-500">No jobs available right now.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-2">{job.title}</h2>
              <p className="text-gray-600 mb-2">{job.description}</p>
              <p className="text-gray-500 mb-1">
                <strong>Company:</strong> {job.company || "N/A"}
              </p>
              <p className="text-gray-500 mb-1">
                <strong>Location:</strong> {job.location || "Remote"}
              </p>
              <p className="text-gray-500 mb-3">
                <strong>Posted by:</strong> {job.createdBy?.name || "Unknown"}
              </p>

              <button
                className="w-full bg-amber-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                onClick={() => toast.info("Applied successfully! (Demo)")}
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CandidateDashboard;
