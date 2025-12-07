import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const findAllCourse = async (skip, take, sortBy, sortOrder) => {
    return await prisma.courses.findMany({
        skip: skip,
        take: take,
        orderBy: {
            [sortBy]: sortOrder,
        },
        select: {
            id: true,
            subjectId: true,
            year: true
        }
    })
}

export const findByCourseId = async (id) => {
    return await prisma.courseStudent.findMany({
        where: {
            courseId: id
        },
        select: {
            student: {
                select: {
                    name: true,
                    id: true,
                }
            },
            courseId: true,
            grade: true
        }
    })
}

export const findByStudentId = async (id) => {
    return await prisma.courseStudent.findFirst({
        where: {
            studentId: id
        },
        select: {
            studentId: true,
            courseId: true,
            grade: true
        }
    })
}

export const findStudentEnrollment = async (studentId, courseId) => {
    return await prisma.courseStudent.findUnique({
        where: {
            courseId_studentId: {
                studentId: studentId,
                courseId: courseId
            }
        }
    })
}

export const addCourseStudent = async (studentId, courseId, grade) => {
    return await prisma.courseStudent.create({
        data: {
            studentId: studentId,
            courseId: courseId,
            grade: grade
        },
        select: {
            student: {
                select: {
                    name: true,
                    id: true,
                }
            },
            courseId: true,
            grade: true
        }
    })
}

export const deleteCourseStudent = async (studentId, courseId) => {
    return await prisma.courseStudent.delete({
        where: {
            courseId_studentId: {
                studentId: studentId,
                courseId: courseId
            }
        }
    })
}