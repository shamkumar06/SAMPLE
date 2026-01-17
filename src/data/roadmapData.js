export const SKILLS_DATA = [
    {
        category: "Bioinformatics",
        levels: {
            foundational: ["BLAST", "Sequence alignment basics"],
            intermediate: ["EMBOSS suite", "Phylogenetic analysis"],
            advanced: ["Custom pipeline development", "NGS data processing"],
        },
    },
    {
        category: "IoT/Automation",
        levels: {
            foundational: ["Sensor integration", "MQTT protocols"],
            intermediate: ["Edge computing", "Real-time data streaming"],
            advanced: ["Distributed sensor networks", "Predictive maintenance"],
        },
    },
    {
        category: "AI/ML",
        levels: {
            foundational: ["Scikit-learn", "Basic neural networks"],
            intermediate: ["PyTorch/TensorFlow", "Transfer learning"],
            advanced: ["Model deployment", "MLOps", "LLM fine-tuning"],
        },
    },
    {
        category: "Data Engineering",
        levels: {
            foundational: ["Pandas", "SQL", "Data cleaning"],
            intermediate: ["ETL pipelines", "Database optimization"],
            advanced: ["Real-time processing", "Data warehousing"],
        },
    },
    {
        category: "Cloud Platforms",
        levels: {
            foundational: ["AWS/GCP basics", "S3 storage"],
            intermediate: ["EC2/Compute Engine", "Containerization"],
            advanced: ["Kubernetes", "Serverless architectures"],
        },
    },
];

export const PATHWAYS_DATA = [
    {
        id: "industry",
        title: "Option 1: Direct Industry Entry",
        subtitle: "Immediate Job Focus",
        targetRoles: "Bioinformatics Analyst, IoT Solutions Developer, ML Engineer (Biotech)",
        description: "Focus on building a portfolio and getting certified to land a job in 6 months.",
        actionPlan: [
            "Months 1-2: Build 3 portfolio projects (e.g., automated hydroponics with ML).",
            "Months 3-4: Complete 2 industry certifications (AWS, Bioinformatics).",
            "Months 5-6: Apply to 50+ positions, focusing on startups.",
        ],
        outcome: "₹4-8 LPA entry salary, hands-on role.",
    },
    {
        id: "studies",
        title: "Option 2: Higher Studies First",
        subtitle: "Masters/PhD Path",
        targetRoles: "MTech Bioinformatics, MS Biotechnology with AI specialization",
        description: "Deepen your research capabilities and aim for high-end R&D roles.",
        actionPlan: [
            "Immediate: GATE/NET preparation (6-8 hours/week).",
            "3 months: Identify 10 target universities, contact professors.",
            "6 months: Publish 1-2 conference papers.",
        ],
        outcome: "Specialized expertise, long-term research career.",
    },
    {
        id: "startup",
        title: "Option 3: Startup/Entrepreneurship",
        subtitle: "Build Your Own Venture",
        targetRoles: "Founder - AgriTech, Biotech Analytics",
        description: "Validate a problem and build an MVP for the Indian market.",
        actionPlan: [
            "Problem ID: Interview 20+ biotech labs/farms.",
            "MVP: 3-month sprint to build minimal solution.",
            "Pilot: Deploy with 2-3 beta customers.",
        ],
        outcome: "High risk, high reward. Potential specifically in AgriTech.",
    },
    {
        id: "hybrid",
        title: "Option 4: Hybrid Approach",
        subtitle: "Work + Part-time Studies",
        targetRoles: "R&D Role + GATE Preparation",
        description: "Gain experience and salary while preparing for future studies.",
        actionPlan: [
            "Join R&D role in established company (Biocon, Syngene).",
            "Maintain strict study schedule (15 hours/week) for GATE/NET.",
        ],
        outcome: "Financial stability + Academic progression.",
    },
];

export const CHECKLIST_DATA = {
    immediate: [
        "Audit current GitHub portfolio - ensure 5+ projects with READMEs",
        "Update LinkedIn with project outcomes, not just descriptions",
        "Join 3 professional communities: Biostars, IoT India, HuggingFace forums",
        "Identify 20 target companies across all 4 pathways",
    ],
    sprint: [
        "Complete 1 advanced online course in chosen specialization",
        "Contribute to 2 open-source biotech/IoT projects",
        "Build 1 capstone project demonstrating cross-disciplinary skills",
        "Publish 1 technical article on Medium/Dev.to",
    ],
    readiness: [
        "Create project portfolio website",
        "Practice 50+ technical interview questions (LeetCode + domain-specific)",
        "Attend 2 industry conferences/hackathons",
        "Secure 3-5 professional recommendations",
    ],
};
