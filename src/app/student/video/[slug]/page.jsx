
'use client'

import NavLayout from "@/components/navigation/navLayout";
import YoutubeIfram from "@/components/cards/youtubeIfram";
import SegmentedVideoPlayer from "@/components/video/SegmentedVideoPlayer";

import React, {useEffect , useState}from "react";
import axios from "axios";
import { useRouter ,usePathname} from 'next/navigation'
import { useCookies } from 'react-cookie';
import LazyLoad from "@/components/loading/lazyLoading";
import { jwtDecode } from "jwt-decode";


export default function Dashboard() {
    //https://youtu.be/Y8G6IHlftgc
    //https://youtu.be/Y8G6IHlftgc
    //https://www.youtube.com/embed/Y8G6IHlftgc?si=0kmlIz_3lH4oarE3&rel=0&modestbranding=1&autoplay=1
    //https://www.youtube.com/embed/QvlcyoLp8x0?si=0kmlIz_3lH4oarE3&rel=0&modestbranding=1&autoplay=1
    const pathname = usePathname();
    const [cookies, setCookie,removeCookie] = useCookies(['jwt']);
    const router = useRouter() ;
    const [authinticate, setAuthinticate] = useState(false);
    const [videoData, setVideoData] = useState(null);
  
    const extractLastUrl = (fullUrl) => {
      const segments = fullUrl.split('/');
      const last = segments[segments.length - 1] || segments[segments.length - 2];
      
      return last
      // console.log("the cat is : "+ category);
    };
    const convertToEmbedUrl = (youtubeUrl) => {
        // Check if youtubeUrl exists and is valid
        if (!youtubeUrl || typeof youtubeUrl !== 'string') {
            console.warn('Invalid or missing YouTube URL:', youtubeUrl);
            return null;
        }

        try {
            const url = new URL(youtubeUrl);
            let videoId = null;
        
            if (url.hostname.includes("youtu.be")) {
                videoId = url.pathname.substring(1);
            } else if (url.hostname.includes("youtube.com")) {
                // Handle regular YouTube URLs
                const urlParams = new URLSearchParams(url.search);
                videoId = urlParams.get('v');
            }
        
            if (!videoId) {
                console.warn('Could not extract video ID from URL:', youtubeUrl);
                return null;
            }
        
            // Return the formatted embed URL
            return `https://www.youtube.com/embed/${videoId}?si=0kmlIz_3lH4oarE3&rel=0&modestbranding=1&autoplay=1`;
        } catch (error) {
            console.error('Error converting YouTube URL:', error);
            return null;
        }
    };
    useEffect(() => {
      const videoId = extractLastUrl(pathname);
          axios.get(`/api/videos/getById/${videoId}`)
              .then(function (response) {
                  if (response.data) {
                      //alert(JSON.stringify(response.data));
                      setVideoData(response.data);
                  }
              })
              .catch(function (error) {
                  console.error("Error fetching video:", error);
              });
      
  }, []);

    useEffect(() => {
      if (cookies.jwt) {
          axios.get('/api/auth/jwtAuth',{
          headers : {
            "jwt" : cookies.jwt
          }
        })
        .then(function(response) {
          
           if (response.data.authinticate) {
             setAuthinticate(true);   
           }else if (!response.data.authinticate){
             setAuthinticate(false);   
             removeCookie("jwt")
             router.push("/login")
            
           }
          //console.log(response)
        }).catch(function(error) {
          removeCookie("jwt")
          router.push("/login")
          console.log(error);
          setAuthinticate(false);
        });
          }else{
           removeCookie("jwt")
            router.push("/login")
          }
        
     }, [])  
     
    const [studentData, setStudentData] = useState([]);
    
    const token = cookies.jwt;

   
    
    useEffect(() => {
         if(token){
            const decodedJwt = jwtDecode(token);
            const id = decodedJwt.id;


            axios.get(`/api/students/getById/${id}`)
              .then(function(response) {
                
                 if (response.data) {
                    setStudentData(response.data);   
                   }
                //console.log(response)
              }).catch(function(error) {
                console.log(error)
                
              });

             }else{
                 removeCookie("jwt")
                 router.push("/login")
                }
            
         
       }, [])



  return (
    <>
    {authinticate?
    <NavLayout>
  
    <div className="flex items-center justify-center"> 
     {/* <YoutubeIfram 
     url={"https://www.youtube.com/embed/Y8G6IHlftgc?si=0kmlIz_3lH4oarE3&rel=0&modestbranding=1&autoplay=1"}
     title={"title test "}
     category={"test category"}
     phoneNumber={studentData.phoneNumber}
     /> */}
             {videoData ? (
         videoData.isSegmented ? (
           // Modern segmented video layout
           <SegmentedVideoPlayer 
             videoData={videoData} 
             convertToEmbedUrl={convertToEmbedUrl}
           />
         ) : (
          // Handle regular videos
          <YoutubeIfram
            url={convertToEmbedUrl(videoData.youtubeLink)}
            title={videoData.title}
            category={videoData.description}
            phoneNumber={studentData.phoneNumber}
          />
        )
      ) : (
        <p>Loading video...</p>
      )}
     
     </div>
    </NavLayout>
    :
   <LazyLoad />}
  
  </>
  );
}