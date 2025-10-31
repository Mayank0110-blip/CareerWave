import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-16 px-6">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-bold text-blue-700 mb-4">
          About <span className="text-blue-500">CareerWave</span>
        </h1>
        <p className="text-gray-600 text-lg">
          Empowering job seekers and employers through a seamless, transparent, and tech-driven hiring experience.
        </p>
      </div>

      {/* Mission */}
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md p-8 mb-10">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">Our Mission</h2>
        <p className="text-gray-700 leading-relaxed">
          At <strong>CareerWave</strong>, our mission is to simplify the recruitment process by bridging the gap between
          candidates and employers. We aim to help individuals find meaningful opportunities and companies hire top talent
          efficiently and effectively.
        </p>
      </div>

      {/* Vision */}
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md p-8 mb-10">
        <h2 className="text-2xl font-semibold text-green-600 mb-3">Our Vision</h2>
        <p className="text-gray-700 leading-relaxed">
          Our vision is to create a smart job-matching ecosystem where skill meets opportunity.
          <strong> CareerWave</strong> leverages technology to build trust, speed, and accuracy in the hiring process
          — helping both candidates and organizations grow together.
        </p>
      </div>

      {/* Technology Stack */}
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md p-8 mb-10">
        <h2 className="text-2xl font-semibold text-purple-600 mb-3">Technology Stack</h2>
        <ul className="list-disc ml-6 text-gray-700 leading-relaxed">
          <li><strong>Frontend:</strong> React.js and Tailwind CSS for a responsive and modern UI.</li>
          <li><strong>Backend:</strong> Node.js and Express.js to handle API and authentication logic.</li>
          <li><strong>Database:</strong> MongoDB for secure and scalable data management.</li>
          <li><strong>Authentication:</strong> JSON Web Tokens (JWT) to ensure user security.</li>
        </ul>
      </div>

      {/* Closing Section */}
      <div className="max-w-3xl mx-auto text-center mt-8">
        <p className="text-gray-500 italic text-lg">
          “CareerWave — riding the wave of opportunities toward your dream career.”
        </p>
      </div>
    </div>
  );
};

export default About;
