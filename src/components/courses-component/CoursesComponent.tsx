import './CoursesComponent.css'
import {coursesAndDurationArray} from "../models/arrays.ts";
import {CourseModel} from "../models/courseModel.ts";
import {CourseComponent} from "../course-component/CourseComponent.tsx";

export const CoursesComponent = ()=> {


    return (
        <ul>
            {
                coursesAndDurationArray.map((course:CourseModel) => {
                    return<CourseComponent/>
                })
            }
        </ul>
    );
};