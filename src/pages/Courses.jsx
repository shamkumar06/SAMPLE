import { Search, PlayCircle, Clock, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';

const MOCK_COURSES = [
    {
        id: 1,
        title: "Basic Computer Literacy",
        instructor: "Priya Sharma",
        duration: "4 Weeks",
        rating: 4.8,
        category: "Technical",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    },
    {
        id: 2,
        title: "Digital Marketing Basics",
        instructor: "Rahul Verma",
        duration: "6 Weeks",
        rating: 4.5,
        category: "Business",
        image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    },
    {
        id: 3,
        title: "English for Employability",
        instructor: "Sarah Jenkins",
        duration: "8 Weeks",
        rating: 4.9,
        category: "Soft Skills",
        image: "https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    },
    {
        id: 4,
        title: "Intro to Mobile Repair",
        instructor: "Tech Skills Institute",
        duration: "3 Weeks",
        rating: 4.6,
        category: "Vocational",
        image: "https://images.unsplash.com/photo-1581092921461-eab62e97a782?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    },
];

export default function Courses() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Explore Courses</h1>
                        <p className="text-gray-600 mt-1">Upgrade your skills with industry-aligned content.</p>
                    </div>
                    <div className="w-full md:w-96">
                        <div className="relative">
                            <Input id="search-courses" placeholder="Search courses..." className="w-full" />
                            <Search className="absolute right-3 top-3 text-gray-400 w-5 h-5" />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {MOCK_COURSES.map((course) => (
                        <Card key={course.id} className="p-0 overflow-hidden hover:shadow-md transition">
                            <img src={course.image} alt={course.title} className="w-full h-40 object-cover" />
                            <div className="p-5">
                                <span className="text-xs font-semibold text-primary bg-indigo-50 px-2 py-1 rounded-full">{course.category}</span>
                                <h3 className="text-lg font-bold mt-2 text-gray-900 line-clamp-1">{course.title}</h3>
                                <p className="text-sm text-gray-500 mt-1">{course.instructor}</p>

                                <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" /> {course.duration}
                                    </div>
                                    <div className="flex items-center gap-1 text-amber-500">
                                        <Star className="w-4 h-4 fill-current" /> {course.rating}
                                    </div>
                                </div>

                                <div className="mt-4 pt-4 border-t border-gray-100">
                                    <Button variant="outline" className="w-full justify-center text-sm py-2">
                                        <PlayCircle className="w-4 h-4" /> Start Learning
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
