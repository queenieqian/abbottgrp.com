"use client";

import Link from "next/link";
import { ArrowRight, Shield, Thermometer, Layers, Zap, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParticleBackground } from "@/components/ui/particle-background";
import { useEffect, useState } from "react";

const features = [
  { icon: Shield, label: "航天级技术转化" },
  { icon: Layers, label: "气凝胶升级替代" },
  { icon: Thermometer, label: "1200℃耐高温" },
  { icon: Zap, label: "超薄轻量化" },
  { icon: TrendingDown, label: "成本优化10%-30%" },
];

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-navy">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>
        
        {/* Particle Background */}
        {mounted && <ParticleBackground particleCount={60} color="100, 180, 255" />}
        
        {/* Animated Gradient Orbs with Parallax */}
        <div 
          className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px] transition-transform duration-300 ease-out"
          style={{
            transform: mounted ? `translate(${mousePosition.x * 2}px, ${mousePosition.y * 2}px)` : "none",
          }}
        />
        <div 
          className="absolute -bottom-1/4 -left-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] transition-transform duration-300 ease-out"
          style={{
            transform: mounted ? `translate(${mousePosition.x * -1.5}px, ${mousePosition.y * -1.5}px)` : "none",
          }}
        />
        <div 
          className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[80px] transition-transform duration-300 ease-out"
          style={{
            transform: mounted ? `translate(${-50 + mousePosition.x}%, ${-50 + mousePosition.y}%)` : "translate(-50%, -50%)",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div 
          className="max-w-4xl transition-transform duration-300 ease-out"
          style={{
            transform: mounted ? `translate(${mousePosition.x * 0.3}px, ${mousePosition.y * 0.3}px)` : "none",
          }}
        >
          {/* Company Name */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4 animate-fade-in">
            阿博特新材料
          </h1>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full text-primary-foreground/90 text-sm mb-8 border border-primary-foreground/10 animate-fade-in-delay-1">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            航天级热防护材料领导者
          </div>

          {/* Main Headline */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 text-balance animate-fade-in-delay-2">
            1mm超薄隔热片
            <br />
            <span className="text-accent bg-gradient-to-r from-accent via-cyan-400 to-accent bg-clip-text text-transparent animate-gradient">
              锁住1200℃火焰
            </span>
          </h2>

          {/* Slogan */}
          <p className="text-xl sm:text-2xl text-primary-foreground/80 font-light mb-4 animate-fade-in-delay-3">
            科技铸盾 赋能极端环境热防护解决方案
          </p>

          {/* Description */}
          <p className="text-base sm:text-lg text-primary-foreground/60 max-w-2xl mb-8 leading-relaxed animate-fade-in-delay-3">
            航天级技术积淀，以纳米硅复合材料实现气凝胶全面升级替代，
            为新能源汽车、储能电站、航空航天等领域提供极端环境热防护解决方案。
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-12 animate-fade-in-delay-4">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 h-12 text-base group transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/25"
              asChild
            >
              <Link href="/contact">
                立即获取定制方案
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 h-12 text-base bg-transparent transition-all duration-300 hover:scale-105"
              asChild
            >
              <Link href="/products">了解产品</Link>
            </Button>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap gap-3 animate-fade-in-delay-5">
            {features.map((feature, index) => (
              <div
                key={feature.label}
                className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/5 backdrop-blur-sm rounded-lg border border-primary-foreground/10 transition-all duration-300 hover:bg-primary-foreground/10 hover:scale-105 cursor-default"
                style={{
                  animationDelay: `${0.5 + index * 0.1}s`,
                }}
              >
                <feature.icon className="w-4 h-4 text-accent" />
                <span className="text-sm text-primary-foreground/80">
                  {feature.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full mt-2 animate-scroll" />
        </div>
      </div>
    </section>
  );
}
