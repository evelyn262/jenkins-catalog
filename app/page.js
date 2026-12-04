
import { Suspense } from "react";
import { connection } from "next/server";
import { pool } from "@/lib/db";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F6F1] text-[#20372D]">
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-12">

        {/* Navigation */}
        <nav className="flex items-center justify-between border-b border-[#DDE3DA] pb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#244B3A] text-xl font-bold text-white">
              A
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">
                ACADEMIA
              </h1>
              <p className="text-xs tracking-widest text-[#829186]">
                LEARNING PORTAL
              </p>
            </div>
          </div>

          <div className="hidden gap-8 text-sm font-medium md:flex">
            <a href="#" className="text-[#244B3A]">Courses</a>
            <a href="#about" className="text-[#829186]">About</a>
          </div>

          <div className="rounded-full bg-[#E5EBE2] px-4 py-2 text-sm font-semibold">
            Student Portal
          </div>
        </nav>

        {/* Hero */}
        <section className="relative mt-10 overflow-hidden rounded-3xl bg-[#244B3A] px-8 py-12 text-white md:px-14 md:py-16">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-5 text-xs font-semibold tracking-[0.25em] text-[#B9D0B8]">
              ACADEMIC YEAR 2026
            </p>

            <h2 className="text-4xl font-bold leading-tight md:text-6xl">
              Discover your next
              <span className="block text-[#B9D0B8]">
                learning journey.
              </span>
            </h2>

            <p className="mt-5 max-w-lg leading-7 text-[#D6E3D6]">
              Explore courses, discover new subjects and
              find opportunities to grow your knowledge.
            </p>

            <a
              href="#courses"
              className="mt-8 inline-block rounded-full bg-[#E5EBDD] px-7 py-3 text-sm font-bold text-[#244B3A] transition hover:bg-white"
            >
              Explore Courses →
            </a>
          </div>

          <div className="pointer-events-none absolute -right-16 -top-28 h-96 w-96 rounded-full border border-[#64816D] opacity-40" />
          <div className="pointer-events-none absolute -right-4 -top-16 h-72 w-72 rounded-full border border-[#64816D] opacity-40" />
        </section>

        {/* Course content */}
        <Suspense
          fallback={
            <p className="py-12 text-center text-[#829186]">
              Loading your courses...
            </p>
          }
        >
          <Courses />
        </Suspense>

        {/* Footer */}
        <footer
          id="about"
          className="mt-20 flex flex-col justify-between gap-3 border-t border-[#DDE3DA] py-7 text-sm text-[#829186] md:flex-row"
        >
          <p>© 2026 Academia Learning Portal</p>
          <p>Student: Evelyn 6703014 </p>
          <p>Updated automatically using Jenkins CI/CD</p>
        </footer>
      </div>
    </main>
  );
}

async function Courses() {
  await connection();

  const [courses] = await pool.query(
    `SELECT c.id, c.code, c.title, c.credits,
            c.semester, c.seats,
            i.fullname AS instructor
     FROM courses c
     JOIN instructor i ON i.id = c.instructorId
     ORDER BY c.semester, c.code`
  );

  const totalSeats = courses.reduce(
    (sum, course) => sum + course.seats, 0
  );

  const instructors = new Set(
    courses.map(course => course.instructor)
  ).size;

  return (
    <>
      {/* Statistics */}
      <section className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: "Available Courses", value: courses.length },
          { label: "Instructors", value: instructors },
          { label: "Total Seats", value: totalSeats },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[#E1E6DE] bg-white p-6"
          >
            <p className="text-sm text-[#829186]">{item.label}</p>
            <p className="mt-3 text-4xl font-bold tracking-tight">
              {item.value}
            </p>
          </div>
        ))}
      </section>

      {/* Courses */}
      <section id="courses" className="mt-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.2em] text-[#829186]">
              YOUR ACADEMIC DIRECTORY
            </p>
            <h2 className="text-3xl font-bold tracking-tight">
              Explore courses
            </h2>
            <p className="mt-2 text-sm text-[#829186]">
              Find the subjects that inspire your future.
            </p>
          </div>

          <span className="rounded-full bg-[#E5EBE2] px-4 py-2 text-sm font-semibold">
            {courses.length} Courses
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, index) => (
            <article
              key={course.id}
              className="group flex flex-col rounded-2xl border border-[#E1E6DE] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#A8BDA9] hover:shadow-xl"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="rounded-full bg-[#E8EFE6] px-3 py-1.5 text-xs font-bold text-[#315B43]">
                  {course.code}
                </span>

                <span className="text-sm text-[#A0ADA2]">
                  0{index + 1}
                </span>
              </div>

              <h3 className="min-h-16 text-xl font-bold leading-snug">
                {course.title}
              </h3>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-lg bg-[#F2F4EF] px-3 py-2 text-xs text-[#617467]">
                  {course.credits} Credits
                </span>
                <span className="rounded-lg bg-[#F2F4EF] px-3 py-2 text-xs text-[#617467]">
                  Semester {course.semester}
                </span>
              </div>

              <div className="mt-7 border-t border-[#E9EDE7] pt-5">
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <p className="text-xs text-[#9AA79C]">
                      INSTRUCTOR
                    </p>
                    <p className="mt-1 font-semibold">
                      {course.instructor}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-[#9AA79C]">
                      AVAILABLE SEATS
                    </p>
                    <p className="mt-1 font-bold text-[#315B43]">
                      {course.seats}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
