import {motion} from "framer-motion";
import {memo, useEffect} from "react";
import {
    Bot,
    BrainCircuit,
    BriefcaseBusiness,
    Database,
    Globe2,
    Lightbulb,
    Palette,
    Route,
    Rocket,
    ShieldCheck,
    Sparkles,
    Trophy,
} from "lucide-react";
import Motto from "../components/Motto.jsx";
import {experiences, hobbies, skills} from "../utils/About-Data.js"

const skillCategories = [
    {
        title: "Languages",
        names: ["Java", "C", "C++", "Python", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"],
    },
    {
        title: "Backend & Frontend",
        names: ["Spring Boot", "Spring Security", "Spring AI", "REST APIs", "Microservices", "JavaFX", "Node.js", "React.js", "Android", "Stripe"],
    },
    {
        title: "Databases",
        names: ["PostgreSQL", "MySQL", "MongoDB", "Neo4j", "Redis"],
    },
    {
        title: "Cloud & DevOps",
        names: ["Docker", "Kubernetes", "Kafka", "AWS", "AWS EC2", "Elastic Beanstalk", "GitHub Actions", "Zipkin"],
    },
    {
        title: "Testing & Version Control",
        names: ["JUnit 5", "Mockito", "Git", "GitHub"],
    },
    {
        title: "IDEs & Tools",
        names: ["IntelliJ IDEA", "VS Code", "Android Studio", "Postman", "Maven", "Gradle", "Jira"],
    },
    {
        title: "Core Concepts",
        names: ["System Design", "Distributed Systems", "DSA", "OOP", "DBMS", "Agile/Scrum"],
    },
];

const hobbyIcons = [Rocket, Bot, BrainCircuit, Trophy, Globe2];

const skillCategoryIcons = {
    Languages: Lightbulb,
    "Backend & Frontend": BrainCircuit,
    Databases: Database,
    "Cloud & DevOps": Rocket,
    "Testing & Version Control": ShieldCheck,
    "IDEs & Tools": Sparkles,
    "Core Concepts": Route,
};

const About = () => {
    useEffect(() => {
        document.title = "About Me - Manish Kumar | Portfolio";
        window.scrollTo({top: 0, behavior: "smooth"});
    }, []);

    const fadeUp = {
        hidden: {opacity: 0, y: 30},
        show: {opacity: 1, y: 0, transition: {duration: 0.6, ease: "easeOut"}}
    };

    return (
        <section
            // Adjusted padding-top from pt-40 to pt-28 and py-24 to py-16
            className="compact-page relative min-h-screen flex items-center justify-center text-gray-950 py-10 px-5 overflow-hidden pt-24 bg-white transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100"
        >
            {/* Ambient Background Elements */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]"></div>
                <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-purple-500/10 rounded-full blur-[100px]"></div>
            </div>

            <div className="mx-auto w-[86%] max-w-[1280px] relative z-10">

                {/* Section Header - Scaled down from 7xl to 5xl */}
                <div className="text-center mb-8">
                    <motion.h2
                        className="compact-page-title font-display mb-4 text-[36px] font-bold leading-tight text-gray-900 dark:text-zinc-50 md:text-[44px]"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{once: true}}
                    >
                        {"{Backend Systems}"}
                        <span className="bg-gradient-to-r from-blue-600 via-fuchsia-600 to-yellow-500 bg-clip-text text-transparent drop-shadow-[0_0_14px_rgba(124,77,255,0.35)]">
                            {" "}Engineer Profile{" "}
                        </span>
                        <span className="text-blue-600 dark:text-yellow-300">{"</>"}</span>
                    </motion.h2>
                    <p className="mx-auto max-w-3xl text-sm md:text-base leading-relaxed text-gray-600 dark:text-zinc-300">
                        I build understandable, testable Java and Spring Boot systems that connect backend architecture,
                        database design, cloud tooling, and clean React interfaces.
                    </p>
                    <motion.div
                        className="h-1 w-16 bg-blue-600 mx-auto rounded-full mt-6"
                        initial={{width: 0}}
                        whileInView={{width: 64}}
                        viewport={{once: true}}
                    />
                </div>

                {/* Hero Intro - Scaled text from 2xl to lg/xl */}
                <motion.div
                    className="bg-gray-200/5 backdrop-blur-md mb-8 transition-all duration-500 ease-out dark:bg-zinc-900/20"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{once: true}}
                >
                    <p className="text-center text-sm leading-relaxed italic md:text-base">
                        "Hello there! 👋 I'm <span className="text-gray-950 font-semibold dark:text-zinc-50">Manish Kumar</span> —
                        a Software Development Engineer aspirant specializing in <span
                        className="text-gray-950 border-b border-blue-500 dark:text-zinc-50">scalable Microservices</span> and
                        AI-driven backend systems. I enjoy understanding the complete flow of a product:
                        request handling, database design, security, deployment, and the final UI that users actually touch."
                    </p>
                </motion.div>

                {/* Journey & Experience Grid */}
                <div className="grid grid-cols-1 md:grid-cols-[0.9fr_2fr] gap-4 mb-10 w-full max-w-full">

                    {/* Journey Card - Adjusted padding from p-8 to p-6 */}
                    <motion.div
                         className="cursor-pointer hover:translate-x-3
                                                    hover:-translate-y-3
                                                    transition-all duration-500 ease-out hover:bg-blue-200 p-4
                                                    rounded-3xl
                                                    border
                                                    border-gray-200/10 bg-gray-100/50 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:bg-zinc-800"
                                                      variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{once: true}}
                    >
                        <h3 className="font-subheading mb-2 flex items-center gap-2 text-xl text-gray-950 dark:text-zinc-50">
                            <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                                <Route size={18}/>
                            </span>
                            My Engineering Arc
                        </h3>
                        <p className="text-sm leading-relaxed text-gray-700 dark:text-zinc-300">
                            Currently pursuing B.Tech (C.S.E) with a focus on System Design, my
                            path evolved from simple logic to distributed platforms. I am
                            dedicated to building high-performance systems.
                        </p>
                        <p className="text-sm leading-relaxed text-gray-700 dark:text-zinc-300">
                            I learn by shipping complete projects: desktop systems for fundamentals,
                            Spring Boot APIs for backend depth, and React dashboards for presentation.
                            That mix helps me reason about tradeoffs across the whole stack.
                        </p>
                    </motion.div>

                    {/* Professional Exp Card - Adjusted padding and spacing */}
                    <motion.div
                       className="cursor-pointer hover:translate-x-3
                            hover:-translate-y-3
                            transition-all duration-500 ease-out hover:bg-blue-200 p-4
                            rounded-3xl
                            border
                            border-gray-200/10 bg-gray-100/50 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:bg-zinc-800"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"

                        viewport={{once: true}}
                    >
                        <h3 className="font-subheading mb-3 flex items-center gap-2 text-xl text-gray-950 dark:text-zinc-50">
                            <span className="grid h-9 w-9 place-items-center rounded-xl bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-500/10 dark:text-fuchsia-300">
                                <BriefcaseBusiness size={18}/>
                            </span>
                            Experience Timeline
                        </h3>
                        <div className="space-y-3">
                            {experiences.map((exp, index) => (
                                <div key={index} className="border-l-2 border-blue-500/50 pl-4 transition-all duration-500 ease-out hover:-translate-y-1 hover:translate-x-1">
                                    <h5 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-zinc-100">
                                        {index === 0 ? <BriefcaseBusiness size={16} className="text-blue-600"/> :
                                            index === 1 ? <BrainCircuit size={16} className="text-fuchsia-600"/> :
                                                <Database size={16} className="text-green-600"/>}
                                        {exp.title}
                                    </h5>
                                    <span className="font-brand text-sm uppercase tracking-widest text-blue-800">{exp.date}</span>
                                    <ul className="mt-1 text-sm text-gray-600 space-y-0.5 dark:text-zinc-300">
                                        {exp.points.map((p, i) => <li key={i}>• {p}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Technical Arsenal */}
                <motion.div
                    className="text-center mb-16 rounded-[2rem] border border-gray-100 bg-white/70 p-6 shadow-sm transition-all duration-500 ease-out hover:-translate-y-2 hover:translate-x-1 hover:bg-blue-50 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:bg-zinc-800 md:p-8"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{once: true}}
                >
                    <h3 className="font-subheading mb-3 bg-gradient-to-r from-blue-600 via-violet-600 to-green-500 bg-clip-text text-2xl text-transparent md:text-3xl">Spring-To-UI Toolchain ⚡</h3>
                    <p className="mx-auto max-w-3xl text-base leading-relaxed text-gray-600 dark:text-zinc-300 md:text-lg">
                        A practical stack for building real products: backend APIs, authentication,
                        databases, message queues, deployment tools, and responsive frontend presentation.
                    </p>
                    <div className="mt-7 space-y-5 text-left">
                        {skillCategories.map((category) => {
                            const categorySkills = category.names
                                .map((name) => skills.find((skill) => skill.name === name))
                                .filter(Boolean);
                            const CategoryIcon = skillCategoryIcons[category.title];

                            return (
                                <div key={category.title}>
                                    <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gray-500 dark:text-zinc-400">
                                        <CategoryIcon size={14} className="text-blue-600 dark:text-yellow-300"/>
                                        {category.title}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {categorySkills.map((skill) => (
                                            <motion.a
                                                key={skill.name}
                                                href={skill.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-decoration-none group flex items-center gap-2 rounded-full bg-gray-100 px-3.5 py-2 shadow-sm transition-colors duration-300 hover:bg-yellow-400 dark:bg-zinc-900 dark:hover:bg-yellow-400"
                                            >
                                                <img
                                                    src={skill.icon}
                                                    alt=""
                                                    className="h-5 w-5 object-contain"
                                                    loading="lazy"
                                                    onError={(event) => {
                                                        event.currentTarget.style.display = "none";
                                                    }}
                                                />
                                                <span className="font-brand text-sm text-gray-700 dark:text-zinc-200 dark:group-hover:text-zinc-950">
                                                    {skill.name}
                                                </span>
                                            </motion.a>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{once: true}}
                >
                    {[
                        {
                            title: "Scalable Engineering",
                            Icon: Rocket,
                            desc: "I'm passionate about architecting distributed systems. Whether it's optimizing Neo4j graph queries or deploying Kubernetes clusters, I love building software that scales."
                        },
                        {
                            title: "Data Awareness",
                            Icon: Database,
                            desc: "I pay attention to indexing, query patterns, transactions, and schema decisions because performance starts in the data layer."
                        },
                        {
                            title: "Product Polish",
                            Icon: Palette,
                            desc: "A project should not only run; it should communicate well, load quickly, and feel comfortable on mobile and desktop."
                        },
                    ].map((item) => (
                        <div key={item.title} className="rounded-3xl border border-gray-200/10 bg-gray-100/50 p-5 shadow-sm transition-all duration-500 ease-out hover:-translate-y-2 hover:translate-x-1 hover:bg-blue-200 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:bg-zinc-800">
                            <div className="mb-3 flex items-center gap-3">
                                <span className="grid h-10 w-10 place-items-center rounded-2xl border border-blue-200/80 bg-white text-blue-600 shadow-sm dark:border-zinc-700 dark:bg-zinc-950 dark:text-yellow-300">
                                    <item.Icon size={19}/>
                                </span>
                                <h4 className="font-display mb-0 text-base font-bold text-gray-950 dark:text-zinc-50">{item.title}</h4>
                            </div>
                            <p className="mb-0 text-sm leading-relaxed text-gray-600 dark:text-zinc-300">{item.desc}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Hobbies & Beyond */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    <motion.div
                        className="cursor-pointer hover:translate-x-3
                                hover:-translate-y-3
                                transition-all duration-500 ease-out hover:bg-blue-200 p-5
                                rounded-3xl
                                border
                                border-gray-200/10 bg-gray-100/50 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:bg-zinc-800"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"

                    >
                        <h3 className="font-subheading mb-3 flex items-center gap-2 text-2xl">
                            <span className="grid h-9 w-9 place-items-center rounded-xl bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-300">
                                <Lightbulb size={18}/>
                            </span>
                            Beyond Code
                        </h3>
                        <p className="text-gray-700 text-sm leading-relaxed dark:text-zinc-300">
                            I believe great engineering is rooted in clarity and strategy,
                            inspired by timeless philosophy and competitive sports.
                        </p>
                    </motion.div>

                    <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 rounded-2xl transition-all duration-500 ease-out hover:-translate-y-1 hover:translate-x-1">
                        {hobbies.map((hobby, index) => (
                            (() => {
                                const HobbyIcon = hobbyIcons[index] || Lightbulb;
                                return (
                            <motion.div
                                key={index}
                                className="cursor-pointer hover:translate-x-3
                                hover:-translate-y-3
                                transition-all duration-500 ease-out hover:bg-blue-200 p-5
                                rounded-3xl
                                border
                                border-gray-200/10 bg-gray-100/50 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:bg-zinc-800"
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="show"
                            >
                                <h5 className="font-brand mb-2 flex items-center gap-2 text-sm font-semibold text-yellow-800">
                                    <span className="grid h-8 w-8 place-items-center rounded-xl bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-300">
                                        <HobbyIcon size={16}/>
                                    </span>
                                    {hobby.title.replace(/^[^\w]*\s*/, "")}
                                </h5>
                                <p className="text-gray-600 text-sm leading-relaxed dark:text-zinc-300">{hobby.description}</p>
                            </motion.div>
                                );
                            })()
                        ))}
                    </div>
                </div>

                <div className="mt-16 transition-all duration-500 ease-out hover:-translate-y-2 hover:translate-x-1">
                    <Motto/>
                </div>
            </div>
        </section>
    );
}

export default memo(About);
