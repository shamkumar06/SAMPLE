import { useState } from 'react';
import Card from './Card';
import { CheckSquare, Square } from 'lucide-react';
import { CHECKLIST_DATA } from '../data/roadmapData';

export default function ActionChecklist() {
    const [checkedItems, setCheckedItems] = useState({});

    const toggleItem = (item) => {
        setCheckedItems(prev => ({
            ...prev,
            [item]: !prev[item]
        }));
    };

    const sections = [
        { id: 'immediate', title: 'Immediate Actions (30 Days)', data: CHECKLIST_DATA.immediate },
        { id: 'sprint', title: 'Skill Acquisition (3-Month Sprint)', data: CHECKLIST_DATA.sprint },
        { id: 'readiness', title: 'Job Readiness (6-Month Horizon)', data: CHECKLIST_DATA.readiness },
    ];

    // Calculate total progress
    const totalItems = sections.reduce((acc, curr) => acc + curr.data.length, 0);
    const completedCount = Object.values(checkedItems).filter(Boolean).length;
    const progress = Math.round((completedCount / totalItems) * 100);

    return (
        <div className="space-y-6">
            <Card className="bg-indigo-600 text-white">
                <div className="flex justify-between items-end mb-2">
                    <div>
                        <h3 className="text-xl font-bold">Your Implementation Progress</h3>
                        <p className="text-indigo-200 text-sm">Keep tracking your milestones</p>
                    </div>
                    <span className="text-3xl font-bold">{progress}%</span>
                </div>
                <div className="w-full bg-indigo-900 rounded-full h-3">
                    <div
                        className="bg-white h-3 rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {sections.map((section) => (
                    <Card key={section.id} className="h-full">
                        <h4 className="font-bold text-lg text-gray-900 mb-4 pb-2 border-b border-gray-100">
                            {section.title}
                        </h4>
                        <div className="space-y-3">
                            {section.data.map((item) => (
                                <div
                                    key={item}
                                    onClick={() => toggleItem(item)}
                                    className="flex items-start gap-3 cursor-pointer group"
                                >
                                    <div className={`mt-0.5 transition-colors ${checkedItems[item] ? 'text-green-500' : 'text-gray-300 group-hover:text-primary'}`}>
                                        {checkedItems[item] ? (
                                            <CheckSquare className="w-5 h-5" />
                                        ) : (
                                            <Square className="w-5 h-5" />
                                        )}
                                    </div>
                                    <span className={`text-sm ${checkedItems[item] ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
