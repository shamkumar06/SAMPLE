import { MapPin, Building, Banknote } from 'lucide-react';
import Navbar from '../components/Navbar';
import Button from '../components/Button';
import Card from '../components/Card';

const MOCK_JOBS = [
    {
        id: 1,
        title: "Smartphone Technician",
        company: "TechFix Solutions",
        location: "Coimbatore, Tamil Nadu",
        salary: "₹15,000 - ₹20,000 / mo",
        type: "Full-time",
    },
    {
        id: 2,
        title: "Data Entry Operator",
        company: "Global Services Pvt Ltd",
        location: "Remote / WFH",
        salary: "₹12,000 - ₹18,000 / mo",
        type: "Contract",
    },
    {
        id: 3,
        title: "Retail Sales Associate",
        company: "Spencer's Retail",
        location: "Chennai, Tamil Nadu",
        salary: "₹18,000 - ₹25,000 / mo",
        type: "Full-time",
    },
    {
        id: 4,
        title: "Junior Web Developer",
        company: "StartUp Inc.",
        location: "Madurai, Tamil Nadu",
        salary: "₹20,000 - ₹30,000 / mo",
        type: "Full-time",
    },
];

export default function Jobs() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">Latest Job Opportunities</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {MOCK_JOBS.map((job) => (
                        <Card key={job.id} className="hover:border-primary transition group">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition">{job.title}</h3>
                                    <p className="text-gray-600 font-medium">{job.company}</p>
                                </div>
                                <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">
                                    {job.type}
                                </span>
                            </div>

                            <div className="mt-4 space-y-2">
                                <div className="flex items-center text-sm text-gray-500 gap-2">
                                    <MapPin className="w-4 h-4" /> {job.location}
                                </div>
                                <div className="flex items-center text-sm text-gray-500 gap-2">
                                    <Banknote className="w-4 h-4" /> {job.salary}
                                </div>
                                <div className="flex items-center text-sm text-gray-500 gap-2">
                                    <Building className="w-4 h-4" /> On-site
                                </div>
                            </div>

                            <div className="mt-6 flex gap-3">
                                <Button variant="primary" className="flex-1 justify-center">
                                    Apply Now
                                </Button>
                                <Button variant="outline" className="flex-1 justify-center">
                                    View Details
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
