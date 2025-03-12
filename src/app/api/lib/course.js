const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    _id : { type: mongoose.Schema.Types.ObjectId, auto: true },
    title: { type: String, required: true },
    description: { type: String, required: false },
    teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'teacher', required: true },
    createdAt: { type: Date, default: Date.now },
    grade: { type: String, required: false },
    imageUrl: {type: String, required: false}, 
});

courseSchema.index({ teacherId: 1 }); 

module.exports = mongoose.model('course', courseSchema);