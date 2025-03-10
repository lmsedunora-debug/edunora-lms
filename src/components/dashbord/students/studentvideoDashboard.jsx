
// 'use client'
// import Image from "next/image";
// import { useRouter,usePathname } from "next/navigation";
// import NavLayout from "@/components/navigation/navLayout";
// import CourseCard from "@/components/cards/courseCard";
// import CategoryCard from "@/components/cards/categoryCard";
// import React, {useEffect , useState}from "react";
// import axios from "axios";
// import VideoCard from "../../cards/videoCard";
// import CourseBanner from "../../cards/courseBanner";

// export default function video({searchquery}) {
//     //const router = useRouter();

//     const pathname = usePathname();
//     const [videos, setVideos] = useState([]);
//     const [Course, setCourse] = useState([]);
//     const [Teacher, setTeacher] = useState([]);
//     // this useEffect handles all courses data once the page is loaded

//     const [filteredVideos, setFilteredVideos] = useState([]);
    

//     const extractLastUrl = (fullUrl) => {
//       const segments = fullUrl.split('/');
//       const last = segments[segments.length - 1] || segments[segments.length - 2];
      
//       return last
//       // console.log("the cat is : "+ category);
//     };

//     useEffect(() => {
 
//       const courseId = extractLastUrl(pathname);
//       axios.get(`/api/videos/course/${courseId}` ).then(function(response) {
//         setCourse(response.data.Course)
//         setVideos(response.data.videos);
//         setFilteredVideos(response.data.videos);
//         setTeacher(response.data.Teacher)
//         //alert("the array is : " + JSON.stringify(response.data.Teacher))
//       }).catch(function(error) {
//         console.log(error);
           
//       });
//     }, []);

//     useEffect(() => {
//         //alert("Search query received in Home: " + searchquery); // Debugging
//         if (searchquery) {
//           const array = videos.filter((course) =>
//             course.title.toLowerCase().includes(searchquery.toLowerCase())
//           );
          
//           setFilteredVideos(array);
//         } else {
//             setFilteredVideos(videos); // Reset if no query
//         }
//       }, [searchquery]);

    

//     // those arrays are for testing purposes and will be removed soon 
//     const [Activecategory, setActiveCategory] = useState("");
//     const handleCategory = (category) => {
//       setActiveCategory(category)
//     };
    

//     const categories = ["All","Arabic","Maths","Physics","English","Science","French","Biology"]
//     // /testlms.PNG
//     return (
//        <div>
//          <CourseBanner
//         title={Course?.title || "loading..." }
//         description={Course?.description || "loading..."}
//         teacherName={Teacher?.name || "loading..."}
//         bannerImageUrl={Course?.image|| "/testlms.PNG"}
//       />
        

//         <div className="grid sm:mt-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
//          {filteredVideos?.map((video) => (
//             <VideoCard
//              key={video._id}
//              videoId={video._id}
//              urlToNavigate={"/student/video/"+video._id}
//              title={video.title}
//              description={video.description}
//              imageUrl={video.image || "/testlms.PNG"}
//             />
            
//           ))}
//        </div>

//       </div>

//   );
// }
'use client'
import { usePathname } from "next/navigation";
import CourseBanner from "../../cards/courseBanner";
import VideoCard from "../../cards/videoCard";
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function VideoPage({ searchquery }) {
    const pathname = usePathname();
    const [videos, setVideos] = useState([]);
    const [course, setCourse] = useState({});
    const [teacher, setTeacher] = useState({});
    const [courseImage, setCourseImage] = useState(null); // **Store course image separately**
    const [videoImages, setVideoImages] = useState({});
    const [filteredVideos, setFilteredVideos] = useState([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const limit = 10;

    const extractLastUrl = (fullUrl) => {
      const segments = fullUrl.split('/');
      return segments[segments.length - 1] || segments[segments.length - 2];
    };

    useEffect(() => {
      const courseId = extractLastUrl(pathname);
      fetchVideos(courseId, page);
    }, [page]); // Fetch videos whenever page changes

    const fetchVideos = async (courseId, page) => {
      try {
        const response = await axios.get(`/api/videos/course/${courseId}`, { params: { page } });

        setCourse(response.data.Course);
        setVideos((prevVideos) => [...prevVideos, ...response.data.videos]);
        setFilteredVideos((prevVideos) => [...prevVideos, ...response.data.videos]);
        setTeacher(response.data.Teacher);
        setHasMore(response.data.hasMore);

        // **Fetch course image separately**
        fetchCourseImage(response.data.Course._id);

        // Fetch images for videos separately
        response.data.videos.forEach((video) => fetchVideoImage(video._id));
      } catch (error) {
        console.error("Error fetching videos:", error);
      }
    };

    const fetchCourseImage = async (courseId) => {
      try {
        const response = await axios.get(`/api/course-image/${courseId}`);
        setCourseImage(response.data.image);
      } catch (error) {
        console.error("Error fetching course image:", error);
      }
    };

    const fetchVideoImage = async (videoId) => {
      try {
        if (!videoImages[videoId]) {
          const response = await axios.get(`/api/video-image/${videoId}`);
          setVideoImages((prevImages) => ({ ...prevImages, [videoId]: response.data.image }));
        }
      } catch (error) {
        console.error("Error fetching video image:", error);
      }
    };

    // Filter videos based on search query
    useEffect(() => {
      if (searchquery) {
        const filtered = videos.filter((video) =>
          video.title.toLowerCase().includes(searchquery.toLowerCase())
        );
        setFilteredVideos(filtered);
      } else {
        setFilteredVideos(videos);
      }
    }, [searchquery, videos]);

    return (
      <div>
        <CourseBanner
          title={course?.title || "Loading..."}
          description={course?.description || "Loading..."}
          teacherName={teacher?.name || "Loading..."}
          bannerImageUrl={courseImage || "/images/oracle-logo3.jpeg"} // **Course image replaces placeholder**
        />

        <div className="grid sm:mt-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
        {filteredVideos.length > 0 ? (
          filteredVideos.map((video, index) => (
            <VideoCard
              key={video._id ? `${video._id}-${index}` : `fallback-key-${index}`}
              videoId={video._id}
              urlToNavigate={"/student/video/" + video._id}
              title={video.title}
              description={video.description}
              imageUrl={videoImages[video._id] || "/images/oracle-logo2.jpeg"} // **Placeholder until image loads**
            />
          ))
        ) : (
          <p className="text-gray-600 text-center col-span-full">No courses found.</p>
        )}
        </div>

        {/* Pagination */}
        {hasMore && (
          <div className="flex justify-center mt-6">
            <button
              className="px-4 py-2 mx-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
              onClick={() => setPage((prev) => prev + 1)}
            >
              Load More Videos
            </button>
          </div>
        )}
      </div>
    );
}
