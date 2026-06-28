// Resume page rendered at "/". All content lives here as JSX and is styled
// exclusively with Tailwind CSS utility classes.
//
// NOTE: Fields marked with a "TODO" comment use editable template values.
// Swap them for your real details (USF NetID email, exact dates, employers,
// LinkedIn URL, etc.) before submitting.

export default function Home() {
  return (
    <div className="flex-1 bg-gray-100 px-4 py-8 sm:py-12">
      <article className="mx-auto max-w-3xl overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-gray-200">
        {/* ===================== Header / Identity ===================== */}
        <header className="bg-gray-900 px-8 py-10 text-white sm:px-10 sm:py-12">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Omar Noussier
          </h1>
          <p className="mt-2 text-lg font-medium text-indigo-300">
            Business Analytics &amp; Information Systems Student · Cybersecurity
            Concentration
          </p>

          <address className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm not-italic text-gray-300">
            {/* TODO: replace with your real USF NetID email address */}
            <a
              href="mailto:onoussier@usf.edu"
              className="underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              onoussier@usf.edu
            </a>
            <span>Tampa, Florida</span>
            <a
              href="https://github.com/OmarNoussier"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              github.com/OmarNoussier
            </a>
            {/* TODO: replace with your real LinkedIn URL (or remove) */}
            <a
              href="https://www.linkedin.com/in/omar-noussier"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              linkedin.com/in/omar-noussier
            </a>
          </address>
        </header>

        <main className="px-8 py-8 sm:px-10">
          {/* ===================== Summary ===================== */}
          <section aria-labelledby="summary-heading">
            <h2
              id="summary-heading"
              className="text-sm font-bold uppercase tracking-widest text-gray-900"
            >
              Summary
            </h2>
            <div className="mt-1 h-1 w-12 rounded-full bg-indigo-500" />
            <p className="mt-4 leading-relaxed text-gray-700">
              Business Analytics and Information Systems student at the University
              of South Florida with a concentration in Cybersecurity. Passionate
              about data analytics and AI, and about building secure, data-driven
              applications. Currently expanding my front-end skills with React,
              Next.js, and Tailwind CSS to turn ideas into clean, accessible web
              experiences.
            </p>
          </section>

          {/* ===================== Education ===================== */}
          <section
            aria-labelledby="education-heading"
            className="mt-8 border-t border-gray-200 pt-6"
          >
            <h2
              id="education-heading"
              className="text-sm font-bold uppercase tracking-widest text-gray-900"
            >
              Education
            </h2>
            <div className="mt-1 h-1 w-12 rounded-full bg-indigo-500" />

            <div className="mt-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-base font-semibold text-gray-900">
                  University of South Florida
                </h3>
                {/* TODO: update with your real start year and graduation date */}
                <span className="text-sm text-gray-500">
                  Expected Graduation 2027
                </span>
              </div>
              <p className="text-sm font-medium text-indigo-600">
                B.S. in Business Analytics &amp; Information Systems —
                Cybersecurity Concentration · Tampa, FL
              </p>
              <p className="mt-2 text-gray-700">
                Relevant coursework: Information Systems, Data Analytics, Database
                Management, Statistics, and Cybersecurity Fundamentals.
              </p>
            </div>
          </section>

          {/* ===================== Experience ===================== */}
          <section
            aria-labelledby="experience-heading"
            className="mt-8 border-t border-gray-200 pt-6"
          >
            <h2
              id="experience-heading"
              className="text-sm font-bold uppercase tracking-widest text-gray-900"
            >
              Experience
            </h2>
            <div className="mt-1 h-1 w-12 rounded-full bg-indigo-500" />

            <div className="mt-5 space-y-6">
              {/* TODO: replace with your real role, employer, and dates */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-base font-semibold text-gray-900">
                    Data Analytics Intern
                  </h3>
                  <span className="text-sm text-gray-500">2025 — Present</span>
                </div>
                <p className="text-sm font-medium text-indigo-600">
                  Company Name · Tampa, FL
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700 marker:text-indigo-400">
                  <li>
                    Collected, cleaned, and analyzed datasets to surface insights
                    that informed business decisions.
                  </li>
                  <li>
                    Built dashboards and reports to communicate key metrics to
                    stakeholders.
                  </li>
                  <li>
                    Collaborated with the team using Git and GitHub to track work
                    and share results.
                  </li>
                </ul>
              </div>

              {/* TODO: replace with your real role, employer, and dates */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-base font-semibold text-gray-900">
                    IT Support Assistant
                  </h3>
                  <span className="text-sm text-gray-500">2024 — 2025</span>
                </div>
                <p className="text-sm font-medium text-indigo-600">
                  University of South Florida · Tampa, FL
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700 marker:text-indigo-400">
                  <li>
                    Provided technical support to students and staff, resolving
                    hardware and software issues.
                  </li>
                  <li>
                    Documented common problems and solutions to speed up future
                    troubleshooting.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* ===================== Skills ===================== */}
          <section
            aria-labelledby="skills-heading"
            className="mt-8 border-t border-gray-200 pt-6"
          >
            <h2
              id="skills-heading"
              className="text-sm font-bold uppercase tracking-widest text-gray-900"
            >
              Skills
            </h2>
            <div className="mt-1 h-1 w-12 rounded-full bg-indigo-500" />

            {/* TODO: adjust these to match your real skill set */}
            <div className="mt-5 space-y-4">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Data &amp; Analytics
                </h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {["SQL", "Python", "Microsoft Excel", "Tableau", "Power BI"].map(
                    (skill) => (
                      <li
                        key={skill}
                        className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700 ring-1 ring-gray-200"
                      >
                        {skill}
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Web Development
                </h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {[
                    "JavaScript",
                    "React",
                    "Next.js",
                    "HTML",
                    "CSS",
                    "Tailwind CSS",
                  ].map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700 ring-1 ring-gray-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Cybersecurity &amp; Tools
                </h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {[
                    "Network Security Fundamentals",
                    "Git",
                    "GitHub",
                    "VS Code",
                  ].map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700 ring-1 ring-gray-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* ===================== Projects ===================== */}
          <section
            aria-labelledby="projects-heading"
            className="mt-8 border-t border-gray-200 pt-6"
          >
            <h2
              id="projects-heading"
              className="text-sm font-bold uppercase tracking-widest text-gray-900"
            >
              Projects
            </h2>
            <div className="mt-1 h-1 w-12 rounded-full bg-indigo-500" />

            <div className="mt-5 space-y-6">
              {/* Real project: this resume site */}
              <div>
                <h3 className="text-base font-semibold text-gray-900">
                  <a
                    href="https://github.com/OmarNoussier/Coding-Project-03-Next.js-Resume-Page-React-"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 underline-offset-4 hover:text-indigo-800 hover:underline"
                  >
                    Next.js Resume Website
                  </a>
                </h3>
                <p className="mt-1 text-gray-700">
                  A personal resume built as a single-page Next.js (App Router)
                  application and styled entirely with Tailwind CSS utility
                  classes. Uses semantic HTML landmarks and a logical heading
                  hierarchy for accessibility.
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {["Next.js", "React", "Tailwind CSS"].map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-indigo-100"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {/* TODO: replace with one of your own data / analytics projects */}
              <div>
                <h3 className="text-base font-semibold text-gray-900">
                  Data Analytics Dashboard
                </h3>
                <p className="mt-1 text-gray-700">
                  A short, one to two sentence description of a data project you
                  built — the dataset, the questions you explored, and the
                  insights or visualizations you produced.
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {["Python", "SQL", "Tableau"].map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-indigo-100"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </main>

        {/* ===================== Footer ===================== */}
        <footer className="border-t border-gray-200 px-8 py-6 text-sm text-gray-500 sm:px-10">
          <p>References available upon request.</p>
          <p className="mt-1">© {new Date().getFullYear()} Omar Noussier</p>
        </footer>
      </article>
    </div>
  );
}
