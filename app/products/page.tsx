"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ParticleBackground } from "@/components/ui/particle-background";
import { Layers, Thermometer, Shield } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const products = [
  {
    icon: Layers,
    name: "阿博特超薄纳米隔热板",
    subtitle: "新能源电池电芯专用隔热垫",
    description: "1mm超薄设计，1200℃长时间耐受，800℃下导热系数比传统气凝胶低57.5%",
    specs: [
      { label: "密度", value: "0.4±0.03g/cm³" },
      { label: "厚度", value: "1-40mm" },
      { label: "导热系数", value: "≤0.025W/m·K" },
      { label: "耐温", value: "1200℃" },
    ],
    image: "/images/product-mcdx.png",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Thermometer,
    name: "阿博特电池相变片",
    subtitle: "电池热失控主动防控解决方案",
    description: "100-180℃气化分解，快速吸收大量热量，焓值≥1000J/g",
    specs: [
      { label: "厚度", value: "0.9-2.5mm" },
      { label: "密度", value: "1.05-1.15g/cm³" },
      { label: "焓值", value: "≥1000J/g" },
      { label: "阻燃", value: "UL94 V-0" },
    ],
    image: "/images/product-pcm.png",
    color: "from-cyan-500 to-teal-500",
  },
  {
    icon: Shield,
    name: "阿博特纳米硅防火结构件",
    subtitle: "电池包/储能柜防火结构件",
    description: "有效阻挡1500℃级别火焰蔓延及隔热，可定制不同厚度、密度、强度及隔热性能的异型构件",
    specs: [
      { label: "密度", value: "≤2.0g/cm³" },
      { label: "厚度", value: ">0.2mm" },
      { label: "导热", value: "<0.15W/(m·K)" },
      { label: "耐温", value: "1500℃" },
    ],
    image: "/images/product-mcfc.png",
    color: "from-teal-500 to-emerald-500",
  },
];

export default function ProductsPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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
                  <p className="text-sm font-medium text-accent mb-2 tracking-wide uppercase animate-fade-in">Products</p>
                  <h1 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4 animate-fade-in-delay-1">产品中心</h1>
                  <p className="text-lg text-primary-foreground/70 leading-relaxed animate-fade-in-delay-2">三大核心产品系列，轻质｜高强｜防火｜绝缘｜低成本｜环保ESG</p>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="px-4 sm:px-6 lg:px-8 pb-16">
              <div className="max-w-7xl mx-auto space-y-5">
                {products.map((product, index) => (
                  <div
                    key={product.name}
                    className="rounded-2xl overflow-hidden transition-all duration-500"
                    style={{
                      background: hoveredIndex === index 
                        ? "linear-gradient(135deg, rgba(100,180,255,0.12) 0%, rgba(100,180,255,0.04) 100%)"
                        : "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
                      backdropFilter: "blur(10px)",
                      border: hoveredIndex === index ? "1px solid rgba(100,180,255,0.4)" : "1px solid rgba(255,255,255,0.1)",
                      transform: hoveredIndex === index ? "scale(1.01)" : "none",
                    }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <div className="flex flex-col lg:flex-row">
                      {/* Content */}
                      <div className="flex-1 p-6 lg:p-8">
                        <div className="flex items-start gap-4 mb-5">
                          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center shadow-lg`}>
                            <product.icon className="w-7 h-7 text-white" />
                          </div>
                          <div>
                            <h2 className="text-2xl font-bold text-primary-foreground">{product.name}</h2>
                            <p className="text-base text-accent">{product.subtitle}</p>
                          </div>
                        </div>
                        
                        <p className="text-primary-foreground/80 text-base lg:text-lg mb-6 leading-relaxed">{product.description}</p>
                        
                        {/* Specs Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {product.specs.map((spec) => (
                            <div key={spec.label} className="p-4 rounded-xl bg-white/5 text-center">
                              <p className="text-sm text-primary-foreground/50 mb-1">{spec.label}</p>
                              <p className="text-base font-semibold text-primary-foreground">{spec.value}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Image */}
                      <div className="lg:w-80 xl:w-96 shrink-0 p-4 lg:p-6">
                        <div className="relative h-48 lg:h-full min-h-[180px] rounded-xl overflow-hidden bg-white/5">
                          <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 384px" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
