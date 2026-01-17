import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Button from '../components/Button';
import { Award, Briefcase, PlayCircle, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
    const enrolledCourses = [
        { id: 1, title: "Basic Computer Literacy", progress: 65, nextLesson: "MS Word Basics" },
        { id: 3, title: "English for Employability", progress: 30, nextLesson: "Self-Introduction" },
    ];

    return (
        <div className="min-h-screen bg-neutral">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8">

                {/* Welcome Section */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Welcome back, Priya!</h1>
                    <p className="text-gray-600">You are making great progress. Keep it up!</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <Card className="flex items-center gap-4 border-l-4 border-l-primary">
                        <div className="p-3 bg-indigo-50 rounded-full text-primary">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-sm font-medium text-gray-500">Course Progress</h3>
                            <p className="text-2xl font-bold text-gray-900">48%</p>
                        </div>
                    </Card>
                    <Card className="flex items-center gap-4 border-l-4 border-l-secondary">
                        <div className="p-3 bg-amber-50 rounded-full text-secondary">
                            <Award className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-sm font-medium text-gray-500">Badges Earned</h3>
                            <p className="text-2xl font-bold text-gray-900">3</p>
                        </div>
                    </Card>
                    <Card className="flex items-center gap-4 border-l-4 border-l-green-500">
                        <div className="p-3 bg-green-50 rounded-full text-green-600">
                            <Briefcase className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-sm font-medium text-gray-500">Jobs Matched</h3>
                            <p className="text-2xl font-bold text-gray-900">12</p>
                        </div>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content: Enrolled Courses */}
                    <div className="lg:col-span-2 space-y-6">
                        <h2 className="text-xl font-bold text-gray-900">Continue Learning</h2>
                        {enrolledCourses.map((course) => (
                            <Card key={course.id} className="flex flex-col sm:flex-row gap-4 items-center">
                                <div className="w-full sm:w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0 text-gray-400">
                                    <PlayCircle className="w-8 h-8" />
                                </div>
                                <div className="flex-1 w-full text-center sm:text-left">
                                    <h3 className="font-bold text-gray-900">{course.title}</h3>
                                    <p className="text-sm text-gray-500 mb-2">Next: {course.nextLesson}</p>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-primary h-2 rounded-full" style={{ width: `${course.progress}%` }}></div>
                                    </div>
                                </div>
                                <Link to="/player/1">
                                    <Button variant="primary" className="text-sm w-full sm:w-auto">Resume</Button>
                                </Link>
                            </Card>
                        ))}

                        <Card className="bg-indigo-900 text-white overflow-hidden relative">
                            <div className="relative z-10">
                                <h3 className="text-xl font-bold mb-2">Take a Skill Assessment</h3>
                                <p className="text-indigo-200 mb-4 max-w-md">Verify your skills and get a verified badge to show to employers.</p>
                                <Button variant="secondary">Start Quiz</Button>
                            </div>
                            <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-10 translate-y-10">
                                <Award className="w-64 h-64 text-white" />
                            </div>
                        </Card>
                    </div>

                    {/* Sidebar: Recommendations */}
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold text-gray-900">Recommended Jobs</h2>
                        <Card className="space-y-4">
                            <div className="pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                                <h4 className="font-bold text-gray-800">Mobile Technician</h4>
                                <p className="text-sm text-gray-500">Chennai • ₹18k/mo</p>
                                <Button variant="outline" className="w-full mt-2 text-xs py-1">View</Button>
                            </div>
                            <div className="pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                                <h4 className="font-bold text-gray-800">Customer Support</h4>
                                <p className="text-sm text-gray-500">Remote • ₹15k/mo</p>
                                <Button variant="outline" className="w-full mt-2 text-xs py-1">View</Button>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
