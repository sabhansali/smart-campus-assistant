import React from "react";

const ReportIssuePage = () => {
  const handleSubmit = () => {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSdD8zlqoymf6GrU6LJaewPNnVRla7E2y5DNWTwzAk9eppzxBw/viewform', '_blank');
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-[#945034] max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-[#5F8B4C] mb-6 text-center">Report an Issue</h1>
      <div className="text-center space-y-4">
        <p className="text-gray-700 mb-6">
          Click the button below to report any issues or problems you've encountered on campus. 
          Your feedback helps us improve the campus experience for everyone.
        </p>
        <button 
          onClick={handleSubmit}
          className="w-full bg-[#FF9A9A] text-white font-bold py-3 px-6 rounded-xl hover:bg-opacity-80 transition-all transform hover:scale-105 shadow-lg"
        >
          Submit Report via Google Form
        </button>
      </div>
    </div>
  );
};

export default ReportIssuePage;