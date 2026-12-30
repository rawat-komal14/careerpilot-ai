import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="bg-gray-50 border-b border-gray-200 py-16 md:py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
          Know what your resume is missing before you apply
        </h1>
        <p className="text-base md:text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Upload your resume, compare it against job descriptions, practice interviews, and track every internship application in one place.
        </p>
        <Link
          to="/dashboard"
          className="inline-block bg-gray-900 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition"
        >
          Get Started
        </Link>
      </div>
    </section>
  );
}