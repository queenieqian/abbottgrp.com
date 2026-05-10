"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ParticleBackground } from "@/components/ui/particle-background";
import Image from "next/image";
import { FlaskConical, Microscope, FileCheck, Lightbulb, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

const coreTechnologies = [
  { title: "纳米热防护材料配方设计", description: "无机粉体增强+反辐成分阻热+优选纤维抗变+高温助剂提质", icon: FlaskConical, patent: "纳米隔热材料配方专利" },
  { title: "高比例纳米多孔结构制备技术", description: "构建高度多孔纳米结构，800℃导热系数低至0.035W/m·K", icon: Microscope, patent: "高孔隙率结构制备专利" },
  { title: "特种封装涂层技术", description: "超疏水透气涂层，提升板材强度，减少粉尘脱落", icon: Lightbulb, patent: "特种封装涂层专利" },
  { title: "纳米隔热板尺寸高精度控制工艺", description: "粉体造粒改性，厚度薄至1mm，公差±0.15mm内", icon: FileCheck, patent: "尺寸高精度控制工艺专利" },
];

const labCapabilities = ["具备1800mm×3000mm级高温结构复合材料构件生产能力", "热处理温度达2800℃", "1300℃±200℃火焰烧蚀测试", "导热系数测试", "压缩性能测试", "高低温冲击测试"];
const futureTech = ["1500-2500℃超高温隔热材料技术", "强韧化隔热材料技术", "防火、防爆、防腐、超导热技术"];

export default function ResearchPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [hoveredTech, setHoveredTech] = useState<number | null>(null);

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
          {/* Background */}
          <div className="absolute inset-0 bg-navy">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`, backgroundSize: "40px 40px" }} />
            </div>
            {mounted && <ParticleBackground particleCount={80} color="100, 180, 255" />}
            <div className="absolute top-1/4 -right-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] transition-transform duration-500" style={{ transform: mounted ? `translate(${mousePosition.x * 1.5}px, ${mousePosition.y * 1.5}px)` : "none" }} />
            <div className="absolute -bottom-1/4 -left-1/4 w-[400px] h-[400px] bg-cyan-500/15 rounded-full blur-[100px] transition-transform duration-500" style={{ transform: mounted ? `translate(${mousePosition.x * -1}px, ${mousePosition.y * -1}px)` : "none" }} />
          </div>

          <div className="relative">
            {/* Header */}
            <div className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <div className="max-w-3xl">
                  <p className="text-sm font-medium text-accent mb-2 tracking-wide uppercase animate-fade-in">R&D Capabilities</p>
                  <h1 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4 animate-fade-in-delay-1">研发实力</h1>
                  <p className="text-lg text-primary-foreground/70 leading-relaxed animate-fade-in-delay-2">与央企研究院共建联合实验室，掌握4大核心技术，多项专利布局</p>
                </div>
              </div>
            </div>

            {/* Core Technologies */}
            <div className="px-4 sm:px-6 lg:px-8 pb-10">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-primary-foreground">核心技术与专利</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {coreTechnologies.map((tech, index) => (
                    <div
                      key={tech.title}
                      className="p-6 rounded-2xl transition-all duration-500"
                      style={{
                        background: hoveredTech === index 
                          ? "linear-gradient(135deg, rgba(100,180,255,0.15) 0%, rgba(100,180,255,0.05) 100%)"
                          : "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
                        border: hoveredTech === index ? "1px solid rgba(100,180,255,0.4)" : "1px solid rgba(255,255,255,0.1)",
                        transform: hoveredTech === index ? "translateY(-4px)" : "none",
                      }}
                      onMouseEnter={() => setHoveredTech(index)}
                      onMouseLeave={() => setHoveredTech(null)}
                    >
                      <div className="flex items-start gap-4">
                        <div className="relative">
                          <span className="absolute -top-2 -left-2 text-4xl font-bold text-white/10">{String(index + 1).padStart(2, "0")}</span>
                          <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center">
                            <tech.icon className="w-6 h-6 text-accent" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base lg:text-lg font-semibold text-primary-foreground mb-2">{tech.title}</h3>
                          <p className="text-sm lg:text-base text-primary-foreground/70 mb-3">{tech.description}</p>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent/10 text-accent text-sm rounded-md">
                            <FileCheck className="w-4 h-4" />{tech.patent}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Reserve */}
                <div className="mt-6 p-6 rounded-xl" style={{ background: "linear-gradient(135deg, rgba(100,180,255,0.08) 0%, rgba(100,180,255,0.02) 100%)", border: "1px solid rgba(100,180,255,0.15)" }}>
                  <h4 className="font-semibold text-primary-foreground mb-4 text-base lg:text-lg">技术储备</h4>
                  <div className="flex flex-wrap gap-3">
                    {futureTech.map((tech) => (
                      <span key={tech} className="px-4 py-2 bg-white/5 border border-white/10 text-sm lg:text-base text-primary-foreground/80 rounded-lg">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Lab Section */}
            <div className="px-4 sm:px-6 lg:px-8 pb-16">
              <div className="max-w-7xl mx-auto">
                <div className="p-6 lg:p-8 rounded-2xl" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)", border: "1px solid rgba(255,255,255,0.1)" }}>
                  <div className="flex flex-col lg:flex-row gap-8">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-accent mb-2 tracking-wide uppercase">Joint Laboratory</p>
                      <h2 className="text-2xl font-bold text-primary-foreground mb-4">研发实验室</h2>
                      <p className="text-base lg:text-lg text-primary-foreground/80 mb-5">与央企研究院共建<span className="text-accent font-medium">先进隔热材料联合实验室</span>，具备完整的研发测试能力。</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {labCapabilities.map((cap) => (
                          <div key={cap} className="flex items-start gap-2 text-sm lg:text-base text-primary-foreground/80">
                            <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-1" />{cap}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="lg:w-80 shrink-0">
                      <div className="rounded-xl overflow-hidden border border-white/10 mb-4">
                        <Image src="/images/comparison-test.png" alt="对比测试" width={320} height={200} className="w-full h-auto" />
                      </div>
                      <div className="flex gap-3">
                        <div className="flex-1 p-4 bg-accent/20 rounded-lg text-center">
                          <p className="text-2xl font-bold text-primary-foreground">2800℃</p>
                          <p className="text-sm text-primary-foreground/60">热处理温度</p>
                        </div>
                        <div className="flex-1 p-4 bg-white/10 rounded-lg text-center">
                          <p className="text-2xl font-bold text-accent">4</p>
                          <p className="text-sm text-primary-foreground/60">核心技术</p>
                        </div>
                      </div>
                    </div>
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
