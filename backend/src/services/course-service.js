import * as repo from "../repositories/course-repository.js"
import * as error from "../errors/error.js"

export const getAllCourses = async (page, limit, sortBy, sortOrder) => {
    const skip = (page - 1) * limit;

    const courses = await repo.findAllCourse(skip, limit, sortBy, sortOrder);

    if (!courses || courses.length === 0) {
        throw error.notFoundError("No courses found.");
    }

    return {
        data: courses,
        pagination: {
            page: page,
            limit: limit
        }
    };
}

export const getCoursesById = async (id) => {
    const courseId = await repo.findByCourseId(id)
    if (!courseId || courseId.length === 0)
        throw error.notFoundError(`Course ID ${id} not found.`)
    return courseId
}

export const addCourseStudent = async (studentId, courseId) => {
    const existingEnrollment = await repo.findStudentEnrollment(studentId, courseId);
    const getStudent = await repo.findByStudentId(studentId)

    if (existingEnrollment)
        throw error.conflictError(`Student ID ${studentId} is already enrolled in Course ID ${courseId}.`)
    return await repo.addCourseStudent(studentId, courseId, getStudent.grade)
}

export const deleteCourseStudent = async (studentId, courseId) => {
    const existingEnrollment = await repo.findStudentEnrollment(studentId, courseId);

    if (!existingEnrollment)
        throw error.notFoundError(`Enrollment not found for Student ID ${studentId} and Course ID ${courseId}.`)
    return await repo.deleteCourseStudent(studentId, courseId)
}