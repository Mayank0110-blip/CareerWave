import React from "react";

const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-r from-amber-600 to-indigo-700 text-white">
        <h1 className="text-5xl font-bold mb-4">Find Your Dream Job Today</h1>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          Explore thousands of opportunities and take the next step in your career journey.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-100">
            Browse Jobs
          </button>
          <button className="bg-amber-500 px-6 py-3 rounded-full font-semibold hover:bg-blue-400">
            Post a Job
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-10">Popular Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {["Software Development", "Design", "Marketing", "Finance"].map(
            (category, index) => (
              <div
                key={index}
                className="bg-white shadow-md p-6 rounded-xl text-center hover:shadow-lg transition"
              >
                <h3 className="font-semibold text-lg mb-2">{category}</h3>
                <p className="text-gray-500 text-sm">120+ Jobs Available</p>
              </div>
            )
          )}
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 bg-gray-100 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-10">Featured Jobs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Frontend Developer",
              company: "Google",
              location: "Bangalore, India",
            },
            {
              title: "UI/UX Designer",
              company: "Adobe",
              location: "Remote",
            },
            {
              title: "Backend Engineer",
              company: "Amazon",
              location: "Hyderabad, India",
            },
          ].map((job, index) => (
            <div
              key={index}
              className="bg-white shadow-md p-6 rounded-xl hover:shadow-lg transition"
            >
              <h3 className="font-semibold text-xl mb-2">{job.title}</h3>
              <p className="text-gray-600 mb-1">{job.company}</p>
              <p className="text-gray-500 text-sm mb-4">{job.location}</p>
              <button className="bg-amber-600 text-white px-4 py-2 rounded-md hover:bg-amber-500">
                View Details
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 bg-gray-800 text-white">
        <p>© {new Date().getFullYear()} JobPortal — All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
