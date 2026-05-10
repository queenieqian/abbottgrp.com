"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ParticleBackground } from "@/components/ui/particle-background";
import { Calendar, Building2, TrendingUp, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const companyNews = [
  { id: 1, title: "产学研精准对接！复旦科技园（宝山）牵线吴淞材料实验室，赴阿博特新材料实地走访，共启新材料产业合作新篇", date: "2026年Q2", tag: "政企", excerpt: "近日，复旦大学科技园（宝山）充分发挥桥梁纽带与资源整合优势，携手上海吴淞材料实验室，共同赴江苏阿博特新材料研发有限公司开展实地走访与课题对接，三方围绕联合实验、产业合作、技术升级、市场验证等核心方向深入洽谈，推动产学研协同创新提速增效。下一步，三方将以技术迭代、课题攻关为纽带，持续深化全方位合作，加速科技成果转化，助力新材料产业高质量发展，书写产学研协同创新新篇章！" },
  { id: 2, title: "江苏阿博特完成全国首条纳米隔热片自动化产线搭建，年产能达500万片", date: "2025年Q4", tag: "重磅", excerpt: "2025年Q4，江苏阿博特新材料研发有限公司完成全国首条纳米隔热片全自动化生产线建设，生产线位于苏州相城区，场地面积4378.28平方米。" },
  { id: 3, title: "阿博特航天级热防护材料项目荣获长三角科创大赛天使组二等奖", date: "2025年10月", tag: "荣誉", excerpt: "2025年10月，江苏阿博特凭借航天级新一代热防护+新能源装备材料系统项目，荣获天使组二等奖。" },
  { id: 4, title: "阿博特与国家级研究院共建联合实验室", date: "2024年", tag: "合作", excerpt: "2024年，江苏阿博特与央企研究院正式签署联合实验室合作协议，共建先进隔热材料联合实验室。" },
];

const industryNews = [
  { id: 4, title: "2026年新国标实施，新能源电池热防护材料迎来爆发期", date: "2026年", tag: "行业趋势", excerpt: "工信部发布的GB 38031-2025新规将于2026年7月1日正式实施，对动力电池热失控防护提出更高要求。" },
  { id: 5, title: "为什么纳米硅复合材料能替代气凝胶成为热防护首选？", date: "2025年", tag: "技术解读", excerpt: "传统纤维增强气凝胶存在脆性大、易掉粉、高温性能衰减等痛点，难以满足新国标严苛要求。" },
];

export default function NewsPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [hoveredNews, setHoveredNews] = useState<number | null>(null);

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
                  <p className="text-sm font-medium text-accent mb-2 tracking-wide uppercase animate-fade-in">News</p>
                  <h1 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4 animate-fade-in-delay-1">新闻动态</h1>
                  <p className="text-lg text-primary-foreground/70 leading-relaxed animate-fade-in-delay-2">了解阿博特最新动态与行业前沿资讯</p>
                </div>
              </div>
            </div>

            {/* Company News */}
            <div className="px-4 sm:px-6 lg:px-8 pb-10">
              <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-2 mb-6">
                  <Building2 className="w-6 h-6 text-accent" />
                  <h2 className="text-xl lg:text-2xl font-bold text-primary-foreground">企业新闻</h2>
                </div>
                <div className="space-y-4">
                  {companyNews.map((news) => (
                    <div
                      key={news.id}
                      className="p-6 rounded-2xl transition-all duration-500"
                      style={{
                        background: hoveredNews === news.id 
                          ? "linear-gradient(135deg, rgba(100,180,255,0.15) 0%, rgba(100,180,255,0.05) 100%)"
                          : "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
                        border: hoveredNews === news.id ? "1px solid rgba(100,180,255,0.4)" : "1px solid rgba(255,255,255,0.1)",
                        transform: hoveredNews === news.id ? "translateX(8px)" : "none",
                      }}
                      onMouseEnter={() => setHoveredNews(news.id)}
                      onMouseLeave={() => setHoveredNews(null)}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                        <div className="sm:w-32 shrink-0 flex sm:flex-col items-center sm:items-start gap-2">
                          <span className="px-2.5 py-1 bg-accent/20 text-accent text-sm font-medium rounded">{news.tag}</span>
                          <span className="text-sm text-primary-foreground/50 flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{news.date}</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base lg:text-lg font-semibold text-primary-foreground mb-2">{news.title}</h3>
                          <p className="text-sm lg:text-base text-primary-foreground/70 leading-relaxed">{news.excerpt}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Industry News */}
            <div className="px-4 sm:px-6 lg:px-8 pb-10">
              <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp className="w-6 h-6 text-accent" />
                  <h2 className="text-xl lg:text-2xl font-bold text-primary-foreground">行业资讯</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  {industryNews.map((news) => (
                    <div
                      key={news.id}
                      className="p-6 rounded-2xl transition-all duration-500"
                      style={{
                        background: hoveredNews === news.id 
                          ? "linear-gradient(135deg, rgba(100,180,255,0.15) 0%, rgba(100,180,255,0.05) 100%)"
                          : "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
                        border: hoveredNews === news.id ? "1px solid rgba(100,180,255,0.4)" : "1px solid rgba(255,255,255,0.1)",
                        transform: hoveredNews === news.id ? "translateY(-4px)" : "none",
                      }}
                      onMouseEnter={() => setHoveredNews(news.id)}
                      onMouseLeave={() => setHoveredNews(null)}
                    >
                      <span className="inline-block px-2.5 py-1 bg-cyan-500/20 text-cyan-400 text-sm font-medium rounded mb-3">{news.tag}</span>
                      <h3 className="text-base lg:text-lg font-semibold text-primary-foreground mb-3">{news.title}</h3>
                      <p className="text-sm lg:text-base text-primary-foreground/70 leading-relaxed mb-4">{news.excerpt}</p>
                      <span className="text-sm text-primary-foreground/50 flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{news.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="px-4 sm:px-6 lg:px-8 pb-16">
              <div className="max-w-7xl mx-auto text-center">
                <div className="p-8 rounded-2xl" style={{ background: "linear-gradient(135deg, rgba(100,180,255,0.1) 0%, rgba(100,180,255,0.02) 100%)", border: "1px solid rgba(100,180,255,0.2)" }}>
                  <h2 className="text-xl lg:text-2xl font-bold text-primary-foreground mb-3">想了解更多热防护材料资讯？</h2>
                  <p className="text-base text-primary-foreground/70 mb-5">联系我们获取最新产品信息与技术动态</p>
                  <Link href="/contact" className="inline-flex items-center px-6 py-3 bg-accent hover:bg-accent/90 text-white text-base font-medium rounded-lg transition-colors">
                    联系我们<ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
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
