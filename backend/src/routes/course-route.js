import express from "express";
import * as controller from "../controllers/course-controller.js"

const router = express.Router()

router.get("/courses", controller.getAllCourses)
router.get("/courses/:id/students", controller.getCoursesById)
router.post("/students/:id/courses", controller.addCourseStudent)
router.delete("/students/:studentId/courses/:courseId", controller.deleteCourseStudent)

export default router;
