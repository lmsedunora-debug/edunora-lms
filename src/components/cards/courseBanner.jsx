import { FaGraduationCap } from "react-icons/fa";

const CourseBanner = () => {
  return (
    <div className="bg-gradient-to-r from-purple-900 via-purple-800 to-purple-700 rounded-lg shadow-lg p-4 mb-4">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
          <FaGraduationCap className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Course Videos</h1>
          <p className="text-purple-100 text-sm">Explore all available videos in this course</p>
        </div>
      </div>
    </div>
  );
};

export default CourseBanner;

