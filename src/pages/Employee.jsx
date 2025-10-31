import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

function Employee() {
  const [Users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCompany, setSelectedCompany] = useState("");
  const [filterBiz, setFilterBiz] = useState(false);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  const filteredUsers = Users.filter((user) => {
    const matchName = user.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCompany = selectedCompany ? user.company.name === selectedCompany : true;
    const matchBiz = filterBiz ? user.email.endsWith(".biz") : true;
    return matchName && matchCompany && matchBiz;
  });

  const companyOptions = [...new Set(Users.map((user) => user.company.name))];

  return (
    <div>
      <h1 className="mt-9 flex justify-center mb-7">Employee Dashboard</h1>

      <div className="d-flex gap-1 mb-3 px-1">
        <input
          className="form-control"
          type="text"
          placeholder="Search by name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="form-select"
          value={selectedCompany}
          onChange={(e) => setSelectedCompany(e.target.value)}
        >
          <option value="">All Companies</option>
          {companyOptions.map((company, index) => (
            <option key={index} value={company}>{company}</option>
          ))}
        </select>

        <button
          className="btn btn-outline-info"
          onClick={() => setFilterBiz(!filterBiz)}
        >
          {filterBiz ? "Show All Emails" : "Filter .biz Emails"}
        </button>
      </div>

      <table className="table table-dark table-striped mt-7 w-100">
        <thead>
          <tr>
            <th scope="col">id</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Company Name</th>
            <th scope="col">For more details</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((User) => (
            <tr key={User.id}>
              <td>{User.id}</td>
              <td>{User.name}</td>
              <td>{User.email}</td>
              <td>{User.company.name}</td>
              <td>
                <NavLink
                  to={`/dashboard/users/${User.id}`}
                  className="cursor-pointer bg-blue-500 hover:bg-blue-600 hover:shadow-lg text-white w-29 h-10 rounded-xl flex flex-col items-center justify-center transition duration-300 transform hover:scale-105"
                >
                  For more details
                </NavLink>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Employee;
