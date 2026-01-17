import { useState } from 'react';
import Card from './Card';
import Button from './Button';
import { CheckCircle, Circle } from 'lucide-react';
import { SKILLS_DATA } from '../data/roadmapData';

export default function SkillsMatrix() {
    const [activeTab, setActiveTab] = useState('Foundational');

    // Simple manual toggle state (mock persistence)
    const [completedSkills, setCompletedSkills] = useState({});

    const toggleSkill = (skill) => {
        setCompletedSkills(prev => ({
            ...prev,
            [skill]: !prev[skill]
        }));
    };

    const getLevelKey = (tabName) => tabName.toLowerCase();

    return (
        <Card className="p-6">
            <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-100 pb-4">
                {['Foundational', 'Intermediate', 'Advanced'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition ${activeTab === tab
                                ? 'bg-primary text-white shadow-md'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="space-y-6">
                {SKILLS_DATA.map((categoryData, index) => (
                    <div key={index}>
                        <h3 className="text-lg font-bold text-gray-800 mb-3">{categoryData.category}</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {categoryData.levels[getLevelKey(activeTab)]?.map((skill) => (
                                <div
                                    key={skill}
                                    onClick={() => toggleSkill(skill)}
                                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition ${completedSkills[skill]
                                            ? 'bg-green-50 border-green-200'
                                            : 'bg-white border-gray-200 hover:border-primary'
                                        }`}
                                >
                                    {completedSkills[skill] ? (
                                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                                    ) : (
                                        <Circle className="w-5 h-5 text-gray-400 flex-shrink-0" />
                                    )}
                                    <span className={`${completedSkills[skill] ? 'text-green-800 font-medium' : 'text-gray-700'}`}>
                                        {skill}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
}
