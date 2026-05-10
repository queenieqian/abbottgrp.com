"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ParticleBackground } from "@/components/ui/particle-background";
import { Target, Eye, Heart } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const timeline = [
  { year: "2024.03", title: "公司成立", description: "落户苏州相城区" },
  { year: "2024", title: "联合实验室", description: "与国家级研究院成立联合实验室" },
  { year: "2025", title: "产线投产", description: "全国首条纳米隔热片全自动化生产线" },
  { year: "2026", title: "规模供应", description: "批量供应头部车企及储能企业" },
];

const values = [
  { icon: Target, title: "使命", description: "以航天技术赋能民用热防护，打破材料难题" },
  { icon: Eye, title: "愿景", description: "成为极端环境热防护材料全球领导者" },
  { icon: Heart, title: "价值观", description: "科技铸盾、创新为魂、品质为本、客户至上" },
];

export default function AboutPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [activeTimelineIndex, setActiveTimelineIndex] = useState(0);
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden">
          {/* Background - Same as Homepage */}
          <div className="absolute inset-0 bg-navy">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`, backgroundSize: "40px 40px" }} />
            </div>
            {mounted && <ParticleBackground particleCount={80} color="100, 180, 255" />}
            <div className="absolute top-1/4 -right-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] transition-transform duration-500" style={{ transform: mounted ? `translate(${mousePosition.x * 1.5}px, ${mousePosition.y * 1.5}px)` : "none" }} />
            <div className="absolute -bottom-1/4 -left-1/4 w-[400px] h-[400px] bg-cyan-500/15 rounded-full blur-[100px] transition-transform duration-500" style={{ transform: mounted ? `translate(${mousePosition.x * -1}px, ${mousePosition.y * -1}px)` : "none" }} />
          </div>

          <div className="relative">
            {/* Header Section */}
            <div className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <div className="max-w-3xl">
                  <p className="text-sm font-medium text-accent mb-2 tracking-wide uppercase animate-fade-in">About Us</p>
                  <h1 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4 animate-fade-in-delay-1">关于我们</h1>
                  <p className="text-lg text-primary-foreground/70 leading-relaxed animate-fade-in-delay-2">专注航天级热防护材料商业化落地，为极端环境热防护提供全方位解决方案</p>
                </div>
              </div>
            </div>

            {/* Company Introduction - No Box */}
            <div className="px-4 sm:px-6 lg:px-8 pb-12">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-accent mb-2 tracking-wide uppercase">Company Profile</p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-primary-foreground mb-6">企业简介</h2>
                    <div className="space-y-4 text-primary-foreground/80 text-base lg:text-lg leading-relaxed">
                      <p>江苏阿博特新材料研发有限公司成立于2024年3月，专注航天级热防护材料商业化落地。</p>
                      <p>公司聚焦纳米硅复合隔热材料领域，打造超高温极端环境热防护解决方案，产品覆盖新能源汽车、储能、航空航天、工业炉体等八大场景，致力于成为新一代防火隔热材料的领军企业。</p>
                      <p>公司与国家级研究院共建联合实验室，拥有专业研发生产团队，2025年完成全国首条全自动化生产线搭建，已获头部车企、储能企业订单。</p>
                    </div>
                  </div>
                  <div className="lg:w-80 shrink-0">
                    <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                      <Image src="/images/factory.jpg" alt="阿博特生产基地" width={400} height={280} className="w-full h-auto" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline Section */}
            <div className="px-4 sm:px-6 lg:px-8 pb-12">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-8">
                  <p className="text-sm font-medium text-accent mb-2 tracking-wide uppercase">Milestones</p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-primary-foreground">发展历程</h2>
                </div>
                
                {/* Horizontal Timeline */}
                <div className="relative max-w-4xl mx-auto">
                  <div className="absolute top-4 left-0 right-0 h-0.5 bg-white/10" />
                  <div className="absolute top-4 left-0 h-0.5 bg-gradient-to-r from-accent to-cyan-400 transition-all duration-500" style={{ width: `${((activeTimelineIndex + 1) / timeline.length) * 100}%` }} />
                  
                  <div className="flex justify-between relative">
                    {timeline.map((item, index) => (
                      <button
                        key={item.year}
                        type="button"
                        onClick={() => setActiveTimelineIndex(index)}
                        className="flex flex-col items-center group"
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${index <= activeTimelineIndex ? "bg-accent shadow-lg shadow-accent/30" : "bg-white/10"} ${index === activeTimelineIndex ? "scale-125 ring-4 ring-accent/20" : "group-hover:scale-110"}`}>
                          <div className={`w-2 h-2 rounded-full ${index <= activeTimelineIndex ? "bg-white" : "bg-white/30"}`} />
                        </div>
                        <span className={`mt-3 text-sm font-medium transition-colors ${index === activeTimelineIndex ? "text-accent" : "text-primary-foreground/50"}`}>{item.year}</span>
                      </button>
                    ))}
                  </div>
                  
                  {/* Active Detail */}
                  <div className="mt-6 p-6 rounded-xl text-center transition-all duration-300" style={{ background: "linear-gradient(135deg, rgba(100,180,255,0.1) 0%, rgba(100,180,255,0.02) 100%)", border: "1px solid rgba(100,180,255,0.2)" }}>
                    <h3 className="text-xl font-bold text-primary-foreground mb-2">{timeline[activeTimelineIndex].title}</h3>
                    <p className="text-base text-primary-foreground/70">{timeline[activeTimelineIndex].description}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Culture Section */}
            <div className="px-4 sm:px-6 lg:px-8 pb-16">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-8">
                  <p className="text-sm font-medium text-accent mb-2 tracking-wide uppercase">Culture</p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-primary-foreground">企业文化</h2>
                </div>
                
                <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                  {values.map((value, index) => (
                    <div
                      key={value.title}
                      className="p-6 rounded-2xl transition-all duration-500 cursor-default"
                      style={{
                        background: hoveredValue === index 
                          ? "linear-gradient(135deg, rgba(100,180,255,0.15) 0%, rgba(100,180,255,0.05) 100%)"
                          : "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
                        backdropFilter: "blur(10px)",
                        border: hoveredValue === index ? "1px solid rgba(100,180,255,0.4)" : "1px solid rgba(255,255,255,0.1)",
                        transform: hoveredValue === index ? "translateY(-4px)" : "none",
                      }}
                      onMouseEnter={() => setHoveredValue(index)}
                      onMouseLeave={() => setHoveredValue(null)}
                    >
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center mb-4">
                        <value.icon className="w-7 h-7 text-accent" />
                      </div>
                      <h3 className="text-lg font-semibold text-primary-foreground mb-2">{value.title}</h3>
                      <p className="text-base text-primary-foreground/70">{value.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
