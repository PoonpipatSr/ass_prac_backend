import * as service from "../services/course-service.js"

export const getAllCourses = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const sortBy = req.query.sortBy || 'id';
        const sortOrder = req.query.sortOrder || 'asc';

        const courses = await service.getAllCourses(page, limit, sortBy, sortOrder);

        res.status(200).json(courses);
    } catch (err) {
        next(err);
    }
}

export const getCoursesById = async (req, res, next) => {
    try {
        const { id } = req.params

        const courseStudent = await service.getCoursesById(Number(id));

        res.status(200).json(courseStudent);
    } catch (err) {
        next(err);
    }
}

export const addCourseStudent = async (req, res, next) => {
    try {
        const { id: studentId } = req.params
        const { courseId } = req.body

        const courseStudent = await service.addCourseStudent(Number(studentId), courseId);
        res.status(201).json(courseStudent);
    } catch (err) {
        next(err);
    }
}

export const deleteCourseStudent = async (req, res, next) => {
    try {
        const { studentId, courseId } = req.params
        // const { courseId } = req.params

        await service.deleteCourseStudent(Number(studentId), Number(courseId))
        res.status(204).send()
    } catch (err) {
        next(err)
    }
}