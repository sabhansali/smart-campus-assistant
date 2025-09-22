import React, { useState } from "react";
import HomePage from "./components/Home.jsx";
import TimetablePage from "./components/Timetable.jsx";
import SearchPage from "./components/Search.jsx";
import ReportIssuePage from "./components/ReportIssue.jsx";
import ChatbotPage from "./components/Chatbot.jsx";
import Navbar from "./components/Navbar.jsx";

const App = () => {
  const [currentPage, setCurrentPage] = useState("Home");

  const renderPage = () => {
    switch (currentPage) {
      case "Home":
        return <HomePage setCurrentPage={setCurrentPage} />;
      case "Timetable":
        return <TimetablePage />;
      case "Search":
        return <SearchPage />;
      case "ReportIssue":
        return <ReportIssuePage />;
      case "Chatbot":
        return <ChatbotPage />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FFDDAB] font-sans text-gray-800">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="container mx-auto p-4 sm:p-8">{renderPage()}</main>
      <footer className="bg-[#945034] text-white p-4 sm:p-6 text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Smart Campus Assistant
        </p>
      </footer>
    </div>
  );
};

export default App;