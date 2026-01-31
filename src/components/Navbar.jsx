import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, BarChart3, Wand2, Search, MessageSquare, Database, LineChart, PlayCircle, LayoutGrid, ClipboardCheck, FlaskConical, Globe, Settings, Zap, ShieldCheck, Share2 } from 'lucide-react';

const MENU_ITEMS = [
    {
        title: 'Platform',
        hasMegaMenu: true,
        columns: [
            {
                header: 'AI',
                items: [
                    { title: 'AI Agents', desc: 'Sense, decide, and act faster than ever before', icon: Wand2, color: 'bg-blue-100 text-blue-600' },
                    { title: 'AI Visibility', desc: 'See how your brand shows up in AI search', icon: Search, color: 'bg-cyan-100 text-cyan-600' },
                    { title: 'AI Feedback', desc: 'Distill what your customers say they want', icon: MessageSquare, color: 'bg-indigo-100 text-indigo-600' },
                    { title: 'Amplitude MCP', desc: 'Insights from the comfort of your favorite AI tool', icon: Database, color: 'bg-rose-100 text-rose-600' },
                ]
            },
            {
                header: 'INSIGHTS',
                items: [
                    { title: 'Product Analytics', desc: 'Understand the full user journey', icon: BarChart3, color: 'bg-blue-100 text-blue-600' },
                    { title: 'Marketing Analytics', desc: 'Get the metrics you need with one line of code', icon: LineChart, color: 'bg-purple-100 text-purple-600' },
                    { title: 'Session Replay', desc: 'Visualize sessions based on events in your product', icon: PlayCircle, color: 'bg-cyan-100 text-cyan-600' },
                    { title: 'Heatmaps', desc: 'Visualize clicks, scrolls, and engagement', icon: Zap, color: 'bg-blue-50 text-blue-500' },
                ]
            },
            {
                header: 'ACTION',
                items: [
                    { title: 'Guides and Surveys', desc: 'Guide your users and collect feedback', icon: Globe, color: 'bg-blue-100 text-blue-600' },
                    { title: 'Feature Experimentation', desc: 'Innovate with personalized product experiences', icon: FlaskConical, color: 'bg-teal-100 text-teal-600' },
                    { title: 'Web Experimentation', desc: 'Drive conversion with A/B testing powered by data', icon: Settings, color: 'bg-indigo-100 text-indigo-600' },
                    { title: 'Feature Management', desc: 'Build fast, target easily, and learn as you ship', icon: Share2, color: 'bg-blue-50 text-blue-400' },
                    { title: 'Activation', desc: 'Unite data across teams', icon: Zap, color: 'bg-rose-100 text-rose-600' },
                ]
            },
            {
                header: 'DATA',
                items: [
                    { title: 'Data Governance', desc: 'Complete data you can trust', icon: Database, color: 'bg-cyan-100 text-cyan-600' },
                    { title: 'Integrations', desc: 'Connect Amplitude to hundreds of partners', icon: Share2, color: 'bg-rose-100 text-rose-600' },
                    { title: 'Security & Privacy', desc: 'Keep your data secure and compliant', icon: ShieldCheck, color: 'bg-indigo-100 text-indigo-600' },
                    { title: 'Warehouse-native Amplitude', desc: 'Unlock insights from your data warehouse', icon: Database, color: 'bg-blue-100 text-blue-600' },
                ]
            }
        ]
    },
    {
        title: 'Solutions',
        hasMegaMenu: false,
    },
    {
        title: 'Resources',
        hasMegaMenu: false,
    },
    {
        title: 'Pricing',
        hasMegaMenu: false,
    },
];

import { useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();
    const isHomePage = location.pathname === '/';

    const [isScrolled, setIsScrolled] = useState(false);
    const [activeMenu, setActiveMenu] = useState(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [mobileExpandedItem, setMobileExpandedItem] = useState(null);
    const timeoutRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleMouseEnter = (title) => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setActiveMenu(title);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => {
            setActiveMenu(null);
        }, 150);
    };

    const handleToggle = (item) => {
        if (!item.hasMegaMenu) return;
        if (activeMenu === item.title) {
            setActiveMenu(null);
        } else {
            setActiveMenu(item.title);
        }
    };

    const toggleMobileExpanded = (title) => {
        setMobileExpandedItem(mobileExpandedItem === title ? null : title);
    };

    const isWhiteText = isHomePage && !isScrolled;

    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex justify-center pt-6 px-6 pointer-events-none">
            <div
                className={`
          relative w-full max-w-[1240px] h-[72px] flex items-center px-10 rounded-full transition-all duration-300 pointer-events-auto
          ${isScrolled
                        ? 'bg-white/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/20'
                        : isHomePage
                            ? 'bg-white/5 backdrop-blur-sm border border-white/10'
                            : 'bg-white border-slate-200 shadow-sm'
                    }
        `}
            >
                {/* Left: Logo */}
                <div className="flex items-center gap-3 cursor-pointer group shrink-0">
                    <div className="w-10 h-10 bg-[#3B82F6] rounded-xl flex items-center justify-center transition-all group-hover:scale-105 duration-300 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                        <div className="text-white font-extrabold text-xl italic mt-0.5">A</div>
                    </div>
                    <span className={`text-[22px] font-bold tracking-tight transition-colors ${isWhiteText ? 'text-white' : 'text-slate-900'}`}>
                        Amplitude
                    </span>
                </div>

                {/* Center: Navigation */}
                <div className="hidden lg:flex items-center gap-10 ml-12 h-full">
                    {MENU_ITEMS.map((item) => (
                        <div
                            key={item.title}
                            className="relative flex items-center h-full"
                            onMouseEnter={() => handleMouseEnter(item.title)}
                            onMouseLeave={() => handleMouseLeave()}
                        >
                            <button
                                className={`
                                  flex items-center gap-1.5 text-[15px] font-medium transition-all outline-none py-5
                                  ${isWhiteText
                                        ? activeMenu === item.title ? 'text-white' : 'text-slate-300 hover:text-white'
                                        : activeMenu === item.title ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'}
                                `}
                                onClick={() => handleToggle(item)}
                                aria-haspopup={item.hasMegaMenu}
                                aria-expanded={activeMenu === item.title}
                            >
                                {item.title}
                                {item.hasMegaMenu && <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${activeMenu === item.title ? 'rotate-180' : ''}`} />}
                            </button>

                            {/* Mega Menu Panel */}
                            {item.hasMegaMenu && (
                                <div
                                    className={`
                                        absolute top-full -left-10 w-[940px] max-w-[95vw] will-change-[transform,opacity] transition-all duration-200 ease-out bridge-container
                                        ${activeMenu === item.title
                                            ? 'opacity-100 translate-y-0 pointer-events-auto visible'
                                            : 'opacity-0 translate-y-1 invisible pointer-events-none'
                                        }
                                    `}
                                >
                                    <div className="h-4 w-full cursor-default" />
                                    <div className="bg-white rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.15)] border border-slate-100 overflow-hidden">
                                        <div className="grid grid-cols-4 gap-10 py-10 px-12">
                                            {item.columns.map((column) => (
                                                <div key={column.header} className="space-y-6">
                                                    <h5 className="text-[11px] font-bold text-slate-400 tracking-[0.14em] uppercase px-0.5">
                                                        {column.header}
                                                    </h5>
                                                    <div className="space-y-5">
                                                        {column.items.map((subItem) => (
                                                            <div
                                                                key={subItem.title}
                                                                className="group/item flex gap-4 p-2 -mx-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                                                            >
                                                                <div className={`w-9 h-9 rounded-lg shrink-0 flex items-center justify-center opacity-90 ${subItem.color} transition-all group-hover/item:scale-105`}>
                                                                    <subItem.icon size={16} strokeWidth={2.5} />
                                                                </div>
                                                                <div className="space-y-0.5">
                                                                    <h6 className="text-[14px] font-semibold text-slate-800 group-hover/item:text-blue-600 transition-colors leading-snug">
                                                                        {subItem.title}
                                                                    </h6>
                                                                    <p className="text-[12px] text-slate-400 group-hover/item:text-slate-500 transition-colors leading-relaxed line-clamp-2">
                                                                        {subItem.desc}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Right: Actions */}
                <div className="hidden lg:flex items-center gap-6">
                    <button className={`text-[15px] font-semibold transition-colors px-3 py-2 ${isWhiteText ? 'text-white hover:text-blue-400' : 'text-slate-700 hover:text-blue-600'}`}>
                        Login
                    </button>
                    <button className={`
                        px-6 py-2.5 text-[15px] font-semibold rounded-full transition-all active:scale-95 whitespace-nowrap
                        ${isWhiteText
                            ? 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
                            : 'text-[#3B82F6] border border-blue-100 hover:bg-blue-50'
                        }
                    `}>
                        Contact sales
                    </button>
                    <button className="px-6 py-2.5 text-[15px] font-bold bg-[#3B82F6] text-white rounded-full hover:bg-blue-600 transition-all active:scale-95 shadow-[0_4px_15px_rgba(59,130,246,0.3)] whitespace-nowrap">
                        Get started
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className={`lg:hidden p-2 focus:outline-none ${isWhiteText ? 'text-white' : 'text-slate-900'}`}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>

                {/* Mobile Menu Overlay */}
                <div
                    className={`
            absolute top-[calc(100%+12px)] left-0 w-full bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden lg:hidden transition-all duration-300 origin-top
            ${isMobileMenuOpen ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto' : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'}
          `}
                >
                    <div className="p-6 space-y-1 max-h-[80vh] overflow-y-auto">
                        {MENU_ITEMS.map((item) => (
                            <div key={item.title} className="group">
                                <button
                                    className="w-full flex items-center justify-between font-bold text-lg py-3 text-slate-900 hover:text-blue-600 transition-colors outline-none"
                                    onClick={() => item.hasMegaMenu && toggleMobileExpanded(item.title)}
                                >
                                    {item.title}
                                    {item.hasMegaMenu && <PlusMinusIcon isOpen={mobileExpandedItem === item.title} />}
                                </button>
                                {item.hasMegaMenu && (
                                    <div
                                        className={`
                    grid transition-all duration-300 ease-in-out
                    ${mobileExpandedItem === item.title ? 'grid-rows-[1fr] opacity-100 mb-6' : 'grid-rows-[0fr] opacity-0'}
                  `}
                                    >
                                        <div className="overflow-hidden space-y-6 pt-4 border-l-2 border-slate-50 pl-4 ml-1">
                                            {item.columns.map(col => (
                                                <div key={col.header} className="space-y-4">
                                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.12em] px-0.5">{col.header}</div>
                                                    <div className="space-y-4">
                                                        {col.items.map(sub => (
                                                            <div key={sub.title} className="flex gap-3.5 group/mob">
                                                                <div className={`w-7 h-7 rounded-[7px] shrink-0 flex items-center justify-center opacity-90 ${sub.color}`}>
                                                                    <sub.icon size={13} strokeWidth={2.5} />
                                                                </div>
                                                                <div className="space-y-0.5">
                                                                    <div className="text-[13.5px] font-semibold text-slate-800">{sub.title}</div>
                                                                    <div className="text-[11.5px] text-slate-400 leading-relaxed">{sub.desc}</div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                        <div className="pt-6 mt-4 border-t border-slate-100 space-y-4">
                            <button className="w-full py-3 text-center bg-[#2361eb] text-white rounded-full font-semibold hover:bg-blue-700 transition-all active:scale-[0.98] shadow-lg shadow-blue-100/50">
                                Get started
                            </button>
                            <button className="w-full py-3 text-center border border-blue-100 rounded-full font-semibold text-blue-600 hover:bg-blue-50 transition-all active:scale-[0.98]">
                                Contact sales
                            </button>
                            <button className="w-full py-2 text-center text-slate-500 font-semibold hover:text-slate-800 transition-colors">
                                Login
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav >
    );
};

const PlusMinusIcon = ({ isOpen }) => (
    <div className="relative w-4 h-4">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-900 -translate-y-1/2" />
        <div className={`absolute top-0 left-1/2 w-0.5 h-full bg-slate-900 -translate-x-1/2 transition-transform duration-300 ${isOpen ? 'rotate-90 scale-0' : ''}`} />
    </div>
);

export default Navbar;
