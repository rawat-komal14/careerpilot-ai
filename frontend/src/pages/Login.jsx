import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Login() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-md mx-auto w-full px-4 py-16">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Log in / Sign up</h1>
        <p className="text-gray-600">
          Authentication with email and password will be connected in an upcoming week.
        </p>
      </main>
      <Footer />
    </div>
  );
}