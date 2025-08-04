import './CourseComponent.css'
import {FC} from "react";
import {CourseModel} from "../models/courseModel.ts";

type PropsType = {
    courses:CourseModel
}
export const CourseComponent:FC<PropsType> = ({course}) => {
    return(
        <li>{course.title} {course.monthDuration}</li>
    )
}