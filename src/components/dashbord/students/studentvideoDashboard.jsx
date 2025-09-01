
// 'use client'
// import { usePathname } from "next/navigation";
// import CourseBanner from "../../cards/courseBanner";
// import VideoCard from "../../cards/videoCard";
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export default function VideoPage({ searchquery }) {
//     const pathname = usePathname();
//     const [videos, setVideos] = useState([]);
//     const [course, setCourse] = useState({});
//     const [teacher, setTeacher] = useState({});
//     const [courseImage, setCourseImage] = useState(null); // **Store course image separately**
//     const [videoImages, setVideoImages] = useState({});
//     const [filteredVideos, setFilteredVideos] = useState([]);
//     const [page, setPage] = useState(1);
//     const [hasMore, setHasMore] = useState(true);
//     const limit = 10;

//     const extractLastUrl = (fullUrl) => {
//       const segments = fullUrl.split('/');
//       return segments[segments.length - 1] || segments[segments.length - 2];
//     };

//     useEffect(() => {
//       const courseId = extractLastUrl(pathname);
//       fetchVideos(courseId, page);
//     }, [page]); // Fetch videos whenever page changes

//     const fetchVideos = async (courseId, page) => {
//       try {
//         const response = await axios.get(`/api/videos/course/${courseId}`, { params: { page } });

//         setCourse(response.data.Course);
//         setVideos((prevVideos) => [...prevVideos, ...response.data.videos]);
//         setFilteredVideos((prevVideos) => [...prevVideos, ...response.data.videos]);
//         setTeacher(response.data.Teacher);
//         setHasMore(response.data.hasMore);

//         // **Fetch course image separately**
//         fetchCourseImage(response.data.Course._id);

//         // Fetch images for videos separately
//         response.data.videos.forEach((video) => fetchVideoImage(video._id));
//       } catch (error) {
//         console.error("Error fetching videos:", error);
//       }
//     };

//     const fetchCourseImage = async (courseId) => {
//       try {
//         const response = await axios.get(`/api/course-image/${courseId}`);
//         setCourseImage(response.data.image);
//       } catch (error) {
//         console.error("Error fetching course image:", error);
//       }
//     };

//     const fetchVideoImage = async (videoId) => {
//       try {
//         if (!videoImages[videoId]) {
//           const response = await axios.get(`/api/video-image/${videoId}`);
//           setVideoImages((prevImages) => ({ ...prevImages, [videoId]: response.data.image }));
//         }
//       } catch (error) {
//         console.error("Error fetching video image:", error);
//       }
//     };

//     // Filter videos based on search query
//     useEffect(() => {
//       if (searchquery) {
//         const filtered = videos.filter((video) =>
//           video.title.toLowerCase().includes(searchquery.toLowerCase())
//         );
//         setFilteredVideos(filtered);
//       } else {
//         setFilteredVideos(videos);
//       }
//     }, [searchquery, videos]);

//     return (
//       <div>
//         <CourseBanner
//           title={course?.title || "Loading..."}
//           description={course?.description || "Loading..."}
//           teacherName={teacher?.name || "Loading..."}
//           bannerImageUrl={courseImage || "/images/oracle-logo3.jpeg"} // **Course image replaces placeholder**
//         />

//         <div className="grid sm:mt-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
//         {filteredVideos.length > 0 ? (
//           filteredVideos.map((video, index) => (
//             <VideoCard
//               key={video._id ? `${video._id}-${index}` : `fallback-key-${index}`}
//               videoId={video._id}
//               urlToNavigate={"/student/video/" + video._id}
//               title={video.title}
//               description={video.description}
//               imageUrl={videoImages[video._id] || "/images/oracle-logo2.jpeg"} // **Placeholder until image loads**
//             />
//           ))
//         ) : (
//           <p className="text-gray-600 text-center col-span-full">No courses found.</p>
//         )}
//         </div>

//         {/* Pagination */}
//         {hasMore && (
//           <div className="flex justify-center mt-6">
//             <button
//               className="px-4 py-2 mx-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
//               onClick={() => setPage((prev) => prev + 1)}
//             >
//               Load More Videos
//             </button>
//           </div>
//         )}
//       </div>
//     );
// }


'use client'
import { usePathname } from "next/navigation";
import SegmentedVideoCard from "../../cards/SegmentedVideoCard";
import CourseBanner from "../../cards/courseBanner";
import VideoCard from "../../cards/videoCard";
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function VideoPage({ searchquery }) {
    const pathname = usePathname();
    const [videos, setVideos] = useState([]);
    const [course, setCourse] = useState({});
    const [teacher, setTeacher] = useState({});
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
        // Reset page to 1 and clear videos when course changes
        setPage(1);
        setVideos([]);
        setFilteredVideos([]);
        fetchData(courseId, 1);
    }, [pathname]); // Depend on pathname instead of page

    useEffect(() => {
        const courseId = extractLastUrl(pathname);
        // Only fetch if page > 1 to avoid duplicate calls
        if (page > 1) {
            fetchData(courseId, page);
        }
    }, [page]);

    const fetchData = async (courseId, page) => {
        try {
            // Fetch course, videos, and course image **at the same time**
            const [videosResponse, courseImageResponse] = await Promise.all([
                axios.get(`/api/videos/course/${courseId}`, { params: { page } }),
               // axios.get(`/api/course-image/${courseId}`)
            ]);

            const { Course, Teacher, videos, hasMore } = videosResponse.data;

            setCourse(Course);
            setTeacher(Teacher);
            
            // If it's the first page, replace videos. If it's a subsequent page, append videos
            if (page === 1) {
                setVideos(videos);
                setFilteredVideos(videos);
            } else {
                setVideos((prevVideos) => [...prevVideos, ...videos]);
                setFilteredVideos((prevVideos) => [...prevVideos, ...videos]);
            }
            
            setHasMore(hasMore);
            //setCourseImage(courseImageResponse.data.image);

            // Fetch all video images in parallel
           // fetchVideoImages(videos);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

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
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50">
        {/* Course Banner */}
        <div className="mb-8">
          <CourseBanner
            title={course?.title || "Loading..."}
            description={course?.description || "Loading..."}
            teacherName={teacher?.name || "Loading..."}
          />
        </div>
  
        {/* Video Grid */}
        <div className="max-w-7xl mx-auto px-6 mb-8">
          {filteredVideos.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredVideos.map((video, index) => {
                // Check if video is segmented
                const isSegmented = video.isSegmented && video.segments && video.segments.length > 0;
                
                if (isSegmented) {
                  return (
                    <SegmentedVideoCard
                      key={video._id ? `${video._id}-${index}` : `fallback-key-${index}`}
                      videoId={video._id}
                      urlToNavigate={"/student/video/" + video._id}
                      title={video.title}
                      description={video.description}
                      imageUrl={video.imageUrl || "/images/oracle-logo2.jpeg"}
                      isSegmented={video.isSegmented}
                      segments={video.segments}
                    />
                  );
                } else {
                  return (
                    <VideoCard
                      key={video._id ? `${video._id}-${index}` : `fallback-key-${index}`}
                      videoId={video._id}
                      urlToNavigate={"/student/video/" + video._id}
                      title={video.title}
                      description={video.description}
                      imageUrl={video.imageUrl || "/images/oracle-logo2.jpeg"}
                    />
                  );
                }
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="bg-white rounded-xl shadow-lg p-8 border border-purple-100">
                <svg className="mx-auto h-16 w-16 text-purple-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No videos found</h3>
                <p className="text-gray-500">This course doesn't have any videos yet</p>
              </div>
            </div>
          )}
        </div>
  
        {/* Load More Button */}
        {hasMore && (
          <div className="max-w-7xl mx-auto px-6 mb-8">
            <div className="flex justify-center">
              <button
                className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 font-medium"
                onClick={() => setPage((prev) => prev + 1)}
              >
                <div className="flex items-center space-x-2">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span>Load More Videos</span>
                </div>
              </button>
            </div>
          </div>
        )}
      </div>
    );
}
