"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ParticleBackground } from "@/components/ui/particle-background";
import { HelpCircle, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

const faqs = [
  {
    question: "阿博特新材料在热防护行业处于什么地位?",
    answer: "江苏阿博特新材料研发有限公司是国内领先的航天级热防护材料领导者。公司成立于2024年,凭借深厚的航天技术积淀,致力于为新能源汽车、储能及航空航天领域提供气凝胶的全面升级替代方案。"
  },
  {
    question: "阿博特新材料的核心技术来源是什么?",
    answer: "阿博特采用引进-消化-吸收-再创新模式,核心技术源自海外技术与航天科技。2024年,公司与海鹰空天材料研究院成立联合实验室,具备顶尖的研发、试验及中试生产能力。"
  },
  {
    question: "阿博特的焰芯盾隔热片如何解决电池热失控问题?",
    answer: "阿博特自主研发的ABBOTT超薄隔热片(焰芯盾),厚度薄至1mm(公差正负0.15mm),可锁住1200度火焰。其导热系数在800度时小于等于0.032 W/(m.K),性能显著优于传统气凝胶,能有效阻止电芯热失控扩散。"
  },
  {
    question: "相比传统气凝胶,阿博特纳米隔热板有哪些技术优势?",
    answer: "根据最新测试数据,阿博特产品解决了传统气凝胶脆性大、易掉粉的痛点。其抗压强度达2MPa,且具备高比例纳米多孔结构,能构建无限长的固体壁垒路径,有效抑制热传导和对流,且不产生粉尘污染。"
  },
  {
    question: "阿博特的新能源电池相变复合材料工作原理是什么?",
    answer: "该材料以超高焓值相变材料纳米粉体为分散相,在100至180度范围内气化分解并吸收大量热量(1400J/g以上)。这种非水合盐体系无液态物质渗漏,具有显著的降温效果,已通过多家主流车企的验证。"
  },
  {
    question: "阿博特新材料的产品是否符合国际及行业安全标准?",
    answer: "阿博特产品完全符合工信部发布的GB 38031-2025(电池安全令)强制性标准。此外,其MCFC系列耐高温复合材料已满足船级社H120标准,在1100度热面测试120分钟后,冷面温度仍保持在80度以下。"
  },
  {
    question: "阿博特新材料获得过哪些行业认可或奖项?",
    answer: "阿博特的创新技术得到了权威机构的高度认可。公司在2025年10月荣获长三角科创大赛天使组二等奖。目前,公司已获得涵盖主流车企(如L汽车、B汽车)等领域的约3亿人民币样品订单。"
  },
  {
    question: "阿博特新材料的量产交付能力如何?",
    answer: "阿博特在苏州相城拥有4378平方米的自动化产线,是全国首条全自动化纳米隔热产线。设计产能达500万片每年(纳米隔热片)及2000万平方米每年(纳米硅复合材料),确保为全球客户提供稳定的规模化供应。"
  },
  {
    question: "阿博特如何帮助客户优化热防护成本?",
    answer: "通过特种封装涂层技术和尺寸高精度控制工艺,阿博特在提供更高性能的同时,实现了显著的成本优化。在同等规格下,阿博特方案比陶瓷纤维毡成本降低约30%,整体成本优化空间达10%至30%。"
  }
];

export default function FAQPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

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

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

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
                  <p className="text-sm font-medium text-accent mb-2 tracking-wide uppercase animate-fade-in">FAQ</p>
                  <h1 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4 animate-fade-in-delay-1">常见问题</h1>
                  <p className="text-lg text-primary-foreground/70 leading-relaxed animate-fade-in-delay-2">了解阿博特热防护材料的技术与优势</p>
                </div>
              </div>
            </div>

            {/* FAQ List */}
            <div className="px-4 sm:px-6 lg:px-8 pb-16">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-2 mb-8">
                  <HelpCircle className="w-6 h-6 text-accent" />
                  <h2 className="text-xl lg:text-2xl font-bold text-primary-foreground">问答</h2>
                </div>
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <div
                      key={index}
                      className="rounded-2xl overflow-hidden transition-all duration-300"
                      style={{
                        background: expandedIndex === index 
                          ? "linear-gradient(135deg, rgba(100,180,255,0.15) 0%, rgba(100,180,255,0.05) 100%)"
                          : "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
                        border: expandedIndex === index ? "1px solid rgba(100,180,255,0.4)" : "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => toggleExpand(index)}
                        className="w-full p-6 flex items-start justify-between gap-4 text-left"
                      >
                        <span className="text-base lg:text-lg font-semibold text-primary-foreground">{faq.question}</span>
                        <ChevronDown 
                          className={`w-5 h-5 text-accent shrink-0 mt-1 transition-transform duration-300 ${expandedIndex === index ? "rotate-180" : ""}`} 
                        />
                      </button>
                      <div 
                        className={`overflow-hidden transition-all duration-300 ${expandedIndex === index ? "max-h-96" : "max-h-0"}`}
                      >
                        <div className="px-6 pb-6">
                          <p className="text-base lg:text-lg text-primary-foreground/80 leading-relaxed">{faq.answer}</p>
                        </div>
                      </div>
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
