import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';

export default function Home() {
    return (
        <div className="min-h-screen bg-neutral flex flex-col items-center justify-center p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl max-w-2xl w-full text-center">
                <div className="flex justify-center mb-6">
                    <BookOpen className="w-16 h-16 text-primary" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-sans">
                    Skill Development <span className="text-primary">Platform</span>
                </h1>
                <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto">
                    Equipping rural youth and women with job-ready technical and soft skills for a sustainable future.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link
                        to="/login"
                        className="flex items-center justify-center gap-2 bg-primary text-white px-8 py-3 rounded-full hover:bg-indigo-700 transition font-medium text-lg shadow-lg shadow-indigo-200"
                    >
                        Start Learning <ArrowRight className="w-5 h-5" />
                    </Link>
                    <button className="px-8 py-3 rounded-full border-2 border-gray-200 text-gray-700 hover:border-primary hover:text-primary transition font-medium text-lg">
                        Explore Jobs
                    </button>
                </div>
            </div>
        </div>
    );
}
