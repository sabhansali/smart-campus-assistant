import React from "react";

const Navbar = ({ currentPage, setCurrentPage }) => (
  <header className="bg-[#5F8B4C] text-white p-4 sm:p-6 shadow-md">
    <div className="container mx-auto flex justify-between items-center flex-wrap">
      <span
        className="text-2xl font-bold cursor-pointer"
        onClick={() => setCurrentPage("Home")}
      >
        Smart Campus Assistant
      </span>
      <nav className="hidden md:flex space-x-4 mt-2 md:mt-0">
        {["Home", "Timetable", "Search", "ReportIssue", "Chatbot"].map(
          (page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className="hover:underline"
            >
              {page}
            </button>
          )
        )}
      </nav>
    </div>
  </header>
);

export default Navbar;