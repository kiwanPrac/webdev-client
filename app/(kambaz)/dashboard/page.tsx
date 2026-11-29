"use client";

import { useState, useEffect } from "react";
import CourseCard from "./CourseCard";
import { useAccountContext } from "../account/AccountContext";
import {
  emptyCourse,
  useCoursesStore,
  type Course,
} from "../store/coursesStore";
import * as client from "../courses/client";

export default function Dashboard() {
  const courses = useCoursesStore((state) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const addCourse = useCoursesStore((state) => state.addCourse);
  const updateCourse = useCoursesStore((state) => state.updateCourse);
  const deleteCourse = useCoursesStore((state) => state.deleteCourse);

  const [myCourses, setMyCourses] = useState<Course[]>([]);
  const [course, setCourse] = useState<Course>(emptyCourse);
  const [showAllCourses, setShowAllCourses] = useState(false);

  const { currentUser } = useAccountContext();

  const loadCourses = async () => {
    if (!currentUser) return;

    const enrolledCourses = await client.findMyCourses();
    setMyCourses(enrolledCourses);

    if (showAllCourses) {
      setCourses(await client.fetchAllCourses());
    } else {
      setCourses(enrolledCourses);
    }
  };

  useEffect(() => {
    loadCourses();
  }, [currentUser, showAllCourses]);

  const onAddCourse = async () => {
    const newCourse = await client.createCourse(course);
    addCourse(newCourse);
    await loadCourses();
  };

  const onDeleteCourse = async (courseId: string) => {
    await client.deleteCourse(courseId);
    deleteCourse(courseId);
    await loadCourses();
  };

  const onUpdateCourse = async () => {
    const saved = await client.updateCourse(course);
    updateCourse(saved);
    await loadCourses();
  };

  const onEnroll = async (courseId: string) => {
    if (!currentUser) return;
    await client.enrollIntoCourse(currentUser._id, courseId);
    await loadCourses();
  };

  const onUnenroll = async (courseId: string) => {
    if (!currentUser) return;
    await client.unenrollFromCourse(currentUser._id, courseId);
    await loadCourses();
  };

  const isEnrolled = (courseId: string) =>
    myCourses.some((course) => course._id === courseId);

  return (
    <div id="wd-dashboard">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 id="wd-dashboard-title">Dashboard</h1>

        <button
          type="button"
          id="wd-enrollments-toggle"
          onClick={() => setShowAllCourses(!showAllCourses)}
          className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white"
        >
          {showAllCourses ? "My Courses" : "Enrollments"}
        </button>
      </div>

      <hr />

      <h5 className="flex flex-wrap items-center gap-2">
        New Course
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          id="wd-add-new-course-click"
          onClick={onAddCourse}
        >
          Add
        </button>
        <button
          type="button"
          className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
          id="wd-update-course-click"
          onClick={onUpdateCourse}
        >
          Update
        </button>
      </h5>

      <input
        className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.name}
        onChange={(e) =>
          setCourse({ ...course, name: e.target.value })
        }
        id="wd-course-name"
      />

      <textarea
        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        rows={3}
        value={course.description}
        onChange={(e) =>
          setCourse({ ...course, description: e.target.value })
        }
        id="wd-course-description"
      />

      <input
        className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        id="wd-course-number"
        value={course.number}
        onChange={(e) =>
          setCourse({ ...course, number: e.target.value })
        }
      />

      <input
        type="date"
        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        id="wd-course-start-date"
        value={course.startDate}
        onChange={(e) =>
          setCourse({ ...course, startDate: e.target.value })
        }
      />

      <hr />

      <h2 id="wd-dashboard-published">
        Published Courses ({courses.length})
      </h2>

      <hr />

      <div
        id="wd-dashboard-courses"
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      >
        {courses.map((c) => {
          const enrolled = isEnrolled(c._id);

          return (
            <div key={c._id} className="flex flex-col">
              <CourseCard
                course={c}
                onEdit={() => setCourse(c)}
                onDelete={() => onDeleteCourse(c._id)}
              />

              {currentUser && (
                <button
                  type="button"
                  onClick={() => {
                    if (enrolled) {
                      onUnenroll(c._id);
                    } else {
                      onEnroll(c._id);
                    }
                  }}
                  className={`mt-2 rounded px-4 py-2 text-sm font-medium text-white ${
                    enrolled
                      ? "bg-red-600 hover:bg-red-700"
                      : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {enrolled ? "Unenroll" : "Enroll"}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}