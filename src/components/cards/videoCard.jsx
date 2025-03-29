import axios from "axios";
import React , {useState} from "react"
import Link from "next/link";
import Image from "next/image";

import * as FaIcons from 'react-icons/fa';
import * as AiIcons from 'react-icons/ai';
import * as FiIcons from 'react-icons/fi';
import * as CgIcons from 'react-icons/cg';
import * as BsIcons from 'react-icons/bs';
import * as BiIcons from 'react-icons/bi';
import AccessCodesPopup from "../popups/student/AccessCodesPopup";




export default function VideoCard({
  title, description , imageUrl , videoId, urlToNavigate, 
}
) {

  const extractDriveFileId = (url) => {
    const match = url.match(/\/d\/([a-zA-Z0-9_-]+)\//);
    return match ? match[1] : null;
  };

  // Extract Google Drive file ID
  const driveFileId = extractDriveFileId(imageUrl);
  const driveEmbedUrl = driveFileId
    ? `https://drive.google.com/file/d/${driveFileId}/preview`
    : null;


const [isModalOpen, setIsModalOpen] = useState(false);
const [isExpanded, setIsExpanded] = useState(false);

// Limit description to 100 characters
const truncatedDescription = description.length > 100 ? description.slice(0, 100) + "..." : description;





    return(
            
   <div className="group hover:shadow-sm transition overflow-hidden border rounded-lg p-3 h-full">
     {driveEmbedUrl ? (
          // Google Drive Iframe
          <div className="relative w-full aspect-video rounded-md overflow-hidden bg-gray-200">
            <iframe
              src={driveEmbedUrl}
              className="absolute inset-0 w-full h-full"
              style={{
                border: "none",
                pointerEvents: "none", // Disable clicks
                width: "100%",
                height: "100%",
                objectFit: "cover", // Ensures full coverage
              //  transform: "scale(1.4, 1)", // Scale width only
                transformOrigin: "center", // Keep it centered
              }}
              allowFullScreen={false} // No fullscreen option
            ></iframe>
          </div>
        ) : (
          // Regular Image
          <div className="relative w-full aspect-video rounded-md overflow-hidden">
            <Image
              fill
              className="object-cover"
              alt={title}
              src={imageUrl}
            />
          </div>
        )}
     <div className="flex flex-col pt-2">
       <div className="text-lg md:text-base font-medium group-hover:text-pink-700 transition line-clamp-2">
         {title}
       </div>
        {/* Description with See More/Less */}
        <p className="text-xs text-muted-foreground">
          {isExpanded ? description : truncatedDescription}
          {description.length > 100 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-black-500 text-xs ml-1 hover:underline"
            >
              {isExpanded ? "See Less" : "...See More"}
            </button>
          )}
        </p>
       
     </div>
      {/* Action Button */}
      <div className="flex justify-center mt-3" >
      <button
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-2  text-sm text-white bg-yellow-500 rounded-lg hover:bg-yellow-600 transition"
        >
          Enroll
        </button>
        </div>

        <AccessCodesPopup
        videoId={videoId}
        isOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        urlToNavigate = {urlToNavigate}
      />
   </div>
    )
}