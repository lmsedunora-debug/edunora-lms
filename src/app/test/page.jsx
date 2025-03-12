// export default function TestPage() {

//     return (
//         <div className="flex flex-col items-center space-y-4">
//             <h1 className="text-2xl font-bold">Google Drive Image</h1>
         
//       <div style={{ position: "relative", width: "640px", height: "480px" }}>
//         <iframe 
//           src="https://drive.google.com/file/d/1TWOF2vl3afJ4WXgvn51RAVvUGnTkrJtt/preview" 
//           width="640" 
//           height="480"
//           style={{ pointerEvents: "none" }} // ✅ Correct JSX syntax
//         ></iframe>
//       </div>
//        {/* Invisible overlay to prevent interaction */}
//        <div 
//           style={{
//             position: "absolute",
//             top: 0,
//             left: 0,
//             width: "100%",
//             height: "100%",
//             background: "transparent",
//             pointerEvents: "none", // Prevents clicks
//           }}
//         ></div>
  

//         </div>
//     );
// }


"use client"
import CourseCard2 from "@/components/cards/courseCard2";

export default function TestPage() {
  // Dummy Data for Testing
  const courses = [
    {
      id: "course-1",
      title: "Introduction to Mathematics",
      category: "Math",
      driveFileId: "1vtDeLb8GB8876tkL0kjOR-9CXzTcW1F_", // Google Drive File ID
      duration: "2 hours",
    },
    {//https://drive.google.com/file/d/1ablmz8WbOD2EvWH5RG5jEluKPib78y-J/preview
      id: "course-2",
      title: "Physics Fundamentals",
      category: "Physics",
      driveFileId: "1ablmz8WbOD2EvWH5RG5jEluKPib78y-J", // Example File ID
      duration: "1.5 hours",
    },
  ];

  return (
    <div className="grid sm:mt-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {courses.map((course) => (
        <CourseCard2 key={course.id} {...course} />
      ))}
    </div>
  );
}



  