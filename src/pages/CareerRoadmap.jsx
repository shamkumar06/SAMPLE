import Navbar from '../components/Navbar';
import SkillsMatrix from '../components/SkillsMatrix';
import CareerPathways from '../components/CareerPathways';
import ActionChecklist from '../components/ActionChecklist';
import { Compass, Lightbulb, Map } from 'lucide-react';

export default function CareerRoadmap() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            {/* Hero Section */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 py-12">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-indigo-100 rounded-full text-primary">
                            <Map className="w-8 h-8" />
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Career Roadmap</h1>
                    </div>
                    <p className="text-xl text-gray-600 max-w-3xl">
                        Transforming your diverse technical background in biotech, IoT, and AI/ML into a strategic career launch plan.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">

                {/* Section 1: Analysis */}
                <section>
                    <div className="flex items-center gap-2 mb-6">
                        <Lightbulb className="text-amber-500 w-6 h-6" />
                        <h2 className="text-2xl font-bold text-gray-900">Current Position Analysis</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                            <h3 className="font-bold text-blue-900 mb-3">Your Competitive Advantages</h3>
                            <ul className="space-y-2 text-blue-800">
                                <li>• <strong>Technical Breadth:</strong> Bioinformatics + IoT + AI/ML</li>
                                <li>• <strong>Project Portfolio:</strong> Formula SAE, Hydroponics, Robotics</li>
                                <li>• <strong>Tool Proficiency:</strong> Python, CoppeliaSim, HuggingFace</li>
                            </ul>
                        </div>
                        <div className="bg-amber-50 p-6 rounded-xl border border-amber-100">
                            <h3 className="font-bold text-amber-900 mb-3">Industry Reality Check</h3>
                            <p className="text-amber-800">
                                The Indian biotech industry expects job-ready candidates with practical outcomes.
                                The convergence of AI and biotech is creating hybrid roles that traditional curricula don't address.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section 2: Skills Matrix */}
                <section>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Core Skills Checklist</h2>
                    <SkillsMatrix />
                </section>

                {/* Section 3: Strategic Pathways */}
                <section>
                    <div className="flex items-center gap-2 mb-6">
                        <Compass className="text-primary w-6 h-6" />
                        <h2 className="text-2xl font-bold text-gray-900">Strategic Career Pathways</h2>
                    </div>
                    <CareerPathways />
                </section>

                {/* Section 4: Implementation */}
                <section>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Implementation Plan</h2>
                    <ActionChecklist />
                </section>

            </div>
        </div>
    );
}
