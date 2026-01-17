import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import SkillsMatrix from '../components/SkillsMatrix'; // You might need to make this dynamic too
import { BRANCHES_DATA } from '../data/branchesData';
import { CheckCircle, Circle, ArrowLeft } from 'lucide-react';
import Card from '../components/Card';
import { useState } from 'react';

// Simplified version of components inline for dynamic data handling, 
// or you can pass props to original components. For speed/clarity, creating a dynamic view here.

export default function RoadmapDetail() {
    const { branchId, specId } = useParams();

    const branch = BRANCHES_DATA.find(b => b.id === branchId);
    const specialization = branch?.specializations.find(s => s.id === specId);

    if (!branch || !specialization) {
        return <div className="p-8">Roadmap not found. <Link to="/career-roadmap" className="text-primary">Go back</Link></div>;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 py-8">
                    <Link to="/career-roadmap" className="flex items-center gap-2 text-gray-500 hover:text-primary mb-4 text-sm font-medium">
                        <ArrowLeft className="w-4 h-4" /> Back to Hub
                    </Link>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{specialization.name} Roadmap</h1>
                    <p className="text-lg text-gray-600">{branch.name} • {specialization.description}</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">

                {/* Dynamic Skills */}
                <section>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Required Skills Matrix</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {specialization.skills.map((skillGroup, idx) => (
                            <Card key={idx} className="p-5">
                                <h3 className="font-bold text-lg mb-4 text-primary">{skillGroup.category}</h3>
                                <div className="space-y-4">
                                    <div>
                                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Foundational</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {skillGroup.levels.foundational.map(s => (
                                                <span key={s} className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded">{s}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Intermediate</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {skillGroup.levels.intermediate.map(s => (
                                                <span key={s} className="px-2 py-1 bg-indigo-50 text-indigo-700 text-sm rounded">{s}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Advanced</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {skillGroup.levels.advanced.map(s => (
                                                <span key={s} className="px-2 py-1 bg-amber-50 text-amber-700 text-sm rounded">{s}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Dynamic Pathways */}
                <section>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Career Options</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {specialization.pathways.map((path, idx) => (
                            <Card key={idx} className="hover:shadow-md transition">
                                <h3 className="text-xl font-bold text-gray-900">{path.title}</h3>
                                <p className="text-sm font-semibold text-indigo-600 mb-2">{path.subtitle}</p>
                                <p className="text-gray-600 mb-4">{path.description}</p>
                                <div className="text-sm bg-gray-50 p-2 rounded">
                                    Outcome: <span className="font-medium text-gray-900">{path.outcome}</span>
                                </div>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Dynamic Checklist */}
                <section>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Action Plan</h2>
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">
                            <div className="p-6">
                                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs">1</span>
                                    Immediate
                                </h3>
                                <ul className="space-y-3">
                                    {specialization.checklist.immediate.map((item, i) => (
                                        <li key={i} className="flex gap-3 text-sm text-gray-600">
                                            <Circle className="w-5 h-5 text-gray-300 flex-shrink-0" /> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="p-6">
                                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">2</span>
                                    Sprint (3 Months)
                                </h3>
                                <ul className="space-y-3">
                                    {specialization.checklist.sprint.map((item, i) => (
                                        <li key={i} className="flex gap-3 text-sm text-gray-600">
                                            <Circle className="w-5 h-5 text-gray-300 flex-shrink-0" /> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="p-6">
                                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs">3</span>
                                    Readiness
                                </h3>
                                <ul className="space-y-3">
                                    {specialization.checklist.readiness.map((item, i) => (
                                        <li key={i} className="flex gap-3 text-sm text-gray-600">
                                            <Circle className="w-5 h-5 text-gray-300 flex-shrink-0" /> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
}
