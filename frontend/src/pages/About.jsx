import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const highlights = [
  {
    title: 'Resume Analyzer',
    text: 'Upload your resume as a PDF to extract your skills and get actionable suggestions to improve it.',
  },
  {
    title: 'Skill Gap Report',
    text: 'Paste a job description to see which skills match, which are missing, and what to learn next.',
  },
  {
    title: 'Interview Practice',
    text: 'Answer role-specific questions and receive structured feedback on your typed responses.',
  },
  {
    title: 'Application Tracker',
    text: 'Save every application with its status, deadline, interview date, and personal notes.',
  },
];

const stack = [
  'React & Vite',
  'Tailwind CSS',
  'Node.js & Express',
  'MongoDB',
  'JWT Auth',
  'Gemini API',
  'Vercel & Render',
];

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12 space-y-12">
        {/* Intro */}
        <section>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">About CareerPilot AI</h1>
          <p className="text-gray-600 text-base leading-relaxed mb-4">
            CareerPilot AI is built for college students and freshers (18–25) applying for tech internships.
            Many students struggle to figure out which skills they are missing for a specific role—and lose
            track of where they have applied and when deadlines are coming up.
          </p>
          <p className="text-gray-600 text-base leading-relaxed">
            Our goal is simple: show you what your resume is missing for a job, help you prepare with
            structured practice, and keep all your applications organized in one place.
          </p>
        </section>

        {/* Core Features */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What You Can Do</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="bg-gray-50 border border-gray-200 rounded-lg p-5"
              >
                <h3 className="text-base font-semibold text-gray-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How AI is Used */}
        <section className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2">How We Use AI</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            CareerPilot AI uses the Gemini API to analyze resumes, generate skill gap insights, and
            provide feedback on typed interview answers using structured JSON. Your final match score
            is calculated transparently by our own application logic so the results stay clear and
            explainable.
          </p>
        </section>

        {/* Tech Stack */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Built With</h2>
          <div className="flex flex-wrap gap-2">
            {stack.map((tech) => (
              <span
                key={tech}
                className="bg-white border border-gray-200 text-gray-700 text-sm px-3 py-1.5 rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}