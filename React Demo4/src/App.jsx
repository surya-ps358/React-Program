import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import College from './CollegeData'

function App() {
  const CollegeData = [
    {
      name: "MMN",
      city: "Nilanga",
      website: "www.mmn.com",
      student: [
        { name: "Pandurang", Age: "23", email: "surya@gmail.com" },
        { name: "Shivam", Age: "21", email: "shinde@gmail.com" },
        { name: "Imran", Age: "22", email: "sayyad@gmail.com" },
        { name: "Rushikesh", Age: "22", email: "rushi@gmail.com" },
      ],
    },
    {
      name: "COCSIT",
      city: "Latur",
      website: "www.cocsit.com",
      student: [
        { name: "Pandurang", Age: "23", email: "surya@gmail.com" },
        { name: "Shivam", Age: "21", email: "shinde@gmail.com" },
        { name: "Imran", Age: "22", email: "sayyad@gmail.com" },
        { name: "Rushikesh", Age: "22", email: "rushi@gmail.com" },
      ],
    },
    {
      name: "NIT",
      city: "Hyderabad",
      website: "www.nit.com",
      student: [
        { name: "Pandurang", Age: "23", email: "surya@gmail.com" },
        { name: "Shivam", Age: "21", email: "shinde@gmail.com" },
        { name: "Imran", Age: "22", email: "sayyad@gmail.com" },
        { name: "Rushikesh", Age: "22", email: "rushi@gmail.com" },
      ],
    },
  ];

  return (
    <>
      {CollegeData.map((college, index) => (
        <div key={index}>
          <College college={college} />
        </div>
      ))}
    </>
  );
}

export default App;
