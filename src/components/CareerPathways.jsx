import Card from './Card';
import { ArrowRight, Target, BookOpen, Rocket, Briefcase } from 'lucide-react';
import { PATHWAYS_DATA } from '../data/roadmapData';

const ICONS = {
    industry: Target,
    studies: BookOpen,
    startup: Rocket,
    hybrid: Briefcase
};

export default function CareerPathways() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {PATHWAYS_DATA.map((path) => {
                const Icon = ICONS[path.id] || Target;
                return (
                    <Card key={path.id} className="relative overflow-hidden group hover:shadow-md transition duration-300">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition">
                            <Icon className="w-24 h-24 text-primary" />
                        </div>

                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-indigo-50 rounded-lg text-primary">
                                    <Icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">{path.title}</h3>
                            </div>
                            <p className="text-sm font-semibold text-indigo-600 mb-4 uppercase tracking-wide">{path.subtitle}</p>

                            <p className="text-gray-600 mb-4">{path.description}</p>

                            <div className="bg-gray-50 p-4 rounded-lg mb-4">
                                <h4 className="font-bold text-sm text-gray-800 mb-2">Action Plan:</h4>
                                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                                    {path.actionPlan.map((step, i) => (
                                        <li key={i}>{step}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex items-center gap-2 text-sm font-medium text-gray-500 bg-white border border-gray-100 p-2 rounded">
                                Outcome: <span className="text-gray-900">{path.outcome}</span>
                            </div>
                        </div>
                    </Card>
                );
            })}
        </div>
    );
}
