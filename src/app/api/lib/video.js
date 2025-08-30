const mongoose = require('mongoose');

const videoSegmentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    url: { type: String, required: true },
    duration: { type: Number, required: false }, // in seconds
    order: { type: Number, required: true, default: 0 }
});

const videoSchema = new mongoose.Schema({
    _id : { type: mongoose.Schema.Types.ObjectId, auto: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'course', required: true },
    title: { type: String, required: true },
    description: { type: String, required: false },
    youtubeLink: { type: String, required: false }, // Keep for backward compatibility
    imageUrl: {type: String, required: false},
    segments: [videoSegmentSchema], // Array of video segments
    isSegmented: { type: Boolean, default: false }, // Flag to indicate if video has segments
    createdAt: { type: Date, default: Date.now }
});

videoSchema.index({ courseId: 1 }); 

module.exports = mongoose.model('video', videoSchema);