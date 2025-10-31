import { Link } from "react-router-dom";

const Jobs = () => {
  const demoJobs = [
    { id: 1, title: "Frontend Developer", company: "TechNova", location: "Remote", salary: "₹8 LPA" },
    { id: 2, title: "Backend Engineer", company: "DataNest", location: "Bangalore", salary: "₹10 LPA" },
    { id: 3, title: "UI/UX Designer", company: "Designify", location: "Delhi", salary: "₹7 LPA" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-6">
      <h2 className="text-4xl font-bold text-blue-700 text-center mb-10">
        💼 Explore Exciting Opportunities
      </h2>

      {/* Search Bar */}
      <div className="max-w-xl mx-auto mb-10">
        <input
          type="text"
          placeholder="Search jobs, companies, or locations..."
          className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Job Cards */}
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {demoJobs.map((job) => (
          <div
            key={job.id}
            className="bg-white rounded-xl shadow-md p-6 border hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">{job.title}</h3>
            <p className="text-gray-600 mb-1">🏢 {job.company}</p>
            <p className="text-gray-500 mb-1">📍 {job.location}</p>
            <p className="text-blue-600 font-semibold mb-4">💰 {job.salary}</p>

            <Link
              to={`/jobs/${job.id}`}
              className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-all"
            >
              View Details →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Jobs;
