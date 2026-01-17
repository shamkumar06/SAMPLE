import { Rocket, BookOpen, Target, Briefcase } from 'lucide-react';

export const BRANCHES_DATA = [
    {
        id: "biotech",
        name: "Biotechnology",
        description: "Merge biology with technology to solve global problems.",
        color: "bg-green-50 text-green-700",
        specializations: [
            {
                id: "bioinformatics",
                name: "Bioinformatics & AI",
                description: "Analyze biological data using code and AI models.",
                skills: [
                    { category: "Core Bio", levels: { foundational: ["Genetics basics", "Sequence formats"], intermediate: ["BLAST", "PyMOL"], advanced: ["Drug Discovery Pipeline"] } },
                    { category: "Tech Stack", levels: { foundational: ["Python", "Linux"], intermediate: ["R/Bioconductor", "SQL"], advanced: ["Nextflow", "Cloud Computing"] } },
                    { category: "AI/ML", levels: { foundational: ["Scikit-learn"], intermediate: ["TensorFlow/PyTorch"], advanced: ["AlphaFold", "LLMs for Bio"] } }
                ],
                pathways: [
                    { id: "industry", title: "Bio-Data Analyst", subtitle: "Immediate Entry", description: "Analyze genomic data for pharma companies.", outcome: "₹5-9 LPA" },
                    { id: "studies", title: "MS/PhD Computational Bio", subtitle: "Research Track", description: "Deep dive into algorithms for biology.", outcome: "Global Research Roles" }
                ],
                checklist: {
                    immediate: ["Learn Python basics", "Understand DNA sequencing"],
                    sprint: ["Build a sequence analyzer", "Learn to use BLAST"],
                    readiness: ["Publish a GitHub project", "Apply to 20 firms"]
                }
            },
            {
                id: "agritech",
                name: "AgriTech & IoT",
                description: "Revolutionize agriculture with sensors and automation.",
                skills: [
                    { category: "IoT", levels: { foundational: ["Arduino", "Sensors"], intermediate: ["ESP32", "MQTT"], advanced: ["LoRaWAN", "Edge AI"] } },
                    { category: "Agriculture", levels: { foundational: ["Soil Science"], intermediate: ["Hydroponics"], advanced: ["Precision Farming"] } }
                ],
                pathways: [
                    { id: "startup", title: "AgriTech Founder", subtitle: "Entrepreneurship", description: "Build automated farm solutions.", outcome: "High Impact" }
                ],
                checklist: {
                    immediate: ["Buy an Arduino kit", "Visit a local farm"],
                    sprint: ["Build soil moisture sensor", "Automate watering"],
                    readiness: ["Deploy pilot at a farm", "Pitch to incubators"]
                }
            }
        ]
    },
    {
        id: "cs",
        name: "Computer Science",
        description: "Build the digital future with software and systems.",
        color: "bg-blue-50 text-blue-700",
        specializations: [
            {
                id: "fullstack",
                name: "Full Stack Development",
                description: "Build complete web applications from frontend to backend.",
                skills: [
                    { category: "Frontend", levels: { foundational: ["HTML/CSS/JS"], intermediate: ["React", "Tailwind"], advanced: ["Next.js", "Performance"] } },
                    { category: "Backend", levels: { foundational: ["Node.js"], intermediate: ["Express", "PostgreSQL"], advanced: ["Microservices", "Docker"] } }
                ],
                pathways: [
                    { id: "industry", title: "SDE-1", subtitle: "Product Companies", description: "Join tech teams building scalable products.", outcome: "₹6-12 LPA" }
                ],
                checklist: {
                    immediate: ["Build a portfolio site", "Learn Git"],
                    sprint: ["Build a full-stack clone", "Deploy to Vercel"],
                    readiness: ["LeetCode Mediums", "System Design Basics"]
                }
            },
            {
                id: "aiml",
                name: "AI & Machine Learning",
                description: "Create intelligent systems that learn from data.",
                skills: [
                    { category: "Math", levels: { foundational: ["Linear Algebra"], intermediate: ["Calculus"], advanced: ["Statistics"] } },
                    { category: "ML Ops", levels: { foundational: ["Python"], intermediate: ["Model Training"], advanced: ["Deployment"] } }
                ],
                pathways: [
                    { id: "industry", title: "ML Engineer", subtitle: "Tech Giants", description: "Deploy models at scale.", outcome: "₹8-15 LPA" }
                ],
                checklist: {
                    immediate: ["Learn Python Libraries", "Kaggle Account"],
                    sprint: ["Train a model on Colab", "Build a Gradio App"],
                    readiness: ["Read Research Papers", "Open Source Contrib"]
                }
            }
        ]
    },
    {
        id: "mech",
        name: "Mechanical Eng.",
        description: "Design and manufacture physical systems.",
        color: "bg-amber-50 text-amber-700",
        specializations: [
            {
                id: "robotics",
                name: "Robotics & Automation",
                description: "Merge mechanics with electronics and code.",
                skills: [
                    { category: "Design", levels: { foundational: ["CAD (SolidWorks)"], intermediate: ["Simulation"], advanced: ["Generative Design"] } },
                    { category: "Control", levels: { foundational: ["Arduino"], intermediate: ["ROS"], advanced: ["Motion Planning"] } }
                ],
                pathways: [
                    { id: "industry", title: "Robotics Engineer", subtitle: "Automation Firms", description: "Design factory automation.", outcome: "₹5-10 LPA" }
                ],
                checklist: {
                    immediate: ["Learn CAD", "Build a simple bot"],
                    sprint: ["Learn ROS Basics", "Simulate in Gazebo"],
                    readiness: ["Build a portfolio of mechanisms", "Internship"]
                }
            }
        ]
    }
];
