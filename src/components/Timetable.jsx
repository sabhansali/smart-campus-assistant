import React from "react";

const TimetablePage = () => {
  const timetable = [
    ["Time", "Mon", "Tue", "Wed", "Thu", "Fri"],
    ["9-10 AM", "Maths", "Physics", "Chemistry", "English", "CS"],
    ["10-11 AM", "CS", "English", "Maths", "Physics", "Chemistry"],
    ["11-12 PM", "Break", "Break", "Break", "Break", "Break"],
    ["12-1 PM", "Chemistry", "CS", "Maths", "Physics", "English"],
  ];

  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-[#945034]">
      <h1 className="text-3xl font-bold text-[#5F8B4C] mb-6">Weekly Timetable</h1>
      <div className="overflow-x-auto">
        <table className="table-auto border border-gray-300 rounded-lg overflow-hidden w-full">
          <thead>
            <tr className="bg-[#5F8B4C] text-white">
              {timetable[0].map((h, i) => (
                <th key={i} className="px-6 py-3 border border-gray-300">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timetable.slice(1).map((row, i) => (
              <tr key={i} className="text-center bg-white hover:bg-[#FFDDAB]">
                {row.map((cell, j) => (
                  <td key={j} className="px-6 py-3 border border-gray-300">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TimetablePage;