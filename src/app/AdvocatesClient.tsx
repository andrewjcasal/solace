"use client";

import { useState } from "react";
import AdvocateRow from "./AdvocateRow";
import { Advocate } from "../types/advocate";

const columns = [
  "First Name",
  "Last Name",
  "City",
  "Degree",
  "Specialties",
  "Years of Experience",
  "Phone Number",
];

export default function AdvocatesClient({
  initialAdvocates,
}: {
  initialAdvocates: Advocate[];
}) {
  const [filteredAdvocates, setFilteredAdvocates] =
    useState<Advocate[]>(initialAdvocates);

  const onChange = (e) => {
    const searchTerm = e.target.value;

    document.getElementById("search-term").innerHTML = searchTerm;

    console.log("filtering advocates...");
    const filtered = initialAdvocates.filter((advocate) => {
      return (
        advocate.firstName.includes(searchTerm) ||
        advocate.lastName.includes(searchTerm) ||
        advocate.city.includes(searchTerm) ||
        advocate.degree.includes(searchTerm) ||
        advocate.specialties.includes(searchTerm) ||
        advocate.yearsOfExperience.includes(searchTerm)
      );
    });

    setFilteredAdvocates(filtered);
  };

  const onClick = () => {
    console.log(initialAdvocates);
    setFilteredAdvocates(initialAdvocates);
  };

  return (
    <main style={{ margin: "24px" }}>
      <h1>Solace Advocates</h1>
      <br />
      <br />
      <div>
        <p>Search</p>
        <p>
          Searching for: <span id="search-term"></span>
        </p>
        <input style={{ border: "1px solid black" }} onChange={onChange} />
        <button onClick={onClick}>Reset Search</button>
      </div>
      <br />
      <br />
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredAdvocates.map((advocate) => (
            <AdvocateRow key={advocate.id} advocate={advocate} />
          ))}
        </tbody>
      </table>
    </main>
  );
}
