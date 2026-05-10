"use client";

import React from "react"

import Image from "next/image";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ParticleBackground } from "@/components/ui/particle-background";
import { MapPin, Phone, Mail, Clock, QrCode, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState, useRef } from "react";

const contactCards = [
  { icon: QrCode, label: "关注公众号", value: "扫码关注获取最新资讯", isQrCode: true },
  { icon: MapPin, label: "公司地址", value: "江苏省苏州市相城区" },
  { icon: Phone, label: "联系电话", value: "15953261895" },
  { icon: Mail, label: "电子邮箱", value: "william97zhang@126.com" },
  { icon: Clock, label: "工作时间", value: "周一至周五 9:00-18:00" },
];

export default function ContactPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const currentTranslateRef = useRef(0);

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

  const handlePrev = () => setActiveIndex((prev) => (prev > 0 ? prev - 1 : contactCards.length - 1));
  const handleNext = () => setActiveIndex((prev) => (prev < contactCards.length - 1 ? prev + 1 : 0));

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    currentTranslateRef.current = 0;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    currentTranslateRef.current = e.clientX - startXRef.current;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    
    const threshold = 60;
    if (currentTranslateRef.current > threshold) {
      handlePrev();
    } else if (currentTranslateRef.current < -threshold) {
      handleNext();
    }
    currentTranslateRef.current = 0;
  };

  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden flex flex-col">
          {/* Background - Same as Homepage */}
          <div className="absolute inset-0 bg-navy">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`, backgroundSize: "40px 40px" }} />
            </div>
            {mounted && <ParticleBackground particleCount={80} color="100, 180, 255" />}
            <div className="absolute top-1/4 -right-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] transition-transform duration-500" style={{ transform: mounted ? `translate(${mousePosition.x * 1.5}px, ${mousePosition.y * 1.5}px)` : "none" }} />
            <div className="absolute -bottom-1/4 -left-1/4 w-[400px] h-[400px] bg-cyan-500/15 rounded-full blur-[100px] transition-transform duration-500" style={{ transform: mounted ? `translate(${mousePosition.x * -1}px, ${mousePosition.y * -1}px)` : "none" }} />
          </div>

          <div className="relative flex flex-col flex-1">
            {/* Header - Consistent height */}
            <div className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <div className="max-w-3xl">
                  <p className="text-sm font-medium text-accent mb-2 tracking-wide uppercase animate-fade-in">Contact Us</p>
                  <h1 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-2 animate-fade-in-delay-1">联系我们</h1>
                  <p className="text-base text-primary-foreground/60 animate-fade-in-delay-2">欢迎咨询：样品测试、产品定制、批量采购、技术合作</p>
                </div>
              </div>
            </div>

            {/* Card Carousel */}
            <div className="flex-1 flex items-center justify-center px-4 pb-8">
              <div 
                ref={containerRef}
                className="relative w-full max-w-5xl h-[400px] select-none touch-none"
                style={{ perspective: "1200px" }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
              >
                {contactCards.map((card, index) => {
                  const offset = index - activeIndex;
                  const absOffset = Math.abs(offset);
                  const isActive = index === activeIndex;
                  
                  const translateX = offset * 180;
                  const translateZ = isActive ? 60 : -absOffset * 100 - 60;
                  const rotateY = offset * 15;
                  const opacity = absOffset > 2 ? 0 : 1 - absOffset * 0.25;
                  const scale = isActive ? 1 : 0.85 - absOffset * 0.05;

                  return (
                    <div
                      key={card.label}
                      className="absolute left-1/2 top-1/2 w-60 sm:w-72 transition-all duration-500 ease-out"
                      style={{
                        transform: `translateX(calc(-50% + ${translateX}px)) translateY(-50%) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                        opacity,
                        zIndex: 10 - absOffset,
                        pointerEvents: isActive ? "auto" : "none",
                      }}
                      onClick={() => setActiveIndex(index)}
                    >
                      <div 
                        className={`h-80 sm:h-96 rounded-2xl overflow-hidden transition-all duration-300 ${isActive ? "shadow-2xl shadow-accent/30" : ""}`}
                        style={{
                          background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.03) 100%)",
                          backdropFilter: "blur(16px)",
                          border: isActive ? "1px solid rgba(100,180,255,0.4)" : "1px solid rgba(255,255,255,0.12)",
                        }}
                      >
                        <div className={`h-1.5 bg-gradient-to-r from-accent to-cyan-400 ${isActive ? "opacity-100" : "opacity-30"}`} />
                        
                        <div className="p-6 h-full flex flex-col items-center justify-center text-center">
                          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 ${isActive ? "bg-gradient-to-br from-accent to-cyan-500 shadow-lg shadow-accent/30" : "bg-white/10"}`}>
                            <card.icon className={`w-8 h-8 ${isActive ? "text-white" : "text-primary-foreground/60"}`} />
                          </div>
                          
                          <p className="text-sm text-primary-foreground/50 mb-3 font-medium tracking-wide uppercase">{card.label}</p>
                          
                          {"isQrCode" in card && card.isQrCode ? (
                            <div className="space-y-4">
                              <div className="w-32 h-32 mx-auto rounded-xl overflow-hidden bg-white p-1">
                                <Image
                                  src="/images/wechat-qrcode.jpg"
                                  alt="阿博特新材料公众号二维码"
                                  width={128}
                                  height={128}
                                  className="w-full h-full object-cover rounded-lg"
                                />
                              </div>
                              <p className="text-base text-primary-foreground/70">{card.value}</p>
                            </div>
                          ) : (
                            <p className="text-lg sm:text-xl font-semibold text-primary-foreground leading-relaxed px-2">{card.value}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Navigation Arrows */}
                <button onClick={handlePrev} className="absolute left-2 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 flex items-center justify-center text-primary-foreground hover:bg-white/20 hover:scale-110 transition-all" type="button">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={handleNext} className="absolute right-2 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 flex items-center justify-center text-primary-foreground hover:bg-white/20 hover:scale-110 transition-all" type="button">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Dot Indicators and Swipe Hint */}
            <div className="relative pb-8 flex flex-col items-center gap-3">
              <div className="flex gap-2">
                {contactCards.map((_, index) => (
                  <button key={index} onClick={() => setActiveIndex(index)} className={`h-2 rounded-full transition-all duration-300 ${index === activeIndex ? "w-8 bg-accent" : "w-2 bg-white/25 hover:bg-white/40"}`} type="button" />
                ))}
              </div>
              <p className="text-xs text-primary-foreground/40">左右滑动或拖拽浏览联系方式</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
