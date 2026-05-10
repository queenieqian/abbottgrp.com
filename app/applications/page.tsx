"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ParticleBackground } from "@/components/ui/particle-background";
import {
  Battery,
  Zap,
  Plane,
  Factory,
  Fuel,
  Snowflake,
  Building2,
  Flame,
  ArrowRight,
} from "lucide-react";
import { useEffect, useState } from "react";

const applications = [
  {
    icon: Battery,
    title: "新能源汽车",
    painPoints: ["动力电池热失控风险", "新国标强制要求", "能量密度与安全平衡"],
    stat: "8+",
    statLabel: "头部客户",
  },
  {
    icon: Zap,
    title: "储能电站",
    painPoints: ["储能电池热蔓延风险", "户外环境适应性", "长时运行节能需求"],
    stat: "1200℃",
    statLabel: "耐高温",
  },
  {
    icon: Plane,
    title: "航空航天",
    painPoints: ["极端高温环境", "轻量化要求高", "结构稳定性严苛"],
    stat: "2800℃",
    statLabel: "热处理",
  },
  {
    icon: Factory,
    title: "工业领域",
    painPoints: ["高温设备热量损耗", "腐蚀环境影响寿命", "异型结构适配"],
    stat: "57.5%",
    statLabel: "导热降低",
  },
  {
    icon: Fuel,
    title: "石油化工",
    painPoints: ["裂解炉高温隔热", "转化炉热效率", "加热炉节能降耗"],
    stat: "30%",
    statLabel: "成本优化",
  },
  {
    icon: Snowflake,
    title: "冷链领域",
    painPoints: ["疫苗箱真空绝热", "低温运输保温", "冷链物流节能"],
    stat: "0.025",
    statLabel: "W/m·K",
  },
  {
    icon: Building2,
    title: "建筑建材",
    painPoints: ["外墙保温隔热", "防火门阻燃", "电梯防火层"],
    stat: "V-0",
    statLabel: "UL94阻燃",
  },
  {
    icon: Flame,
    title: "热力管道",
    painPoints: ["高温窑炉隔热", "蒸汽管道节能", "热力输送损耗"],
    stat: "1500℃",
    statLabel: "火焰阻挡",
  },
];

export default function ApplicationsPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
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
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
                  backgroundSize: "40px 40px",
                }}
              />
            </div>
            {mounted && <ParticleBackground particleCount={80} color="100, 180, 255" />}
            <div 
              className="absolute top-1/2 right-0 w-[700px] h-[700px] translate-x-1/3 -translate-y-1/2 transition-transform duration-700 ease-out pointer-events-none"
              style={{
                transform: mounted 
                  ? `translate(calc(33% + ${mousePosition.x * 0.5}px), calc(-50% + ${mousePosition.y * 0.5}px))` 
                  : "translate(33%, -50%)",
              }}
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/30 via-cyan-500/20 to-transparent" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-navy via-transparent to-transparent" />
              <div className="absolute inset-20 rounded-full bg-accent/10 blur-3xl" />
            </div>
            <div 
              className="absolute top-20 left-20 w-[300px] h-[300px] bg-cyan-500/20 rounded-full blur-[80px] transition-transform duration-700 ease-out"
              style={{
                transform: mounted ? `translate(${mousePosition.x * -1}px, ${mousePosition.y * -1}px)` : "none",
              }}
            />
          </div>

          <div className="relative h-full flex flex-col">
            {/* Header - Consistent with other pages */}
            <div className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <div className="max-w-3xl">
                  <p className="text-sm font-medium text-accent mb-2 tracking-wide uppercase animate-fade-in">
                    Applications
                  </p>
                  <h1 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4 animate-fade-in-delay-1">
                    应用场景
                  </h1>
                  <p className="text-lg text-primary-foreground/70 leading-relaxed animate-fade-in-delay-2">
                    从新能源到航空航天，覆盖八大领域的极端环境热防护解决方案
                  </p>
                </div>
              </div>
            </div>

            {/* Bento Grid Cards */}
            <div className="flex-1 px-4 sm:px-6 lg:px-8 pb-8">
              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
                  {applications.map((app, index) => (
                    <div
                      key={app.title}
                      className="group relative rounded-2xl overflow-hidden transition-all duration-500 cursor-pointer"
                      style={{
                        background: hoveredIndex === index 
                          ? "linear-gradient(135deg, rgba(100,180,255,0.15) 0%, rgba(100,180,255,0.05) 100%)"
                          : "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
                        backdropFilter: "blur(10px)",
                        border: hoveredIndex === index 
                          ? "1px solid rgba(100,180,255,0.4)" 
                          : "1px solid rgba(255,255,255,0.1)",
                        transform: hoveredIndex === index ? "translateY(-4px)" : "none",
                        boxShadow: hoveredIndex === index 
                          ? "0 20px 40px -12px rgba(100,180,255,0.25)" 
                          : "none",
                      }}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    >
                      <div className="p-5 lg:p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center">
                            <app.icon className="w-6 h-6 text-accent" />
                          </div>
                          <h3 className="text-base lg:text-lg font-bold text-primary-foreground">
                            {app.title}
                          </h3>
                        </div>

                        <div className="space-y-2 mb-5">
                          {app.painPoints.map((point) => (
                            <div
                              key={point}
                              className="flex items-start gap-2 text-sm lg:text-base text-primary-foreground/70"
                            >
                              <span className="w-1.5 h-1.5 bg-accent/60 rounded-full mt-2 shrink-0" />
                              {point}
                            </div>
                          ))}
                        </div>

                        <div 
                          className={`p-4 rounded-xl transition-all duration-500 ${
                            hoveredIndex === index 
                              ? "bg-accent/20" 
                              : "bg-white/5"
                          }`}
                        >
                          <p className="text-2xl lg:text-3xl font-bold text-primary-foreground">
                            {app.stat}
                          </p>
                          <p className="text-sm text-primary-foreground/60">
                            {app.statLabel}
                          </p>
                        </div>

                        <div className={`absolute bottom-5 right-5 w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center transition-all duration-300 ${
                          hoveredIndex === index ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                        }`}>
                          <ArrowRight className="w-5 h-5 text-accent" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Stats Bar */}
            <div className="border-t border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
                <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
                  <div className="text-center">
                    <p className="text-3xl lg:text-4xl font-bold text-primary-foreground">8</p>
                    <p className="text-sm text-primary-foreground/60">核心场景</p>
                  </div>
                  <div className="w-px h-10 bg-white/20 hidden sm:block" />
                  <div className="text-center">
                    <p className="text-3xl lg:text-4xl font-bold text-primary-foreground">1200℃</p>
                    <p className="text-sm text-primary-foreground/60">耐高温</p>
                  </div>
                  <div className="w-px h-10 bg-white/20 hidden sm:block" />
                  <div className="text-center">
                    <p className="text-3xl lg:text-4xl font-bold text-accent">30%</p>
                    <p className="text-sm text-primary-foreground/60">成本优化</p>
                  </div>
                  <div className="w-px h-10 bg-white/20 hidden sm:block" />
                  <div className="text-center">
                    <p className="text-3xl lg:text-4xl font-bold text-primary-foreground">57.5%</p>
                    <p className="text-sm text-primary-foreground/60">导热系数降低</p>
                  </div>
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
