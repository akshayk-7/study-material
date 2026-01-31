import { Link } from 'react-router-dom';
import AnimatedHeadline from '../components/AnimatedHeadline';
import { BookOpen, Zap, Shield, ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <main className="home-page min-h-screen bg-white">
            {/* Hero Section */}
            <section className="hero-section relative pt-32 pb-24 px-6 overflow-hidden min-h-[85vh] flex flex-col justify-center">
                {/* Radial Bloom Effect */}
                <div className="hero-bloom"></div>

                <div className="max-w-[1240px] mx-auto w-full relative z-10 flex flex-col items-center text-center">
                    <AnimatedHeadline />

                    <p className="text-[18px] md:text-[20px] text-slate-400 mt-8 max-w-[650px] leading-relaxed">
                        The unified intelligence platform that transforms raw data into high-leverage decisions.
                        Built for researchers, engineers, and growth teams.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 mt-10">
                        <Link
                            to="/flashcards"
                            className="px-8 py-4 bg-[#3B82F6] text-white font-semibold rounded-full shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
                        >
                            Get started for free
                            <ArrowRight size={18} />
                        </Link>
                        <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-full hover:bg-white/10 transition-all backdrop-blur-sm">
                            View live demo
                        </button>
                    </div>
                </div>

                {/* Subtle Abstract Shapes */}
                <div className="absolute top-1/2 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2"></div>
                <div className="absolute top-1/4 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
            </section>

            {/* Feature Cards Section */}
            <section className="py-24 px-6 max-w-[1240px] mx-auto">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Card 1 */}
                    <div className="flex-1 bg-[#F9FAFB] p-8 rounded-[20px] border border-slate-200/60 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3B82F6]/20 to-indigo-500/20 flex items-center justify-center mb-6">
                            <BookOpen size={24} className="text-[#3B82F6]" />
                        </div>
                        <h3 className="text-xl font-semibold text-slate-900 mb-3">Interactive Learning</h3>
                        <p className="text-slate-500 text-[15px] leading-relaxed mb-6">
                            Master complex topics through high-fidelity interactive flashcards designed for deep retention.
                        </p>
                        <Link to="/flashcards" className="inline-flex items-center gap-1.5 text-[#3B82F6] font-medium text-[14px] group hover:gap-2 transition-all">
                            Browse flashcards
                            <ArrowRight size={14} />
                        </Link>
                    </div>

                    {/* Card 2 */}
                    <div className="flex-1 bg-[#F9FAFB] p-8 rounded-[20px] border border-slate-200/60 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mb-6">
                            <Zap size={24} className="text-indigo-600" />
                        </div>
                        <h3 className="text-xl font-semibold text-slate-900 mb-3">Real-time Insights</h3>
                        <p className="text-slate-500 text-[15px] leading-relaxed mb-6">
                            Identify trends and knowledge gaps instantly with our proprietary AI-driven analysis engine.
                        </p>
                        <button className="inline-flex items-center gap-1.5 text-indigo-600 font-medium text-[14px] group hover:gap-2 transition-all">
                            Explore insights
                            <ArrowRight size={14} />
                        </button>
                    </div>

                    {/* Card 3 */}
                    <div className="flex-1 bg-[#F9FAFB] p-8 rounded-[20px] border border-slate-200/60 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-6">
                            <Shield size={24} className="text-blue-500" />
                        </div>
                        <h3 className="text-xl font-semibold text-slate-900 mb-3">Secure Knowledge</h3>
                        <p className="text-slate-500 text-[15px] leading-relaxed mb-6">
                            Your learning paths and data are protected with enterprise-grade encryption and privacy controls.
                        </p>
                        <button className="inline-flex items-center gap-1.5 text-blue-500 font-medium text-[14px] group hover:gap-2 transition-all">
                            Security overview
                            <ArrowRight size={14} />
                        </button>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
