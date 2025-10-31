import React, { useState } from "react";

function Profile() {
  const [showFiltered, setShowFiltered] = useState(false);

  const education = [
    { id: 1, qualification: "SSLC", school: "VVV", board: "CBSE", mark: 55 },
    {
      id: 2,
      qualification: "+2",
      school: "BEM GHSS",
      board: "KERALA STATE",
      mark: 95,
    },
    {
      id: 3,
      qualification: "BTECH CSE",
      school: "KMCTCEW",
      board: "APJ",
      mark: 75,
    },
  ];

  const filteredEducation = education.filter(
    (edu) => edu.mark >= 60 && edu.qualification && edu.school
  );

  const educationFilter = showFiltered ? filteredEducation : education;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-3xl font-bold text-center mb-8 text-blue-700">
        My Profile
      </h2>

      <div className="flex lg:flex-row justify-center gap-8">
        <div className="bg-white shadow-lg rounded-lg overflow-hidden w-full lg:w-1/3">
          <img
            src="https://www.profilebakery.com/wp-content/uploads/2025/05/Profile-Picture-before-796x1024.jpg"
            alt="Profile"
            className="w-full h-72 object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2">Malala Yousafzai</h3>
            <p className="text-gray-700 mb-4">
              Malala Yousafzai is a globally renowned activist from Pakistan who
              bravely advocates for girls' right to education. She gained
              international prominence after surviving a Taliban attack at the
              age of 15 for speaking out against their ban on female schooling.
            </p>
            <p className="text-sm text-gray-600 font-medium mb-4">
              Hobbies: Reading Books, Driving, Dancing
            </p>
            <a href="https://github.com/Malavika2506/My_Portfolio">
              <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Visit my profile
              </button>
            </a>
          </div>
        </div>

        <div className="w-full lg:w-2/3">
          <h2 className="text-2xl font-semibold mb-4 text-blue-700">
            Education Details
          </h2>
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-green-200 text-blue">
              <tr>
                <th className="py-3 px-4 text-left">Sl</th>
                <th className="py-3 px-4 text-left">Qualification</th>
                <th className="py-3 px-4 text-left">School/College</th>
                <th className="py-3 px-4 text-left">Board</th>
                <th className="py-3 px-4 text-left">Mark %</th>
              </tr>
            </thead>
            <tbody>
              {educationFilter.map((edu) => (
                <tr key={edu.id} className="border-b hover:bg-gray-100">
                  <td className="py-2 px-4">{edu.id}</td>
                  <td className="py-2 px-4">{edu.qualification}</td>
                  <td className="py-2 px-4">{edu.school}</td>
                  <td className="py-2 px-4">{edu.board}</td>
                  <td className="py-2 px-4">{edu.mark}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Filter Button */}
          <div className="mt-6 text-center">
            <button
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
              onClick={() => setShowFiltered(!showFiltered)}
            >
              {showFiltered ? "Show All" : "Filter ≥ 60%"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
