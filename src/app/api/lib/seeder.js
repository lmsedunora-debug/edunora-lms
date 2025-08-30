const mongoose = require('mongoose');
const bcrypt = require('bcrypt'); // npm install bcrypt
const { Types } = mongoose;
const Student = require('./student');
const Teacher = require('./teacher');
const Admin = require('./admin');
const Course = require('./course');
const Video = require('./video');
const Enrollment = require('./enrollment');
const AccessCode = require('./accessCode');

const teacher1Id = new mongoose.Types.ObjectId();
const teacher2Id = new mongoose.Types.ObjectId();

const seedData = async () => {
    try {
        if (mongoose.connection.readyState !== 1) {
            console.log('Waiting for database connection...');
            await mongoose.connection.asPromise();
        }

        console.log('Connected to the database. Seeding data...');

        // Clear existing data
        await Promise.all([
            Student.deleteMany({}),
            Teacher.deleteMany({}),
            Admin.deleteMany({}),
            Course.deleteMany({}),
            Video.deleteMany({}),
            Enrollment.deleteMany({}),
            AccessCode.deleteMany({})
        ]);

        // Hash passwords for students
        const students = [
            { name: 'John Doe', email: 'john@example.com', password: await bcrypt.hash('password123', 10), phoneNumber: '1234567890', role: 'student', devices: ['device1', 'device2'] },
            { name: 'Jane Smith', email: 'jane@example.com', password: await bcrypt.hash('password456', 10), phoneNumber: '0987654321', role: 'student', devices: ['device3'] },
        ];
        const insertedStudents = await Student.insertMany(students);

        // Hash passwords for teachers
        const teachers = [
            { _id: teacher1Id, name: 'Mr. Anderson', email: 'anderson@example.com', password: await bcrypt.hash('teach123', 10), phoneNumber: '1122334455', subjects: ['Math', 'Physics'] },
            { _id: teacher2Id, name: 'Ms. Davis', email: 'davis@example.com', password: await bcrypt.hash('teach456', 10), phoneNumber: '5566778899', subjects: ['English', 'History'] },
        ];
        await Teacher.insertMany(teachers);

        // Create admin accounts with hashed passwords
        console.log('Creating admin accounts...');
        const mainAdmin = new Admin({
            name: 'Main Admin',
            email: 'admin@edunora.com',
            password: await bcrypt.hash('admin123', 10),
            phoneNumber: '1234567890',
            role: 'admin',
            permissions: ['all']
        });
        await mainAdmin.save();
        console.log('Main admin created:', mainAdmin.email);

        const secondaryAdmin = new Admin({
            name: 'Secondary Admin',
            email: 'admin2@edunora.com',
            password: await bcrypt.hash('admin456', 10),
            phoneNumber: '0987654321',
            role: 'admin',
            permissions: ['limited']
        });
        await secondaryAdmin.save();
        console.log('Secondary admin created:', secondaryAdmin.email);

        // Seed Courses
        const courses = [
            { title: 'Introduction to Math', description: 'Basic Math Concepts', teacherId: teacher1Id },
            { title: 'History 101', description: 'World History Overview', teacherId: teacher2Id },
        ];
        const insertedCourses = await Course.insertMany(courses);

        // Seed Videos
        const videos = [
            { courseId: insertedCourses[0]._id, title: 'Math Basics', description: 'Learn the basics of math', youtubeLink: 'https://youtube.com/video1' },
            { courseId: insertedCourses[1]._id, title: 'World Wars', description: 'A brief overview of the World Wars', youtubeLink: 'https://youtube.com/video2' },
            { courseId: insertedCourses[1]._id, title: 'World Wars3', description: 'A brief overview of the World Wars 3', youtubeLink: 'https://youtube.com/video3' },
        ];
        const insertedVideos = await Video.insertMany(videos);

        // Seed Enrollments
        const enrollments = [
            { studentId: insertedStudents[0]._id, courseId: insertedCourses[0]._id, enrolledAt: new Date() },
            { studentId: insertedStudents[1]._id, courseId: insertedCourses[1]._id, enrolledAt: new Date() },
        ];
        await Enrollment.insertMany(enrollments);

        // Seed Access Codes
        console.log('Seeding access codes...');
        const accessCodes = [
            {
                videoId: insertedVideos[0]._id,
                codes: [
                    { code: 'CODE123-1', status: 'active', usageCount: 0, assignedTo: insertedStudents[0]._id },
                    { code: 'CODE123-2', status: 'used', usageCount: 1, assignedTo: insertedStudents[1]._id }
                ]
            },
            {
                videoId: insertedVideos[1]._id,
                codes: [
                    { code: 'CODE456-1', status: 'active', usageCount: 0, assignedTo: insertedStudents[0]._id },
                    { code: 'CODE456-2', status: 'active', usageCount: 2, assignedTo: insertedStudents[1]._id }
                ]
            },
            {
                videoId: insertedVideos[2]._id,
                codes: [
                    { code: 'CODE456-9', status: 'active', usageCount: 0, assignedTo: insertedStudents[0]._id },
                    { code: 'CODE456-10', status: 'active', usageCount: 2, assignedTo: insertedStudents[1]._id }
                ]
            }
        ];

        // Insert access codes
        await mongoose.model('accessCode').insertMany(accessCodes);
        console.log('Access codes seeded successfully');

        console.log('Seeding completed successfully.');
    } catch (error) {
        console.error('Error seeding data:', error);
    }
};

module.exports = seedData;
