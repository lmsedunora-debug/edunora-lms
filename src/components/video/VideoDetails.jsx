import { FaYoutube, FaBook, FaCalendar, FaFileAlt, FaVideo } from "react-icons/fa";

const VideoDetails = ({ video }) => {
    return (
      <div className="space-y-6">
        {/* Title and Description */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Title</h3>
            <p className="text-gray-700 text-lg">{video.title}</p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center space-x-2">
              <FaFileAlt className="w-4 h-4 text-purple-600" />
              <span>Description</span>
            </h3>
            <p className="text-gray-700 bg-gray-50 p-4 rounded-lg border border-gray-200">
              {video.description || "No description provided"}
            </p>
          </div>
        </div>

        {/* Video Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Course Information */}
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200">
            <div className="flex items-center space-x-3 mb-3">
              <FaBook className="w-5 h-5 text-purple-600" />
              <h3 className="text-lg font-semibold text-gray-900">Course</h3>
            </div>
            <p className="text-gray-700 font-medium">
              {video.courseId?.title || "Unknown Course"}
            </p>
          </div>

          {/* Created Date */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
            <div className="flex items-center space-x-3 mb-3">
              <FaCalendar className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">Created</h3>
            </div>
            <p className="text-gray-700 font-medium">
              {new Date(video.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
        </div>

        {/* Video Type and Link */}
        <div className="space-y-4">
          {/* Video Type */}
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-xl border border-green-200">
            <div className="flex items-center space-x-3 mb-3">
              <FaVideo className="w-5 h-5 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-900">Video Type</h3>
            </div>
            <div className="flex items-center space-x-3">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                video.isSegmented 
                  ? 'bg-purple-100 text-purple-800' 
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {video.isSegmented ? 'Segmented Video' : 'Single Video'}
              </span>
              {video.isSegmented && video.segments && video.segments.length > 0 && (
                <span className="text-sm text-gray-600">
                  ({video.segments.length} segments)
                </span>
              )}
            </div>
          </div>

          {/* YouTube Link - Only show for non-segmented videos */}
          {!video.isSegmented && video.youtubeLink && (
            <div className="bg-gradient-to-r from-red-50 to-red-100 p-6 rounded-xl border border-red-200">
              <div className="flex items-center space-x-3 mb-3">
                <FaYoutube className="w-5 h-5 text-red-600" />
                <h3 className="text-lg font-semibold text-gray-900">YouTube Link</h3>
              </div>
              <a 
                href={video.youtubeLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-red-600 hover:text-red-800 underline break-all"
              >
                {video.youtubeLink}
              </a>
            </div>
          )}

          {/* Segments - Only show for segmented videos */}
          {video.isSegmented && video.segments && video.segments.length > 0 && (
            <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 p-6 rounded-xl border border-indigo-200">
              <div className="flex items-center space-x-3 mb-4">
                <FaVideo className="w-5 h-5 text-indigo-600" />
                <h3 className="text-lg font-semibold text-gray-900">Video Segments</h3>
              </div>
              <div className="space-y-3">
                {video.segments.map((segment, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg border border-indigo-200">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 mb-1">
                          {segment.name || `Segment ${index + 1}`}
                        </h4>
                        <a 
                          href={segment.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-indigo-600 hover:text-indigo-800 underline text-sm break-all"
                        >
                          {segment.url}
                        </a>
                      </div>
                      {segment.duration && (
                        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {Math.floor(segment.duration / 60)}:{(segment.duration % 60).toString().padStart(2, '0')}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };
  
  export default VideoDetails;
  