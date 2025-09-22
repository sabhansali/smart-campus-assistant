import React from "react";

const HomePage = ({ setCurrentPage }) => (
  <section className="text-center py-16 sm:py-24">
    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#945034] mb-4">
      Your Campus, Simplified.
    </h1>
    <p className="text-lg sm:text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
      Find classrooms, view your timetable, report issues, and chat instantly.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
      {[
        { page: "Search", title: "Classroom Finder", desc: "Navigate campus effortlessly." },
        { page: "Timetable", title: "Today's Timetable", desc: "Instantly view your schedule." },
        { page: "ReportIssue", title: "Report an Issue", desc: "Submit problems on campus." },
        { page: "Chatbot", title: "Instant Q&A", desc: "Ask me about campus info!" },
      ].map((card) => (
        <div
          key={card.page}
          onClick={() => setCurrentPage(card.page)}
          className="bg-white p-6 rounded-3xl shadow-lg border-2 border-[#945034] cursor-pointer hover:shadow-xl transition-all transform hover:-translate-y-1 hover:scale-105"
        >
          <h3 className="text-xl font-bold text-[#945034] mb-2">
            {card.title}
          </h3>
          <p className="text-gray-600 text-sm">{card.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default HomePage;