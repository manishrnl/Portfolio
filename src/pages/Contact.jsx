import React, {useEffect, useState} from "react";
import {motion} from "framer-motion";
import {
    AlertCircle,
    BriefcaseBusiness,
    CheckCircle2,
    Clock3,
    Loader2,
    Mail,
    MessageCircle,
    MapPin,
    Phone,
    Send,
    Sparkles,
    MapPinned,
    UserRound,
    AtSign,
    MessageSquareText,
    MailCheck,
} from "lucide-react";
import {useNavigate} from "react-router-dom";

const contactStats = [
    {label: "Primary Email", value: "Zoho Mail", Icon: MailCheck},
    {label: "Location", value: "Madhubani", Icon: MapPinned},
    {label: "Best Fit", value: "SDE Roles", Icon: BriefcaseBusiness},
    {label: "Response", value: "Focused Reply", Icon: MessageSquareText},
];

const contactLinks = [
    {
        label: "Email",
        value: "manishrajrnl@zohomail.in",
        meta: "Roles and project briefs",
        href: "mailto:manishrajrnl@zohomail.in",
        Icon: Mail,
        color: "text-red-500",
    },
    {
        label: "Phone",
        value: "+91 9501421887",
        meta: "Clear requirements",
        href: "tel:+919501421887",
        Icon: Phone,
        color: "text-green-600",
    },
    {
        label: "WhatsApp",
        value: "Quick project discussion",
        meta: "Quick discussion",
        href: "https://wa.me/919501421887",
        Icon: MessageCircle,
        color: "text-emerald-500",
    },
];

const Contact = () => {
    const navigate = useNavigate();
    const [isSending, setIsSending] = useState(false);
    const [formStatus, setFormStatus] = useState({
        type: "idle",
        message: "",
    });

    useEffect(() => {
        document.title = "Contact Me - Manish Kumar";
        window.scrollTo({top: 0, behavior: "smooth"});
    }, []);

    const handleSubmit = async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);

        setIsSending(true);
        setFormStatus({type: "idle", message: ""});

        try {
            const response = await fetch("/.netlify/functions/send-contact-email", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.get("name"),
                    email: formData.get("email"),
                    message: formData.get("message"),
                    company: formData.get("company"),
                }),
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok || data.ok === false) {
                throw new Error(data.message || "Message could not be sent right now.");
            }

            form.reset();
            setFormStatus({
                type: "success",
                message: data.message || "Message sent successfully. I will get back to you soon.",
            });
            window.setTimeout(() => navigate("/thank-you"), 700);
        } catch (error) {
            setFormStatus({
                type: "error",
                message: error.message || "Email service is unavailable right now. Please try again later.",
            });
        } finally {
            setIsSending(false);
        }
    };

    return (
        <section className="compact-page relative min-h-screen overflow-hidden bg-gray-100 px-0 py-8 pt-24 text-gray-950 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
            <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                <div className="absolute -left-24 top-24 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/15"></div>
                <div className="absolute right-[-8%] top-44 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl dark:bg-fuchsia-500/15"></div>
                <div className="absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl dark:bg-yellow-400/15"></div>
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.035)_1px,transparent_1px)] bg-[size:34px_34px] opacity-45 dark:bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)]"></div>
            </div>

            <div className="relative z-10 mx-auto w-[86%] max-w-[1280px]">
                <div className="mb-5 text-center">
                    <h1 className="compact-page-title font-display mx-auto mb-3 max-w-4xl text-[36px] font-bold leading-tight text-gray-900 dark:text-zinc-50 md:text-[44px]">
                        {"{Let's Build}"}
                        <span className="bg-gradient-to-r from-blue-600 via-fuchsia-600 to-yellow-500 bg-clip-text text-transparent drop-shadow-[0_0_14px_rgba(124,77,255,0.35)]">
                            {" "}Connect With Me{" "}
                        </span>
                        <span className="text-blue-600 dark:text-yellow-300">{"</>"}</span>
                    </h1>
                    <p className="mx-auto max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-zinc-300">
                        Share the role, project goal, timeline, and technical context.
                    </p>
                </div>

                <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {contactStats.map(({label, value, Icon}) => (
                        <div
                            key={label}
                            className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/75 p-3 shadow-sm backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/75"
                        >
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
                                <Icon size={17}/>
                            </span>
                            <div>
                                <p className="font-brand mb-1 text-xs uppercase tracking-[0.14em] text-gray-500 dark:text-zinc-400">
                                    {label}
                                </p>
                                <p className="font-subheading mb-0 bg-gradient-to-r from-blue-600 via-fuchsia-600 to-yellow-500 bg-clip-text text-sm text-transparent">
                                    {value}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-[0.78fr_1.22fr]">
                    <motion.aside
                        initial={{opacity: 0, y: 26}}
                        animate={{opacity: 1, y: 0}}
                        transition={{duration: 0.65}}
                        className="space-y-3"
                    >
                        <div className="rounded-2xl border border-white/80 bg-white/80 p-4 shadow-lg backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/85">
                            <div className="font-brand mb-3 inline-flex items-center gap-2 rounded-full border border-yellow-200 bg-yellow-50 px-3 py-1.5 text-xs uppercase tracking-[0.14em] text-yellow-800 dark:border-yellow-500/30 dark:bg-yellow-500/10 dark:text-yellow-300">
                                <Sparkles size={15}/>
                                Contact Hub
                            </div>
                            <h2 className="font-subheading mb-2 text-lg text-gray-950 dark:text-zinc-50">
                                Direct Channels
                            </h2>
                            <div className="space-y-2">
                                {contactLinks.map(({label, value, meta, href, Icon, color}) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target={href.startsWith("http") ? "_blank" : undefined}
                                        rel={href.startsWith("http") ? "noreferrer" : undefined}
                                        className="group flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3 text-decoration-none shadow-sm transition-colors hover:bg-blue-50 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:bg-zinc-900"
                                    >
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm dark:bg-zinc-900">
                                            <Icon className={color} size={18}/>
                                        </span>
                                        <span>
                                            <span className="font-subheading block text-sm text-gray-950 dark:text-zinc-50">
                                                {label}
                                            </span>
                                            <span className="block text-xs font-semibold text-gray-700 dark:text-zinc-200">
                                                {value}
                                            </span>
                                            <span className="block text-xs text-gray-500 dark:text-zinc-400">
                                                {meta}
                                            </span>
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-2xl border border-white/80 bg-white/80 p-4 shadow-lg dark:border-zinc-800 dark:bg-zinc-900/85">
                            <div className="mb-3 flex items-center gap-2">
                                <Clock3 className="text-blue-600 dark:text-yellow-300" size={20}/>
                                <h3 className="font-subheading mb-0 text-lg text-gray-950 dark:text-zinc-50">
                                    Include
                                </h3>
                            </div>
                            <p className="mb-0 text-xs leading-relaxed text-gray-600 dark:text-zinc-300">
                                Role or project type, timeline, technologies, and useful links.
                            </p>
                        </div>
                    </motion.aside>

                    <motion.form
                        onSubmit={handleSubmit}
                        initial={{opacity: 0, y: 26}}
                        animate={{opacity: 1, y: 0}}
                        transition={{duration: 0.65, delay: 0.08}}
                        className="rounded-2xl border border-white/80 bg-white/80 p-4 shadow-lg backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/85"
                    >
                        <input
                            type="text"
                            name="company"
                            className="hidden"
                            tabIndex="-1"
                            autoComplete="off"
                        />

                        <div className="mb-4">
                            <div className="font-brand mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs uppercase tracking-[0.14em] text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
                                <Send size={15}/>
                                Send Details
                            </div>
                            <h2 className="font-subheading mb-2 text-lg text-gray-950 dark:text-zinc-50">
                                Send a clear message.
                            </h2>
                            <p className="mb-0 text-xs leading-relaxed text-gray-600 dark:text-zinc-300">
                                Add the project or role, stack, timeline, and expected outcome.
                            </p>
                        </div>

                        <div className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                            <div>
                                <label className="font-brand mb-1.5 flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-gray-700 dark:text-zinc-300">
                                    <UserRound size={14} className="text-blue-600 dark:text-blue-300"/>
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    disabled={isSending}
                                    placeholder="Enter your full name"
                                    className="w-full rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5 text-sm text-gray-900 shadow-inner focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/30 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="font-brand mb-1.5 flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-gray-700 dark:text-zinc-300">
                                    <AtSign size={14} className="text-blue-600 dark:text-blue-300"/>
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    disabled={isSending}
                                    placeholder="you@example.com"
                                    className="w-full rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5 text-sm text-gray-900 shadow-inner focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/30 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-100"
                                />
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="font-brand mb-1.5 flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-gray-700 dark:text-zinc-300">
                                <MessageSquareText size={14} className="text-blue-600 dark:text-blue-300"/>
                                Message Context
                            </label>
                            <textarea
                                name="message"
                                required
                                rows="5"
                                disabled={isSending}
                                placeholder="Project goal, role, stack, timeline, or blocker."
                                className="w-full resize-none rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5 text-sm text-gray-900 shadow-inner focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/30 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-100"
                            ></textarea>
                        </div>

                        {formStatus.type !== "idle" && (
                            <div
                                className={`mb-5 flex items-start gap-3 rounded-2xl border p-4 text-sm font-semibold leading-relaxed ${
                                    formStatus.type === "success"
                                        ? "border-green-200 bg-green-50 text-green-800 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-300"
                                        : "border-red-200 bg-red-50 text-red-800 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
                                }`}
                            >
                                {formStatus.type === "success" ? (
                                    <CheckCircle2 size={20} className="mt-0.5 shrink-0"/>
                                ) : (
                                    <AlertCircle size={20} className="mt-0.5 shrink-0"/>
                                )}
                                <span>{formStatus.message}</span>
                            </div>
                        )}

                        <motion.button
                            type="submit"
                            disabled={isSending}
                            className="font-brand group relative flex w-full items-center justify-center gap-3 overflow-hidden !rounded-full bg-gradient-to-r from-[#7c4dff] via-blue-600 to-[#5c6bc0] px-6 py-3.5 text-base uppercase tracking-widest text-white shadow-lg transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[#7c4dff]/40 disabled:cursor-not-allowed disabled:opacity-75"
                            whileTap={{scale: 0.99}}
                        >
                            {isSending ? (
                                <>
                                    <Loader2 size={18} className="animate-spin"/>
                                    Sending Message
                                </>
                            ) : (
                                <>
                                    <Send size={18} className="transition-transform duration-500 group-hover:translate-x-1"/>
                                    Send Message
                                </>
                            )}
                        </motion.button>
                    </motion.form>
                </div>

                <motion.div
                    initial={{opacity: 0, y: 16}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.65, delay: 0.12}}
                    className="mt-4 w-full overflow-hidden rounded-2xl border border-white/80 bg-white/80 shadow-lg dark:border-zinc-800 dark:bg-zinc-900/85"
                    aria-label="Location map"
                >
                         <div className="overflow-hidden rounded-[2rem] border border-white/80 bg-white/80 shadow-xl backdrop-blur-md transition-all duration-500 ease-out hover:-translate-y-2 hover:translate-x-1 dark:border-zinc-800 dark:bg-zinc-900/85">
                            <div className="font-brand flex items-center gap-2 px-5 py-4 text-sm text-gray-900 transition-all duration-500 ease-out hover:-translate-y-1 hover:translate-x-1 dark:text-zinc-100">
                                <MapPin className="text-blue-600 dark:text-yellow-300" size={22}/>
                                Madhubani, Bihar
                            </div>
                            <div className="h-[320px] overflow-hidden md:h-[380px] xl:h-[330px]">
                                <iframe
                                    src="https://embed.mappls.com/place/CTD6RR?token=przotensqvzqyvqdoxuclfnuednuvkywfxmi&fullscreen=true&zoom=16&pitch=45"
                                    title="Map of Madhubani"
                                    className="h-full w-full border-0 saturate-[1.1]"
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                        </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
