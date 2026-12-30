import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Card from '../components/Card';
import Footer from '../components/Footer';

const steps = [
  '1. Upload resume',
  '2. Compare with job',
  '3. Improve and apply',
];

const features = [
  {
    title: 'Resume analyzer',
    description: 'Upload your resume as a PDF to extract skills and get actionable improvement suggestions.',
  },
  {
    title: 'Skill gap report',
    description: 'Paste a job description to see matched skills, missing requirements, and what to learn next.',
  },
  {
    title: 'Interview practice',
    description: 'Answer role-specific questions and receive structured feedback on your typed responses.',
  },
  {
    title: 'Application tracker',
    description: 'Save each application with its status, deadline, interview date, and personal notes.',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />

        <section className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 text-left">
            How it Works?
          </h2>

          {/* 3-step boxes row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {steps.map((step) => (
              <div
                key={step}
                className="bg-gray-100 border border-gray-200 rounded-lg px-5 py-6 text-sm font-medium text-gray-800"
              >
                {step}
              </div>
            ))}
          </div>

          {/* 4 feature cards row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item) => (
              <Card
                key={item.title}
                title={item.title}
                description={item.description}
                actionLabel="Explore"
              />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}