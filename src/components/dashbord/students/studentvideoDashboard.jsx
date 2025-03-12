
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
import CourseBanner from "../../cards/courseBanner";
import VideoCard from "../../cards/videoCard";
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function VideoPage({ searchquery }) {
    const pathname = usePathname();
    const [videos, setVideos] = useState([]);
    const [course, setCourse] = useState({});
    const [teacher, setTeacher] = useState({});
    const [courseImage, setCourseImage] = useState(null);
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
        fetchData(courseId, page);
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
            setVideos((prevVideos) => [...prevVideos, ...videos]);
            setFilteredVideos((prevVideos) => [...prevVideos, ...videos]);
            setHasMore(hasMore);
            //setCourseImage(courseImageResponse.data.image);

            // Fetch all video images in parallel
           // fetchVideoImages(videos);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    const fetchVideoImages = async (videos) => {
        try {
            const videoImageRequests = videos.map((video) =>
                axios.get(`/api/video-image/${video._id}`).then(res => ({
                    id: video._id,
                    image: res.data.image
                }))
            );

            const videoImagesData = await Promise.all(videoImageRequests);
            const newImages = videoImagesData.reduce((acc, { id, image }) => {
                acc[id] = image;
                return acc;
            }, {});

            setVideoImages((prevImages) => ({ ...prevImages, ...newImages }));
        } catch (error) {
            console.error("Error fetching video images:", error);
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
        <div>
            <CourseBanner
                title={course?.title || "Loading..."}
                description={course?.description || "Loading..."}
                teacherName={teacher?.name || "Loading..."}
                bannerImageUrl={courseImage || "/images/oracle-logo3.jpeg"}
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
                            imageUrl={videoImages[video._id] || "/images/oracle-logo2.jpeg"}
                        />
                    ))
                ) : (
                    <p className="text-gray-600 text-center col-span-full">No courses found.</p>
                )}
            </div>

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
