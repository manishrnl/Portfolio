import React, {useEffect, useRef, useState} from "react";
import {Link, useLocation} from "react-router-dom";
import {ChevronDown, Menu, Palette, X} from "lucide-react";
import {AnimatePresence, motion} from "framer-motion";
import {themes} from "../utils/themes";

export default function PremiumNavBar({theme, onThemeChange}) {
    const location = useLocation();
    const [visible, setVisible] = useState(true);
    const [menuOpen, setMenuOpen] = useState(false);
    const [themeMenuOpen, setThemeMenuOpen] = useState(false);
    const [hoveredPath, setHoveredPath] = useState(location.pathname);
    const lastScrollY = useRef(0);
    const themeMenuRef = useRef(null);

    const getActivePath = (path) => (path === "/home" ? "/" : path);

    useEffect(() => {
        const handleScroll = () => {
            const current = window.scrollY;
            if (current > lastScrollY.current && current > 100) {
                setVisible(false);
                setMenuOpen(false);
                setThemeMenuOpen(false);
            } else {
                setVisible(true);
            }
            lastScrollY.current = current;
        };
        window.addEventListener("scroll", handleScroll, {passive: true});
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setHoveredPath(getActivePath(location.pathname));
    }, [location.pathname]);

    useEffect(() => {
        const handlePointerDown = (event) => {
            if (themeMenuRef.current && !themeMenuRef.current.contains(event.target)) {
                setThemeMenuOpen(false);
            }
        };
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setThemeMenuOpen(false);
            }
        };
        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const navLinks = [
        {to: "/", label: "Home"},
        {to: "/about-us", label: "Profile"},
        {to: "/projects", label: "My Builds"},
        {to: "/contact-us", label: "Connect"},
        {to: "/resume", label: "Resume"},
    ];

    const getDesktopLinkColor = (path) => {
        const activePath = getActivePath(location.pathname);
        const isActive = activePath === path;
        const isHighlighted = hoveredPath === path;

        if (isHighlighted || isActive) {
            return "bg-gradient-to-r from-blue-600 via-fuchsia-600 to-yellow-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(124,77,255,0.28)]";
        }

        return "text-inherit opacity-80 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:via-fuchsia-600 group-hover:to-yellow-500 group-hover:bg-clip-text group-hover:text-transparent group-hover:opacity-100";
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-[1100] transition-all duration-500 ease-out
            ${visible ? "translate-y-0 opacity-100" : "-translate-y-24 opacity-0"}`}
        >
            <nav className="relative mx-auto flex h-16 w-full items-center justify-between border-b border-white/70 bg-white/85 px-4 shadow-[0_10px_36px_rgba(31,38,135,0.11)] backdrop-blur-2xl transition-all duration-300 dark:border-zinc-800/80 dark:bg-zinc-950/90 dark:shadow-black/30 md:px-7 lg:px-9">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 via-35% to-fuchsia-400/70 to-65% to-transparent opacity-90" />
                <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
                <Link
                    to="/"
                    className="group flex min-w-0 items-center gap-2 rounded-xl py-1.5 pr-2 text-decoration-none sm:gap-3"
                >
                    <img
                        src="/images/rnl-logo.svg"
                        alt="RNL logo"
                        className="block h-9 w-9 shrink-0 rounded-xl shadow-[0_6px_18px_rgba(124,77,255,0.18)] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 dark:hidden"
                    />
                    <img
                        src="/images/rnl-logo-dark.svg"
                        alt=""
                        aria-hidden="true"
                        className="hidden h-9 w-9 shrink-0 rounded-xl shadow-[0_6px_18px_rgba(124,77,255,0.22)] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 dark:block"
                    />
                    <span className="relative block min-w-0">
                        <span className="font-display block bg-gradient-to-r from-blue-600 via-fuchsia-600 to-yellow-500 bg-clip-text text-[15px] font-bold leading-tight text-transparent drop-shadow-[0_0_10px_rgba(124,77,255,0.28)] transition-all group-hover:tracking-[0.01em]">
                            {"Manish"}
                        </span>
                        <span className="font-brand mt-0.5 block max-w-[180px] truncate bg-gradient-to-r from-emerald-500 via-blue-500 to-yellow-500 bg-clip-text text-[10px] uppercase leading-tight tracking-[0.12em] text-transparent sm:max-w-none sm:text-[11px]">
                            Spring | React | Systems
                        </span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-2xl border border-white/70 bg-white/45 px-1.5 py-1 shadow-[0_8px_26px_rgba(31,38,135,0.08)] backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/35 md:flex lg:gap-2">
                    {navLinks.map((item) => (
                        <Link
                            key={item.to}
                            to={item.to}
                            onMouseEnter={() => setHoveredPath(item.to)}
                            onMouseLeave={() => setHoveredPath(location.pathname)}
                            className="font-brand group text-decoration-none relative z-10 rounded-xl px-3 py-2 text-xs font-semibold tracking-[0.11em] transition-all duration-300 hover:-translate-y-0.5 lg:px-4"
                        >
                            <span className={`relative z-10 transition-all duration-300 ${getDesktopLinkColor(item.to)}`}>
                                {item.label}
                            </span>
                            {item.to === hoveredPath && (
                                <motion.span
                                    layoutId="navbar-underline"
                                    className="absolute bottom-0 left-[18%] h-[2px] w-[64%] rounded-full bg-gradient-to-r from-blue-500 via-fuchsia-500 to-yellow-400 shadow-[0_0_14px_rgba(124,77,255,0.55)]"
                                    transition={{
                                        type: "spring",
                                        bounce: 0.25,
                                        duration: 0.5
                                    }}
                                />
                            )}
                            {item.to === hoveredPath && (
                                <span className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-b from-white/20 to-yellow-300/10 opacity-70 dark:from-white/5 dark:to-fuchsia-500/5"></span>
                            )}
                        </Link>
                    ))}
                </div>

                <div className="ml-2 flex shrink-0 items-center gap-1.5 sm:gap-2">
                    <div ref={themeMenuRef} className="relative">
                        <button
                            type="button"
                            onClick={() => setThemeMenuOpen((open) => !open)}
                            className="theme-control flex h-9 items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white/80 px-2.5 text-zinc-900 shadow-sm transition-all hover:-translate-y-0.5 hover:border-yellow-300 hover:bg-yellow-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-yellow-300 dark:hover:border-yellow-400/70 dark:hover:bg-zinc-800 sm:h-10 sm:px-3"
                            aria-haspopup="listbox"
                            aria-expanded={themeMenuOpen}
                            aria-label="Choose portfolio theme"
                        >
                            <Palette size={16}/>
                            <span className="hidden text-xs font-semibold tracking-[0.08em] sm:inline">
                                {themes.find(({id}) => id === theme)?.label}
                            </span>
                            <ChevronDown size={14} className={`transition-transform ${themeMenuOpen ? "rotate-180" : ""}`}/>
                        </button>

                        <AnimatePresence>
                            {themeMenuOpen && (
                                <motion.div
                                    initial={{opacity: 0, y: -8, scale: 0.96}}
                                    animate={{opacity: 1, y: 8, scale: 1}}
                                    exit={{opacity: 0, y: -8, scale: 0.96}}
                                    transition={{duration: 0.16}}
                                    role="listbox"
                                    aria-label="Themes"
                                    className="theme-menu absolute right-0 top-full min-w-44 rounded-2xl border border-white/20 bg-white/95 p-2 shadow-2xl backdrop-blur-2xl dark:border-zinc-700 dark:bg-zinc-950/95"
                                >
                                    {themes.map((item) => (
                                        <button
                                            key={item.id}
                                            type="button"
                                            role="option"
                                            aria-selected={theme === item.id}
                                            onClick={() => {
                                                onThemeChange(item.id);
                                                setThemeMenuOpen(false);
                                            }}
                                            className={`mb-1 flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-zinc-700 transition-colors last:mb-0 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800 ${theme === item.id ? "bg-zinc-100 dark:bg-zinc-800" : ""}`}
                                        >
                                            <span>{item.label}</span>
                                            <span
                                                className="theme-swatch h-4 w-4 rounded-full border border-black/10"
                                                data-swatch={item.id}
                                            />
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="grid h-9 w-9 place-items-center rounded-xl border border-transparent text-zinc-900 transition-colors hover:border-zinc-200 hover:bg-zinc-100 dark:text-zinc-100 dark:hover:border-zinc-800 dark:hover:bg-zinc-900 md:hidden"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? <X size={20} strokeWidth={1.5}/> :
                            <Menu size={20} strokeWidth={1.5}/>}
                    </button>
                </div>

                {/* Mobile Menu Dropdown */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            initial={{opacity: 0, y: -10, scale: 0.95}}
                            animate={{opacity: 1, y: 10, scale: 1}}
                            exit={{opacity: 0, y: -10, scale: 0.95}}
                            className="absolute left-3 right-3 top-full mt-2 overflow-hidden rounded-2xl border border-white/80 bg-white/95 p-2 shadow-[0_18px_50px_rgba(31,38,135,0.18)] backdrop-blur-2xl dark:border-zinc-800 dark:bg-zinc-950/95 md:hidden"
                        >
                            <div className="flex flex-col gap-0.5">
                                {navLinks.map((item, idx) => (
                                    <motion.div
                                        key={item.to}
                                        initial={{opacity: 0, x: -10}}
                                        animate={{opacity: 1, x: 0}}
                                        transition={{delay: idx * 0.05}}
                                    >
                                        <Link
                                            to={item.to}
                                            onClick={() => setMenuOpen(false)}
                                            className={`font-brand flex items-center justify-between rounded-xl px-4 py-3 text-sm uppercase tracking-[0.14em] transition-all ${
                                                getActivePath(location.pathname) === item.to
                                                    ? "bg-gradient-to-r from-blue-50 via-fuchsia-50 to-yellow-50 text-fuchsia-700 dark:from-blue-950/50 dark:via-fuchsia-950/40 dark:to-yellow-950/30 dark:text-yellow-300"
                                                    : "text-zinc-700 hover:translate-x-1 hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-900"
                                            }`}
                                        >
                                            {item.label}
                                            <span className={`h-1.5 w-1.5 rounded-full ${getActivePath(location.pathname) === item.to ? "bg-gradient-to-r from-blue-500 to-yellow-400" : "bg-zinc-300 dark:bg-zinc-700"}`} />
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
}
