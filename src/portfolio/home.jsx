// @ts-nocheck

import React, { useState, useEffect } from 'react';
import { Mail, Phone, Linkedin, Globe, MapPin, Code, Database, Server, Award, Briefcase, GraduationCap, ChevronDown, ExternalLink, Github, Menu, X, Sun, Moon, ArrowRight, CheckCircle2, TrendingUp, Users, Zap } from 'lucide-react';
import profileImg from '../assets/image/photo.png'
export default function Portfolio() {
    const [activeSection, setActiveSection] = useState('home');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(true);
    const [scrollY, setScrollY] = useState(0);
    const [isVisible, setIsVisible] = useState({});

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);

            const sections = ['home', 'about', 'experience', 'projects', 'skills', 'education', 'contact'];
            const current = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top <= 100 && rect.bottom >= 100;
                }
                return false;
            });

            if (current) setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setMobileMenuOpen(false);
        }
    };

    const projects = [
        {
            title: "E-Voucher E-Commerce Platform",
            company: "GIFTSUNBOUND OPC PVT LTD",
            duration: "July 2025 – Present",
            role: "Backend Engineer & Tech Lead",
            description: "A comprehensive e-commerce ecosystem for digital voucher sales connecting buyers, merchants, and administrators in a seamless marketplace.",
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
            technologies: ["Laravel", "Filament", "MySQL", "REST API", "Payment Gateway", "Queue Jobs"],
            highlights: [
                "Built complete e-commerce platform from scratch serving 3 user types",
                "Designed 5 role-based admin dashboards with granular permissions",
                "Integrated multiple payment gateways with refund management",
                "Implemented automated voucher issuance and order lifecycle",
                "Optimized MySQL queries reducing response time by 60%",
                "Managed production deployments with zero-downtime releases"
            ],
            metrics: {
                users: "500+",
                uptime: "99.8%",
                apiCalls: "10K+/day"
            }
        },
        {
            title: "AI-Powered Talent Assessment System",
            company: "Perfect Skills Pvt Ltd",
            duration: "Jan 2024 – July 2025",
            role: "Full Stack Developer",
            description: "An intelligent recruitment platform leveraging AI for automated candidate evaluation, skill assessment, and predictive hiring analytics.",
            image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
            technologies: ["Laravel", "Python", "Gemini AI", "Django", "React.js", "PostgreSQL"],
            highlights: [
                "Integrated Gemini AI APIs for automated resume parsing and scoring",
                "Built intelligent question bank with adaptive difficulty levels",
                "Developed real-time assessment proctoring system",
                "Created comprehensive analytics dashboard for hiring managers",
                "Implemented candidate ranking algorithm with 85% accuracy",
                "Reduced hiring time by 40% through automation"
            ],
            metrics: {
                assessments: "2000+",
                accuracy: "85%",
                timeReduction: "40%"
            }
        },
        {
            title: "HR SaaS Platform - Complete Suite",
            company: "Perfect Skills Pvt Ltd",
            duration: "Oct 2023 – Dec 2024",
            role: "Software Developer",
            description: "Enterprise-grade HR management system with modules for recruitment, onboarding, performance tracking, and employee lifecycle management.",
            image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
            technologies: ["Laravel", "MySQL", "Bootstrap", "jQuery", "REST API", "Chart.js"],
            highlights: [
                "Developed Applicant Tracking System (ATS) with pipeline management",
                "Built comprehensive onboarding workflow with digital documentation",
                "Created performance management module with goal tracking",
                "Implemented leave management with approval workflows",
                "Designed employee self-service portal",
                "Integrated email notifications and calendar sync"
            ],
            metrics: {
                modules: "12+",
                companies: "50+",
                employees: "5000+"
            }
        },
        {
            title: "Multi-Vendor Admin Panel",
            company: "GIFTSUNBOUND OPC PVT LTD",
            duration: "July 2025 – Present",
            role: "Lead Developer",
            description: "Sophisticated admin panel system built with Filament, managing complex multi-role permissions for marketplace operations.",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
            technologies: ["Laravel", "Filament", "MySQL", "Chart.js", "Export/Import"],
            highlights: [
                "Designed 5 distinct role-based dashboards",
                "Implemented granular permission system with 50+ access controls",
                "Built real-time analytics with interactive charts and KPIs",
                "Created bulk operations for merchant onboarding",
                "Developed comprehensive audit logging system",
                "Integrated data export in multiple formats"
            ],
            metrics: {
                roles: "5",
                permissions: "50+",
                merchants: "10+"
            }
        },
        {
            title: "REST API Infrastructure",
            company: "GIFTSUNBOUND OPC PVT LTD",
            duration: "July 2025 – Present",
            role: "Backend Architect",
            description: "Robust RESTful API ecosystem powering the e-commerce platform with comprehensive documentation and security.",
            image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
            technologies: ["Laravel", "REST", "SANCTUM", "API Documentation", "Rate Limiting", "Caching"],
            highlights: [
                "Designed 30+ API endpoints with OpenAPI specification",
                "Implemented SANCTUM authentication with token refresh mechanism",
                "Built rate limiting to prevent API abuse",
                "Created comprehensive API documentation with Postman",
                "Implemented request/response validation and error handling",
                "Added Redis caching for performance optimization"
            ],
            metrics: {
                endpoints: "30+",
                avgResponse: "120ms",
                dailyReqs: "50K+"
            }
        },
        {
            title: "Invoice & Payment Management System",
            company: "GIFTSUNBOUND OPC PVT LTD",
            duration: "July 2025 – Present",
            role: "Backend Engineer",
            description: "Automated financial management system handling invoicing, payments and reconciliation for e-commerce operations.",
            image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
            technologies: ["Laravel", "Payment Gateways", "PDF Generation", "MySQL", "Queue Jobs"],
            highlights: [
                "Integrated multiple payment gateways (Razorpay, Payu)",
                "Built automated invoice generation with PDF templates",
                "Implemented refund processing with approval workflows",
                "Created financial reporting and reconciliation module",
                "Developed transaction tracking with audit trails",
                "Built automated payment reminder system"
            ],
            metrics: {
                transactions: "10K+",
                processed: "₹50L+",
                refundTime: "2 hours"
            }
        }
    ];

    const skills = {
        backend: [
            { name: "PHP", level: 95, icon: "🐘" },
            { name: "Laravel", level: 95, icon: "🔴" },
            { name: "Python", level: 80, icon: "🐍" },
            { name: "Django", level: 75, icon: "🟢" },
            { name: "REST APIs", level: 90, icon: "🔌" },
            { name: "MySQL", level: 90, icon: "🗄️" }
        ],
        frontend: [
            { name: "React.js", level: 85, icon: "⚛️" },
            { name: "JavaScript", level: 85, icon: "💛" },
            { name: "Tailwind CSS", level: 90, icon: "🎨" },
            { name: "Bootstrap", level: 90, icon: "🅱️" },
            { name: "HTML5/CSS3", level: 95, icon: "🌐" },
            { name: "jQuery", level: 80, icon: "📘" }
        ],
        tools: [
            { name: "Git", level: 90, icon: "📦" },
            { name: "Postman", level: 95, icon: "📮" },
            { name: "VS Code", level: 95, icon: "💻" },
            { name: "Filament", level: 95, icon: "⚡" },
        ],
        concepts: [
            { name: "MVC Architecture", level: 95 },
            { name: "OOP", level: 95 },
            { name: "DBMS", level: 90 },
            { name: "SaaS Development", level: 90 },
            { name: "AI Integration", level: 85 },
            { name: "Web Hosting", level: 85 }
        ]
    };

    const achievements = [
        {
            icon: <Users className="w-6 h-6" />,
            value: "500+",
            label: "Active Users",
            color: "from-blue-500 to-blue-600"
        },
        {
            icon: <TrendingUp className="w-6 h-6" />,
            value: "99.8%",
            label: "System Uptime",
            color: "from-green-500 to-green-600"
        },
        {
            icon: <Zap className="w-6 h-6" />,
            value: "60%",
            label: "Performance Boost",
            color: "from-purple-500 to-purple-600"
        },
        {
            icon: <CheckCircle2 className="w-6 h-6" />,
            value: "6+",
            label: "Major Projects",
            color: "from-orange-500 to-orange-600"
        }
    ];

    return (
        <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-950 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
            {/* Background Decorative Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className={`absolute -top-40 -right-40 w-80 h-80 ${darkMode ? 'bg-blue-500/5' : 'bg-blue-500/10'} rounded-full blur-3xl`} style={{ transform: `translateY(${scrollY * 0.5}px)` }}></div>
                <div className={`absolute top-1/2 -left-40 w-80 h-80 ${darkMode ? 'bg-purple-500/5' : 'bg-purple-500/10'} rounded-full blur-3xl`} style={{ transform: `translateY(${-scrollY * 0.3}px)` }}></div>
                <div className={`absolute -bottom-40 -right-40 w-80 h-80 ${darkMode ? 'bg-pink-500/5' : 'bg-pink-500/10'} rounded-full blur-3xl`}></div>
            </div>

            {/* Navigation */}
            <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollY > 50 ? (darkMode ? 'bg-gray-900/95 backdrop-blur-md shadow-lg' : 'bg-white/95 backdrop-blur-md shadow-lg') : ''}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16 sm:h-20">
                        <button
                            onClick={() => scrollToSection('home')}
                            className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent hover:scale-105 transition-transform"
                        >
                            DW
                        </button>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex space-x-1 xl:space-x-2">
                            {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => scrollToSection(item.toLowerCase())}
                                    className={`px-3 xl:px-4 py-2 rounded-lg transition-all relative group ${activeSection === item.toLowerCase()
                                            ? 'text-blue-500 font-medium'
                                            : darkMode ? 'text-gray-300 hover:text-white hover:bg-gray-800/50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                                        }`}
                                >
                                    {item}
                                    <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all group-hover:w-full ${activeSection === item.toLowerCase() ? 'w-full' : ''
                                        }`}></span>
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center space-x-2 sm:space-x-4">
                            <button
                                onClick={() => setDarkMode(!darkMode)}
                                className={`p-2 sm:p-2.5 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-200 hover:bg-gray-300'}`}
                                aria-label="Toggle dark mode"
                            >
                                {darkMode ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
                            </button>

                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="lg:hidden p-2 sm:p-2.5 rounded-lg hover:bg-gray-800/50 transition-colors"
                                aria-label="Toggle menu"
                            >
                                {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className={`lg:hidden ${darkMode ? 'bg-gray-900/98' : 'bg-white/98'} border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'} backdrop-blur-md`}>
                        <div className="px-4 py-4 space-y-2 max-h-[calc(100vh-5rem)] overflow-y-auto">
                            {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => scrollToSection(item.toLowerCase())}
                                    className={`block w-full text-left px-4 py-3 rounded-lg transition-all ${activeSection === item.toLowerCase()
                                            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                                            : darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                                        }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16 sm:pt-20 pb-12 relative">
                <div className="max-w-6xl mx-auto text-center relative z-10 w-full">
                    <div className="mb-6 sm:mb-8 animate-fade-in">
                        <div
                            className={`w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-full p-1 
    ${darkMode ? 'bg-gradient-to-br from-blue-500 to-purple-500' : 'bg-gradient-to-br from-blue-600 to-purple-600'}
    shadow-2xl ring-4 ${darkMode ? 'ring-gray-800' : 'ring-gray-200'}`}
                        >
                            <img
                                src={profileImg}
                                alt="Dilip Waghmare"
                                className="w-full h-full rounded-full object-cover bg-white"
                            />
                        </div>
                    </div>


                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 animate-slide-up px-4">
                        <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                            Dilip Waghmare
                        </span>
                    </h1>

                    <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl mb-3 sm:mb-4 animate-slide-up px-4" style={{ animationDelay: '0.2s' }}>
                        Backend Engineer | Software Developer
                    </p>

                    <p className={`text-base sm:text-lg md:text-xl mb-6 sm:mb-8 ${darkMode ? 'text-gray-400' : 'text-gray-600'} animate-slide-up px-4`} style={{ animationDelay: '0.4s' }}>
                        Laravel + Filament | E-commerce Systems | Team Lead
                    </p>

                    <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-12 animate-slide-up px-4" style={{ animationDelay: '0.6s' }}>
                        <a href="mailto:dilipwaghmarep15@gmail.com" className={`flex items-center space-x-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg transition-all hover:scale-105 ${darkMode ? 'bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20' : 'bg-blue-100 hover:bg-blue-200'} text-sm sm:text-base`}>
                            <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                            <span>Email</span>
                        </a>
                        <a href="tel:+917057175627" className={`flex items-center space-x-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg transition-all hover:scale-105 ${darkMode ? 'bg-green-500/10 hover:bg-green-500/20 border border-green-500/20' : 'bg-green-100 hover:bg-green-200'} text-sm sm:text-base`}>
                            <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                            <span>Call</span>
                        </a>
                        <a href="https://www.linkedin.com/in/dilip-waghmare-88b47423b/" target="_blank" rel="noopener noreferrer" className={`flex items-center space-x-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg transition-all hover:scale-105 ${darkMode ? 'bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20' : 'bg-blue-100 hover:bg-blue-200'} text-sm sm:text-base`}>
                            <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                            <span>LinkedIn</span>
                        </a>
                        <a href="https://dilipw.netlify.app/" target="_blank" rel="noopener noreferrer" className={`flex items-center space-x-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg transition-all hover:scale-105 ${darkMode ? 'bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20' : 'bg-purple-100 hover:bg-purple-200'} text-sm sm:text-base`}>
                            <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
                            <span>Website</span>
                        </a>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-12 max-w-4xl mx-auto px-4">
                        {achievements.map((achievement, index) => (
                            <div
                                key={index}
                                className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl ${darkMode ? 'bg-gray-900/50' : 'bg-white'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-lg hover:shadow-xl transition-all hover:scale-105`}
                            >
                                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br ${achievement.color} flex items-center justify-center text-white mb-2 sm:mb-3 mx-auto`}>
                                    {achievement.icon}
                                </div>
                                <div className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mb-1">
                                    {achievement.value}
                                </div>
                                <div className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                    {achievement.label}
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={() => scrollToSection('about')}
                        className="animate-bounce inline-block"
                        aria-label="Scroll to about section"
                    >
                        <ChevronDown className="w-6 h-6 sm:w-8 sm:h-8" />
                    </button>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-12 sm:py-16 md:py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 text-center">
                        <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                            About Me
                        </span>
                    </h2>

                    <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-start">
                        <div>
                            <div className={`p-6 sm:p-8 rounded-2xl ${darkMode ? 'bg-gray-900/50' : 'bg-white'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-xl`}>
                                <h3 className="text-xl sm:text-2xl font-bold mb-4 text-blue-500">Professional Summary</h3>
                                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base`}>
                                    Backend Engineer and Team Lead with 2+ years of experience building and scaling production-grade web applications.
                                    Specialized in Laravel and Filament with strong expertise in e-commerce systems, multi-role admin panels, REST APIs,
                                    and database architecture.
                                </p>
                                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed text-sm sm:text-base`}>
                                    Led the in-house development of a live product serving buyers, merchants, and administrators. Known for strong
                                    product ownership, system reliability, and a business-focused engineering mindset.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4 sm:space-y-6">
                            <div className={`p-5 sm:p-6 rounded-xl ${darkMode ? 'bg-gray-900/50' : 'bg-white'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-lg hover:shadow-xl transition-all`}>
                                <div className="flex items-start space-x-3 sm:space-x-4">
                                    <div className="p-2.5 sm:p-3 bg-blue-500/10 rounded-lg flex-shrink-0">
                                        <Code className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Full-Stack Development</h4>
                                        <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm sm:text-base`}>
                                            Expert in Laravel, Filament, React.js, and modern web technologies
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className={`p-5 sm:p-6 rounded-xl ${darkMode ? 'bg-gray-900/50' : 'bg-white'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-lg hover:shadow-xl transition-all`}>
                                <div className="flex items-start space-x-3 sm:space-x-4">
                                    <div className="p-2.5 sm:p-3 bg-purple-500/10 rounded-lg flex-shrink-0">
                                        <Database className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Database Architecture</h4>
                                        <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm sm:text-base`}>
                                            Optimized MySQL schemas, queries, and transactional integrity
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className={`p-5 sm:p-6 rounded-xl ${darkMode ? 'bg-gray-900/50' : 'bg-white'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-lg hover:shadow-xl transition-all`}>
                                <div className="flex items-start space-x-3 sm:space-x-4">
                                    <div className="p-2.5 sm:p-3 bg-pink-500/10 rounded-lg flex-shrink-0">
                                        <Server className="w-5 h-5 sm:w-6 sm:h-6 text-pink-500" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">System Ownership</h4>
                                        <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm sm:text-base`}>
                                            Production deployments, logging, monitoring, and team leadership
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Experience Section */}
            <section id="experience" className={`py-12 sm:py-16 md:py-20 px-4 ${darkMode ? 'bg-gray-900/30' : 'bg-gray-100/50'}`}>
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 text-center">
                        <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                            Work Experience
                        </span>
                    </h2>

                    <div className="space-y-6 sm:space-y-8">
                        {/* GIFTSUNBOUND */}
                        <div className={`p-6 sm:p-8 rounded-xl sm:rounded-2xl ${darkMode ? 'bg-gray-900/50' : 'bg-white'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-xl hover:shadow-2xl transition-all`}>
                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 sm:mb-6">
                                <div className="mb-4 sm:mb-0">
                                    <h3 className="text-xl sm:text-2xl font-bold mb-2 text-blue-500">GIFTSUNBOUND OPC PVT LTD</h3>
                                    <p className="text-lg sm:text-xl font-semibold mb-2">Software Developer & Tech Lead</p>
                                    <p className={`flex items-center space-x-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm sm:text-base`}>
                                        <MapPin className="w-4 h-4" />
                                        <span>Pune, Maharashtra</span>
                                    </p>
                                </div>
                                <div className={`px-3 sm:px-4 py-2 rounded-lg ${darkMode ? 'bg-blue-500/10' : 'bg-blue-100'} text-blue-500 font-semibold text-sm sm:text-base whitespace-nowrap`}>
                                    July 2025 – Present
                                </div>
                            </div>

                            <div className="space-y-3 sm:space-y-4">
                                {[
                                    "Built and launched a full e-commerce platform for e-voucher sales connecting buyers, merchants, and admins",
                                    "Designed and implemented Admin and Merchant panels using Filament with 5 role-based dashboards",
                                    "Developed REST APIs for order processing, voucher issuance, merchant onboarding, and buyer transactions",
                                    "Integrated payment gateways, invoice generation, refunds, and order lifecycle management",
                                    "Designed MySQL database schema with optimized queries, indexing, and transactional integrity",
                                    "Owned production system: handled live bug fixes, hot deployments, logging, release management, and background processing using Laravel Queues & Jobs",
                                    "Led frontend and support teams, improved delivery speed and team productivity as Tech Lead"
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start space-x-2 sm:space-x-3">
                                        <div className="mt-1.5 sm:mt-2 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                                        <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} text-sm sm:text-base`}>{item}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-4 sm:mt-6 flex flex-wrap gap-2">
                                {['Laravel', 'Filament', 'MySQL', 'REST API', 'Payment Gateway', 'Queue Jobs', 'Team Lead'].map((tech) => (
                                    <span key={tech} className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm ${darkMode ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-blue-100 text-blue-700'}`}>
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Perfect Skills */}
                        <div className={`p-6 sm:p-8 rounded-xl sm:rounded-2xl ${darkMode ? 'bg-gray-900/50' : 'bg-white'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-xl hover:shadow-2xl transition-all`}>
                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 sm:mb-6">
                                <div className="mb-4 sm:mb-0">
                                    <h3 className="text-xl sm:text-2xl font-bold mb-2 text-purple-500">Perfect Skills Pvt Ltd</h3>
                                    <p className="text-lg sm:text-xl font-semibold mb-2">Software Developer</p>
                                    <p className={`flex items-center space-x-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm sm:text-base`}>
                                        <MapPin className="w-4 h-4" />
                                        <span>Pune, Maharashtra</span>
                                    </p>
                                </div>
                                <div className={`px-3 sm:px-4 py-2 rounded-lg ${darkMode ? 'bg-purple-500/10' : 'bg-purple-100'} text-purple-500 font-semibold text-sm sm:text-base whitespace-nowrap`}>
                                    Oct 2023 – July 2025
                                </div>
                            </div>

                            <div className="space-y-3 sm:space-y-4">
                                {[
                                    "Developed and maintained web applications aligned with business requirements and client goals",
                                    "Worked on Talent Management and HR SaaS platforms, including advanced recruitment and onboarding systems",
                                    "Led AI-powered assessment projects, integrating external APIs for automated candidate evaluation and scoring",
                                    "Delivered end-to-end modules such as onboarding, applicant tracking (ATS), and performance management",
                                    "Involved in full-cycle development, focusing on code quality, performance optimization, and scalable architecture"
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start space-x-2 sm:space-x-3">
                                        <div className="mt-1.5 sm:mt-2 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-purple-500 rounded-full flex-shrink-0"></div>
                                        <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} text-sm sm:text-base`}>{item}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-4 sm:mt-6 flex flex-wrap gap-2">
                                {['Laravel', 'Django', 'Python', 'AI Integration', 'Gemini AI', 'SaaS', 'REST API'].map((tech) => (
                                    <span key={tech} className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm ${darkMode ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' : 'bg-purple-100 text-purple-700'}`}>
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="py-12 sm:py-16 md:py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 text-center">
                        <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                            Featured Projects
                        </span>
                    </h2>
                    <p className={`text-center mb-8 sm:mb-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm sm:text-base px-4`}>
                        Production-grade applications serving real users in e-commerce, HR, and AI domains
                    </p>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
                        {projects.map((project, index) => (
                            <div
                                key={index}
                                className={`rounded-xl sm:rounded-2xl overflow-hidden ${darkMode ? 'bg-gray-900/50' : 'bg-white'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-xl hover:shadow-2xl transition-all hover:scale-[1.02]`}
                            >
                                <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                                    <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                                        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1">{project.title}</h3>
                                        <p className="text-blue-400 font-semibold text-sm sm:text-base">{project.company}</p>
                                    </div>
                                </div>

                                <div className="p-4 sm:p-6">
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 sm:mb-4 gap-2">
                                        <span className={`text-xs sm:text-sm px-2 sm:px-3 py-1 rounded-full ${darkMode ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-100 text-blue-700'} w-fit`}>
                                            {project.role}
                                        </span>
                                        <span className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                            {project.duration}
                                        </span>
                                    </div>

                                    <p className={`mb-3 sm:mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'} text-sm sm:text-base line-clamp-3`}>
                                        {project.description}
                                    </p>

                                    <div className="mb-3 sm:mb-4">
                                        <h4 className="text-xs sm:text-sm font-semibold mb-2 text-blue-500">Key Highlights:</h4>
                                        <ul className="space-y-1.5 sm:space-y-2">
                                            {project.highlights.slice(0, 3).map((highlight, idx) => (
                                                <li key={idx} className={`text-xs sm:text-sm flex items-start space-x-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                                    <span className="line-clamp-2">{highlight}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="mb-3 sm:mb-4 grid grid-cols-3 gap-2 sm:gap-4">
                                        {Object.entries(project.metrics).map(([key, value]) => (
                                            <div key={key} className={`text-center p-2 sm:p-3 rounded-lg ${darkMode ? 'bg-gray-800/50' : 'bg-gray-100'}`}>
                                                <div className="text-base sm:text-lg md:text-2xl font-bold text-blue-500">{value}</div>
                                                <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'} capitalize line-clamp-1`}>
                                                    {key.replace(/([A-Z])/g, ' $1').trim()}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                        {project.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className={`text-xs px-2 py-1 rounded ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-200 text-gray-700'}`}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className={`py-12 sm:py-16 md:py-20 px-4 ${darkMode ? 'bg-gray-900/30' : 'bg-gray-100/50'}`}>
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 text-center">
                        <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                            Technical Skills
                        </span>
                    </h2>

                    <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                        {/* Backend Skills */}
                        <div className={`p-6 sm:p-8 rounded-xl sm:rounded-2xl ${darkMode ? 'bg-gray-900/50' : 'bg-white'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-xl`}>
                            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center space-x-2">
                                <Server className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />
                                <span>Backend Development</span>
                            </h3>
                            <div className="space-y-3 sm:space-y-4">
                                {skills.backend.map((skill) => (
                                    <div key={skill.name}>
                                        <div className="flex justify-between items-center mb-1.5 sm:mb-2">
                                            <span className="flex items-center space-x-2">
                                                <span className="text-xl sm:text-2xl">{skill.icon}</span>
                                                <span className="font-semibold text-sm sm:text-base">{skill.name}</span>
                                            </span>
                                            <span className="text-blue-500 font-semibold text-sm sm:text-base">{skill.level}%</span>
                                        </div>
                                        <div className={`h-2 rounded-full ${darkMode ? 'bg-gray-800' : 'bg-gray-200'} overflow-hidden`}>
                                            <div
                                                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000"
                                                style={{ width: `${skill.level}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Frontend Skills */}
                        <div className={`p-6 sm:p-8 rounded-xl sm:rounded-2xl ${darkMode ? 'bg-gray-900/50' : 'bg-white'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-xl`}>
                            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center space-x-2">
                                <Code className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500" />
                                <span>Frontend Development</span>
                            </h3>
                            <div className="space-y-3 sm:space-y-4">
                                {skills.frontend.map((skill) => (
                                    <div key={skill.name}>
                                        <div className="flex justify-between items-center mb-1.5 sm:mb-2">
                                            <span className="flex items-center space-x-2">
                                                <span className="text-xl sm:text-2xl">{skill.icon}</span>
                                                <span className="font-semibold text-sm sm:text-base">{skill.name}</span>
                                            </span>
                                            <span className="text-purple-500 font-semibold text-sm sm:text-base">{skill.level}%</span>
                                        </div>
                                        <div className={`h-2 rounded-full ${darkMode ? 'bg-gray-800' : 'bg-gray-200'} overflow-hidden`}>
                                            <div
                                                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000"
                                                style={{ width: `${skill.level}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Tools & Technologies */}
                        <div className={`p-6 sm:p-8 rounded-xl sm:rounded-2xl ${darkMode ? 'bg-gray-900/50' : 'bg-white'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-xl`}>
                            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center space-x-2">
                                <Award className="w-5 h-5 sm:w-6 sm:h-6 text-green-500" />
                                <span>Tools & Platforms</span>
                            </h3>
                            <div className="space-y-3 sm:space-y-4">
                                {skills.tools.map((skill) => (
                                    <div key={skill.name}>
                                        <div className="flex justify-between items-center mb-1.5 sm:mb-2">
                                            <span className="flex items-center space-x-2">
                                                <span className="text-xl sm:text-2xl">{skill.icon}</span>
                                                <span className="font-semibold text-sm sm:text-base">{skill.name}</span>
                                            </span>
                                            <span className="text-green-500 font-semibold text-sm sm:text-base">{skill.level}%</span>
                                        </div>
                                        <div className={`h-2 rounded-full ${darkMode ? 'bg-gray-800' : 'bg-gray-200'} overflow-hidden`}>
                                            <div
                                                className="h-full bg-gradient-to-r from-green-500 to-teal-500 rounded-full transition-all duration-1000"
                                                style={{ width: `${skill.level}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Core Concepts */}
                        <div className={`p-6 sm:p-8 rounded-xl sm:rounded-2xl ${darkMode ? 'bg-gray-900/50' : 'bg-white'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-xl`}>
                            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center space-x-2">
                                <Database className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500" />
                                <span>Core Concepts</span>
                            </h3>
                            <div className="space-y-3 sm:space-y-4">
                                {skills.concepts.map((skill) => (
                                    <div key={skill.name}>
                                        <div className="flex justify-between items-center mb-1.5 sm:mb-2">
                                            <span className="font-semibold text-sm sm:text-base">{skill.name}</span>
                                            <span className="text-orange-500 font-semibold text-sm sm:text-base">{skill.level}%</span>
                                        </div>
                                        <div className={`h-2 rounded-full ${darkMode ? 'bg-gray-800' : 'bg-gray-200'} overflow-hidden`}>
                                            <div
                                                className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full transition-all duration-1000"
                                                style={{ width: `${skill.level}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Education Section */}
            <section id="education" className="py-12 sm:py-16 md:py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 text-center">
                        <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                            Education
                        </span>
                    </h2>

                    <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                        {/* Master's Degree */}
                        <div className={`p-6 sm:p-8 rounded-xl sm:rounded-2xl ${darkMode ? 'bg-gray-900/50' : 'bg-white'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-xl hover:shadow-2xl transition-all hover:scale-[1.02]`}>
                            <div className="flex items-start space-x-3 sm:space-x-4 mb-4">
                                <div className="p-3 sm:p-4 bg-blue-500/10 rounded-xl flex-shrink-0">
                                    <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500" />
                                </div>
                                <div>
                                    <h3 className="text-xl sm:text-2xl font-bold mb-2">Master of Computer Science</h3>
                                    <p className="text-lg sm:text-xl font-semibold text-blue-500 mb-2">MSc CS</p>
                                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-2 text-sm sm:text-base`}>
                                        SRTMUN Nanded
                                    </p>
                                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm sm:text-base`}>
                                        2023 – 2025
                                    </p>
                                </div>
                            </div>
                            <div className={`mt-4 sm:mt-6 pt-4 sm:pt-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                                <div className="flex items-center justify-between">
                                    <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm sm:text-base`}>CGPA</span>
                                    <span className="text-xl sm:text-2xl font-bold text-blue-500">7.67</span>
                                </div>
                            </div>
                        </div>

                        {/* Bachelor's Degree */}
                        <div className={`p-6 sm:p-8 rounded-xl sm:rounded-2xl ${darkMode ? 'bg-gray-900/50' : 'bg-white'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-xl hover:shadow-2xl transition-all hover:scale-[1.02]`}>
                            <div className="flex items-start space-x-3 sm:space-x-4 mb-4">
                                <div className="p-3 sm:p-4 bg-purple-500/10 rounded-xl flex-shrink-0">
                                    <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-purple-500" />
                                </div>
                                <div>
                                    <h3 className="text-xl sm:text-2xl font-bold mb-2">Bachelor of Computer Science</h3>
                                    <p className="text-lg sm:text-xl font-semibold text-purple-500 mb-2">BCS</p>
                                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-2 text-sm sm:text-base`}>
                                        SRTMUN Nanded
                                    </p>
                                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm sm:text-base`}>
                                        2020 – 2023
                                    </p>
                                </div>
                            </div>
                            <div className={`mt-4 sm:mt-6 pt-4 sm:pt-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                                <div className="flex items-center justify-between">
                                    <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm sm:text-base`}>CGPA</span>
                                    <span className="text-xl sm:text-2xl font-bold text-purple-500">9.03</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className={`py-12 sm:py-16 md:py-20 px-4 ${darkMode ? 'bg-gray-900/30' : 'bg-gray-100/50'}`}>
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8">
                        <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                            Let's Connect
                        </span>
                    </h2>
                    <p className={`text-lg sm:text-xl mb-8 sm:mb-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'} px-4`}>
                        Open to new opportunities and exciting projects
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
                        <a
                            href="mailto:dilipwaghmarep15@gmail.com"
                            className={`p-5 sm:p-6 rounded-xl ${darkMode ? 'bg-gray-900/50 hover:bg-gray-900' : 'bg-white hover:bg-gray-50'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-lg hover:shadow-xl transition-all hover:scale-105`}
                        >
                            <Mail className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-3 sm:mb-4 text-blue-500" />
                            <h3 className="text-lg sm:text-xl font-semibold mb-2">Email</h3>
                            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm sm:text-base break-all`}>
                                dilipwaghmarep15@gmail.com
                            </p>
                        </a>

                        <a
                            href="tel:+917057175627"
                            className={`p-5 sm:p-6 rounded-xl ${darkMode ? 'bg-gray-900/50 hover:bg-gray-900' : 'bg-white hover:bg-gray-50'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-lg hover:shadow-xl transition-all hover:scale-105`}
                        >
                            <Phone className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-3 sm:mb-4 text-green-500" />
                            <h3 className="text-lg sm:text-xl font-semibold mb-2">Phone</h3>
                            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm sm:text-base`}>
                                +91 7057175627
                            </p>
                        </a>

                        <a
                            href="https://www.linkedin.com/in/dilip-waghmare-88b47423b/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`p-5 sm:p-6 rounded-xl ${darkMode ? 'bg-gray-900/50 hover:bg-gray-900' : 'bg-white hover:bg-gray-50'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-lg hover:shadow-xl transition-all hover:scale-105`}
                        >
                            <Linkedin className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-3 sm:mb-4 text-blue-600" />
                            <h3 className="text-lg sm:text-xl font-semibold mb-2">LinkedIn</h3>
                            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm sm:text-base`}>
                                Connect with me
                            </p>
                        </a>

                        <a
                            href="https://dilipdeveloper.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`p-5 sm:p-6 rounded-xl ${darkMode ? 'bg-gray-900/50 hover:bg-gray-900' : 'bg-white hover:bg-gray-50'} backdrop-blur-sm border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-lg hover:shadow-xl transition-all hover:scale-105`}
                        >
                            <Globe className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-3 sm:mb-4 text-purple-500" />
                            <h3 className="text-lg sm:text-xl font-semibold mb-2">Website</h3>
                            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm sm:text-base`}>
                                Visit my site
                            </p>
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className={`py-6 sm:py-8 px-4 ${darkMode ? 'bg-gray-900' : 'bg-white'} border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
                <div className="max-w-6xl mx-auto text-center">
                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm sm:text-base`}>
                        © 2025 Dilip Waghmare. Built with React & Tailwind CSS
                    </p>
                    <p className={`mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-500'} text-xs sm:text-sm`}>
                        Backend Engineer | Laravel Specialist | Team Lead
                    </p>
                </div>
            </footer>

            <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
          animation-fill-mode: both;
        }

        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

        * {
          font-family: 'Inter', sans-serif;
        }

        html {
          scroll-behavior: smooth;
        }

        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: ${darkMode ? '#1a1a1a' : '#f1f1f1'};
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
          border-radius: 5px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #7c3aed);
        }

        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
        </div>
    );
}