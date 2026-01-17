import Navbar from '../components/Navbar';
import Button from '../components/Button';
import Card from '../components/Card';
import { CheckCircle, Play, FileText, Download } from 'lucide-react';

export default function CoursePlayer() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Main Player Area */}
                    <div className="lg:w-3/4">
                        <div className="aspect-video bg-black rounded-xl flex items-center justify-center text-white mb-6">
                            <div className="text-center">
                                <Play className="w-16 h-16 mx-auto mb-2 opacity-80" />
                                <p>Video Player Mock</p>
                            </div>
                        </div>

                        <div className="mb-6">
                            <h1 className="text-2xl font-bold text-gray-900 mb-2">Module 1: Getting Started with Microsoft Word</h1>
                            <p className="text-gray-600">In this lesson, you will learn the basics of the interface and how to create your first document.</p>
                        </div>

                        <div className="flex gap-4 mb-8">
                            <Button variant="primary">Next Lesson</Button>
                            <Button variant="outline"><Download className="w-4 h-4" /> Resources</Button>
                        </div>

                        <div className="prose max-w-none bg-white p-8 rounded-xl shadow-sm">
                            <h3>Lesson Notes</h3>
                            <p>Microsoft Word is a word processing software...</p>
                            <ul>
                                <li>Ribbon Interface</li>
                                <li>Quick Access Toolbar</li>
                                <li>Backstage View</li>
                            </ul>
                        </div>
                    </div>

                    {/* Sidebar Curriculum */}
                    <div className="lg:w-1/4">
                        <Card className="sticky top-24">
                            <h3 className="font-bold text-lg mb-4">Course Content</h3>
                            <div className="space-y-2">
                                <div className="flex items-center gap-3 p-2 bg-indigo-50 text-primary rounded-lg font-medium cursor-pointer">
                                    <Play className="w-4 h-4" /> 1. Intro to Word
                                </div>
                                <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg text-gray-600 cursor-pointer">
                                    <FileText className="w-4 h-4" /> 2. Formatting Text
                                </div>
                                <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg text-gray-600 cursor-pointer">
                                    <FileText className="w-4 h-4" /> 3. Page Layout
                                </div>
                                <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg text-gray-600 cursor-pointer">
                                    <CheckCircle className="w-4 h-4 text-green-500" /> Quiz 1
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
