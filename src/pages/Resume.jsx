import React, {useEffect} from "react";
import {motion} from "framer-motion";
import {
    Award,
    BriefcaseBusiness,
    Building2,
    CheckCircle2,
    Code2,
    Database,
    Download,
    ExternalLink,
    Layers3,
    LayoutDashboard,
    Network,
    ServerCog,
    ShieldCheck,
    Sparkles,
    Target,
} from "lucide-react";
import {ResumeDownloadLink, ResumeLink} from "../utils/Resume-Data.js";
import {skills} from "../utils/About-Data.js";

const quickInfo = [
    {label: "Core", value: "Java + Spring", Icon: Code2},
    {label: "Frontend", value: "React + Tailwind", Icon: LayoutDashboard},
    {label: "Systems", value: "APIs + Data", Icon: Network},
    {label: "Goal", value: "Backend SDE", Icon: Target},
];

const profileStrengths = [
    {label: "Spring Boot APIs", Icon: ServerCog},
    {label: "Database-backed systems", Icon: Database},
    {label: "React dashboards", Icon: LayoutDashboard},
];

const coreSkills = [
    {title: "Languages", names: ["Java", "Python", "SQL", "C++", "JavaScript"], Icon: Code2},
    {title: "Backend", names: ["Spring Boot", "Spring Security", "Spring AI", "REST APIs", "JWT"], Icon: ServerCog},
    {title: "Data", names: ["PostgreSQL", "MySQL", "MongoDB", "Neo4j", "Redis"], Icon: Database},
    {title: "Delivery", names: ["Docker", "Kafka", "Kubernetes", "Zipkin", "Git"], Icon: Layers3},
];

const projectHighlights = [
    {
        title: "Money Manager",
        detail: "Finance tracking with secure authentication and real-time dashboards.",
        Icon: LayoutDashboard,
    },
    {
        title: "LinkedIn Microservices",
        detail: "Distributed social network using Kafka, Neo4j, Docker, and Kubernetes.",
        Icon: Network,
    },
    {
        title: "University System",
        detail: "JavaFX platform for roles, attendance, fees, marks, and reporting.",
        Icon: Building2,
    },
];

const Resume = () => {
    useEffect(() => {
        document.title = "Resume - Manish Kumar";
        window.scrollTo({top: 0, behavior: "smooth"});
    }, []);

    return (
        <section className="compact-page relative min-h-screen overflow-hidden bg-gray-100 px-0 py-8 pt-24 text-gray-950 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"/>
                <div className="absolute right-[-8%] top-32 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-3xl"/>
            </div>

            <div className="relative z-10 mx-auto w-[86%] max-w-[1280px]">
                <div className="mb-6 text-center">
                    <h1 className="font-display mb-3 text-[36px] font-bold leading-tight text-gray-900 dark:text-zinc-50 md:text-[44px]">
                        {"{Career Profile}"}
                        <span className="bg-gradient-to-r from-blue-600 via-fuchsia-600 to-yellow-500 bg-clip-text text-transparent">
                            {" "}Resume Snapshot
                        </span>
                    </h1>
                    <p className="mx-auto max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-zinc-300">
                        Backend-focused full-stack developer building practical Java, Spring Boot, database,
                        and React projects.
                    </p>
                </div>

                <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {quickInfo.map(({label, value, Icon}) => (
                        <div key={label} className="flex items-center gap-3 rounded-xl border border-white/80 bg-white/75 p-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/75">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
                                <Icon size={17}/>
                            </span>
                            <div>
                                <p className="font-brand mb-0.5 text-[10px] uppercase tracking-[0.14em] text-gray-500 dark:text-zinc-400">{label}</p>
                                <p className="font-subheading mb-0 text-sm text-gray-900 dark:text-zinc-100">{value}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-[0.85fr_1.15fr]">
                    <motion.aside
                        initial={{opacity: 0, y: 20}}
                        animate={{opacity: 1, y: 0}}
                        className="rounded-2xl border border-white/80 bg-white/80 p-5 shadow-lg dark:border-zinc-800 dark:bg-zinc-900/85"
                    >
                        <div className="mb-4 flex items-center gap-3">
                            <span className="rounded-full bg-gradient-to-r from-blue-500 via-fuchsia-500 to-yellow-400 p-[3px]">
                                <img src="/images/Manish.png" alt="Manish Kumar" className="h-16 w-16 rounded-full object-cover"/>
                            </span>
                            <div>
                                <h2 className="font-subheading mb-1 text-xl text-gray-950 dark:text-zinc-50">Manish Kumar</h2>
                                <p className="font-brand mb-0 text-xs text-blue-700 dark:text-blue-300">Backend SDE Aspirant</p>
                            </div>
                        </div>
                        <p className="mb-4 text-xs leading-relaxed text-gray-600 dark:text-zinc-300">
                            Backend developer building secure APIs and complete full-stack workflows.
                        </p>
                        <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
                            {profileStrengths.map(({label, Icon}) => (
                                <div key={label} className="flex items-center gap-2 rounded-xl border border-gray-100 bg-gray-50 px-3 py-2 text-sm text-gray-700 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200">
                                    <Icon size={16} className="text-blue-600 dark:text-blue-300"/>
                                    {label}
                                </div>
                            ))}
                        </div>
                    </motion.aside>

                    <motion.article
                        initial={{opacity: 0, y: 20}}
                        animate={{opacity: 1, y: 0}}
                        transition={{delay: 0.06}}
                        className="rounded-2xl border border-white/80 bg-white/80 p-5 shadow-lg dark:border-zinc-800 dark:bg-zinc-900/85"
                    >
                        <div className="mb-4 flex items-center gap-2">
                            <span className="grid h-9 w-9 place-items-center rounded-xl bg-yellow-50 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-300">
                                <Sparkles size={17}/>
                            </span>
                            <h2 className="font-subheading mb-0 text-lg text-gray-950 dark:text-zinc-50">Professional Summary</h2>
                        </div>
                        <p className="mb-4 text-xs leading-relaxed text-gray-700 dark:text-zinc-300">
                            Java and Spring Boot developer focused on APIs, databases, authentication,
                            microservices, Docker, and practical React interfaces.
                        </p>
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {[
                                {label: "Clean REST design", Icon: ServerCog},
                                {label: "Database-first thinking", Icon: Database},
                                {label: "Production-ready delivery", Icon: ShieldCheck},
                                {label: "Recruiter-friendly projects", Icon: BriefcaseBusiness},
                            ].map(({label, Icon}) => (
                                <div key={label} className="flex items-center gap-2 rounded-xl border border-gray-100 bg-gray-50 px-3 py-2 text-sm text-gray-700 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200">
                                    <CheckCircle2 size={15} className="text-green-600 dark:text-green-400"/>
                                    <Icon size={14} className="text-blue-600 dark:text-blue-300"/>
                                    {label}
                                </div>
                            ))}
                        </div>
                    </motion.article>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {coreSkills.map(({title, names, Icon}) => (
                        <article key={title} className="min-w-0 rounded-xl border border-white/80 bg-white/75 p-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/75">
                            <div className="mb-2 flex items-center gap-2">
                                <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-blue-600 to-fuchsia-600 text-white">
                                    <Icon size={16}/>
                                </span>
                                <h3 className="font-subheading mb-0 text-sm text-gray-950 dark:text-zinc-50">{title}</h3>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {names.map((name) => {
                                    const skill = skills.find((item) => item.name === name);
                                    return (
                                        <span
                                            key={name}
                                            className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-2 py-1 text-[11px] font-semibold text-gray-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
                                        >
                                            {skill?.icon ? (
                                                <img
                                                    src={skill.icon}
                                                    alt=""
                                                    className="h-3.5 w-3.5 object-contain"
                                                    loading="lazy"
                                                    onError={(event) => {
                                                        event.currentTarget.style.display = "none";
                                                    }}
                                                />
                                            ) : (
                                                <CheckCircle2 size={12} className="text-blue-600 dark:text-blue-300"/>
                                            )}
                                            {name}
                                        </span>
                                    );
                                })}
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
                    {projectHighlights.map(({title, detail, Icon}) => (
                        <article key={title} className="flex gap-3 rounded-xl border border-white/80 bg-white/75 p-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/75">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
                                <Icon size={17}/>
                            </span>
                            <div>
                                <h3 className="font-subheading mb-1 text-sm text-gray-950 dark:text-zinc-50">{title}</h3>
                                <p className="mb-0 text-xs leading-relaxed text-gray-600 dark:text-zinc-300">{detail}</p>
                            </div>
                        </article>
                    ))}
                </div>

                <motion.article
                    initial={{opacity: 0, y: 16}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.6, delay: 0.12}}
                    className="mt-4 grid grid-cols-1 gap-4 rounded-2xl border border-white/80 bg-white/75 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/75 md:grid-cols-[0.72fr_1.28fr]"
                >
                    <a
                        href="/images/course-completion-certificate.png"
                        target="_blank"
                        rel="noreferrer"
                        className="group block overflow-hidden rounded-xl border border-blue-100 bg-white text-decoration-none shadow-sm transition-transform duration-1000 ease-out hover:-translate-y-1 dark:border-zinc-700 dark:bg-zinc-950"
                        aria-label="Open Spring Boot 0 to 100 certificate"
                    >
                        <img
                            src="/images/course-completion-certificate.png"
                            alt="Manish Kumar Spring Boot 0 to 100 Cohort 3.0 certificate"
                            loading="lazy"
                            decoding="async"
                            className="h-[150px] w-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
                        />
                    </a>
                    <div className="flex flex-col justify-center">
                        <div className="mb-2 flex items-center gap-2">
                            <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
                                <Award size={18}/>
                            </span>
                            <div>
                                <p className="font-brand mb-0.5 text-[10px] uppercase tracking-[0.14em] text-gray-500 dark:text-zinc-400">
                                    Certification
                                </p>
                                <h3 className="font-subheading mb-0 text-sm text-gray-950 dark:text-zinc-50">
                                    Spring Boot 0 to 100
                                </h3>
                            </div>
                        </div>
                        <p className="mb-2 text-xs leading-relaxed text-gray-600 dark:text-zinc-300">
                            Completed the Cohort 3.0 backend development program from Coding Shuttle.
                        </p>
                        <div className="mb-3 flex flex-wrap gap-1.5">
                            {[
                                "Java",
                                "Spring Boot",
                                "Spring Security",
                                "REST APIs",
                                "JPA",
                                "Hibernate",
                                "MySQL",
                                "PostgreSQL",
                                "Redis",
                                "Docker",
                                "Kafka",
                                "Microservices",
                                "AWS",
                                "JUnit 5",
                            ].map((tech) => {
                                const skill = skills.find((item) => item.name === tech);
                                return (
                                    <span
                                        key={tech}
                                        className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-2 py-1 text-[10px] font-semibold text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300"
                                    >
                                        {skill?.icon ? (
                                            <img
                                                src={skill.icon}
                                                alt=""
                                                className="h-3.5 w-3.5 object-contain"
                                                loading="lazy"
                                            />
                                        ) : (
                                            <CheckCircle2 size={12} className="shrink-0"/>
                                        )}
                                        {tech}
                                    </span>
                                );
                            })}
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            <p className="mb-0 text-xs font-semibold text-gray-700 dark:text-zinc-300">
                                Issued 26 January 2026
                            </p>
                            <a
                                href="https://app.codingshuttle.com/certificate/verify/JTIIYJ9M"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 text-decoration-none hover:text-fuchsia-600 dark:text-blue-300 dark:hover:text-yellow-300"
                            >
                                <ExternalLink size={14}/>
                                Verify certificate
                            </a>
                        </div>
                    </div>
                </motion.article>

                <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-600 via-fuchsia-600 to-yellow-500 p-4 text-white shadow-lg md:flex-row">
                    <div>
                        <p className="mb-1 text-xs uppercase tracking-[0.16em] text-white/80">Full Resume</p>
                        <p className="mb-0 text-sm font-semibold">View or download the complete document.</p>
                    </div>
                    <div className="flex gap-2">
                        <a href={ResumeLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-blue-700 text-decoration-none">
                            <ExternalLink size={16}/>
                            View
                        </a>
                        <a href={ResumeDownloadLink} download="Manish-Kumar-Resume.pdf" className="flex items-center gap-2 rounded-full border border-white/60 bg-white/10 px-4 py-2 text-sm font-semibold text-white text-decoration-none">
                            <Download size={16}/>
                            Download
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Resume;
