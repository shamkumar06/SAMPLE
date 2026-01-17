import Navbar from '../components/Navbar';
import { BRANCHES_DATA } from '../data/branchesData';
import { ArrowRight, ChevronRight, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';

export default function CareerHub() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 py-16 text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Select Your Branch</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Discover tailored career roadmaps, skill trees, and action plans specific to your engineering discipline.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {BRANCHES_DATA.map((branch) => (
                        <div key={branch.id} className="space-y-4">
                            <div className={`p-6 rounded-xl border border-gray-100 shadow-sm ${branch.color}`}>
                                <div className="flex items-center gap-3 mb-3">
                                    <Layers className="w-6 h-6" />
                                    <h2 className="text-2xl font-bold">{branch.name}</h2>
                                </div>
                                <p className="opacity-90">{branch.description}</p>
                            </div>

                            <div className="space-y-3 pl-4 border-l-2 border-gray-200 ml-4">
                                {branch.specializations.map((spec) => (
                                    <Link
                                        key={spec.id}
                                        to={`/career-roadmap/${branch.id}/${spec.id}`}
                                        className="group block bg-white p-4 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition"
                                    >
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <h3 className="font-bold text-gray-900 group-hover:text-primary transition">{spec.name}</h3>
                                                <p className="text-sm text-gray-500 line-clamp-1">{spec.description}</p>
                                            </div>
                                            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary" />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
