import React, {useEffect, useState} from "react";
import {motion} from "framer-motion";
import Motto from "../components/Motto.jsx";
import {ArrowRight, Download, Loader2, Mail} from "lucide-react";
import {ResumeLink} from "../utils/Resume-Data.js";
import {useNavigate} from "react-router-dom";

const stats = [
    {value: "2026", label: "Graduation year"},
    {value: "Java", label: "Primary language"},
    {value: "Spring", label: "Backend foundation"},
    {value: "React", label: "Interface toolkit"},
];

export default function Home() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState({projects: false, contact: false, resume: false});

    useEffect(() => {
        document.title = "Manish Kumar | Backend-Focused Software Developer";
        window.scrollTo({top: 0, behavior: "smooth"});
    }, []);

    const openRoute = (type, path) => {
        setLoading((current) => ({...current, [type]: true}));
        navigate(path);
    };

    const openResume = () => {
        setLoading((current) => ({...current, resume: true}));
        window.open(ResumeLink, "_blank", "noopener,noreferrer");
        setLoading((current) => ({...current, resume: false}));
    };

    return (
        <section className="relative min-h-screen overflow-hidden bg-white pt-28 pb-16 text-gray-950 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/15"/>
                <div className="absolute right-[-8%] top-16 h-[28rem] w-[28rem] rounded-full bg-fuchsia-500/10 blur-3xl dark:bg-fuchsia-500/15"/>
                <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.035)_1px,transparent_1px)] bg-[size:40px_40px] opacity-40 dark:opacity-20"/>
            </div>

            <div className="relative z-10 mx-auto w-[90%] max-w-[1500px]">
                <div className="grid min-h-[560px] items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
                    <motion.div
                        initial={{opacity: 0, y: 24}}
                        animate={{opacity: 1, y: 0}}
                        transition={{duration: 0.65}}
                        className="text-center lg:text-left"
                    >
                        <p className="font-brand mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50 px-4 py-2 text-xs uppercase tracking-[0.18em] text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
                            <span className="h-2 w-2 rounded-full bg-emerald-500"/>
                            Available for backend SDE roles
                        </p>

                        <h1 className="font-display mb-6 text-[44px] font-bold leading-[1.02] tracking-tight text-gray-950 dark:text-zinc-50 sm:text-[58px] xl:text-[68px]">
                            I build backend systems
                            <span className="block bg-gradient-to-r from-blue-600 via-fuchsia-600 to-yellow-500 bg-clip-text text-transparent">
                                that make products work.
                            </span>
                        </h1>

                        <p className="mx-auto max-w-2xl text-base leading-8 text-gray-600 dark:text-zinc-300 md:text-lg lg:mx-0">
                            Java and Spring Boot developer focused on REST APIs, database-backed
                            workflows, distributed services, authentication, and React interfaces.
                        </p>

                        <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                            <motion.button
                                type="button"
                                onClick={() => openRoute("projects", "/projects")}
                                disabled={loading.projects}
                                whileHover={{y: -3}}
                                whileTap={{scale: 0.98}}
                                transition={{duration: 1, ease: "easeOut"}}
                                className="font-brand flex min-w-[180px] items-center justify-center gap-2 rounded-full bg-gray-950 px-6 py-3 text-sm font-semibold text-white shadow-xl transition-colors hover:bg-blue-700 disabled:opacity-70 dark:bg-white dark:text-zinc-950"
                            >
                                {loading.projects ? <><Loader2 size={18} className="animate-spin"/>Opening</> : <>Explore projects <ArrowRight size={18}/></>}
                            </motion.button>
                            <motion.button
                                type="button"
                                onClick={() => openRoute("contact", "/contact-us")}
                                disabled={loading.contact}
                                whileHover={{y: -3}}
                                whileTap={{scale: 0.98}}
                                transition={{duration: 1, ease: "easeOut"}}
                                className="font-brand flex min-w-[180px] items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-800 shadow-sm transition-colors hover:border-blue-500 hover:text-blue-700 disabled:opacity-70 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-yellow-400 dark:hover:text-yellow-300"
                            >
                                {loading.contact ? <><Loader2 size={18} className="animate-spin"/>Opening</> : <><Mail size={18} className="text-red-500"/>Get in touch</>}
                            </motion.button>
                            <motion.button
                                type="button"
                                onClick={openResume}
                                disabled={loading.resume}
                                whileHover={{y: -3}}
                                whileTap={{scale: 0.98}}
                                transition={{duration: 1, ease: "easeOut"}}
                                className="font-brand flex min-w-[180px] items-center justify-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-6 py-3 text-sm font-semibold text-blue-800 transition-colors hover:bg-blue-100 disabled:opacity-70 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300"
                            >
                                {loading.resume ? <><Loader2 size={18} className="animate-spin"/>Opening</> : <><Download size={18}/>View CV</>}
                            </motion.button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{opacity: 0, scale: 0.96}}
                        animate={{opacity: 1, scale: 1}}
                        transition={{duration: 0.7, delay: 0.08}}
                        className="relative mx-auto w-full max-w-[520px]"
                    >
                        <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-blue-500/15 via-fuchsia-500/10 to-yellow-400/15 blur-2xl"/>
                        <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/80 p-5 shadow-[0_24px_80px_rgba(31,38,135,0.16)] backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/85">
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <p className="font-brand mb-1 text-xs uppercase tracking-[0.18em] text-gray-500 dark:text-zinc-400">System profile</p>
                                    <h2 className="font-subheading mb-0 text-xl text-gray-950 dark:text-zinc-50">Manish Kumar</h2>
                                </div>
                                <img src="/images/rnl-logo.svg" alt="RNL monogram" className="h-14 w-14 rounded-2xl shadow-lg dark:hidden"/>
                                <img src="/images/rnl-logo-dark.svg" alt="" aria-hidden="true" className="hidden h-14 w-14 rounded-2xl shadow-lg dark:block"/>
                            </div>
                            <div className="relative mb-5 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 dark:border-zinc-800 dark:bg-zinc-950">
                                <img src="/images/Manish.png" alt="Manish Kumar" className="h-[300px] w-full object-cover object-center" loading="eager" fetchPriority="high" decoding="async"/>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                {["Spring Boot", "React", "Databases"].map((item) => (
                                    <div key={item} className="rounded-xl border border-gray-100 bg-gray-50 px-2 py-3 text-center text-xs font-semibold text-gray-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <div key={stat.label} className="rounded-2xl border border-gray-100 bg-white/75 p-5 text-center shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/70">
                            <p className="font-display mb-1 text-2xl font-bold text-gray-950 dark:text-zinc-50">{stat.value}</p>
                            <p className="font-brand mb-0 text-xs uppercase tracking-[0.14em] text-gray-500 dark:text-zinc-400">{stat.label}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-12">
                    <Motto/>
                </div>
            </div>
        </section>
    );
}
