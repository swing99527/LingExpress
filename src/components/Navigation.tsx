import { useState, useEffect, type MouseEvent } from "react";
import { Button } from "./ui/button";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAnchorNavigation = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const element = typeof document !== "undefined" ? document.getElementById(id) : null;
    if (element) {
      event.preventDefault();
      element.scrollIntoView({ behavior: "smooth" });
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `#${id}`);
      }
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: "应用与分流", id: "solution" },
    { label: "覆盖 21 地", id: "coverage" },
    { label: "专线对比", id: "comparison" },
    { label: "套餐报价", id: "pricing" },
    { label: "24h 售后", id: "deployment" },
    { label: "常见问题", id: "faq" },
  ];

  return (
    <nav
      aria-label="主导航"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm"
          : "bg-white/90 backdrop-blur-md border-b border-slate-200/60"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 sm:gap-3 group cursor-pointer focus-visible:ring-2 focus-visible:ring-teal-600 rounded-md"
            onClick={(event) => handleAnchorNavigation(event, "hero")}
            aria-label="LingExpress 灵思跨境专线 - 返回页面顶部"
          >
            <Logo className="w-8 h-8 sm:w-9 sm:h-9" />
            <div className="flex flex-col leading-tight">
              <span className="text-[#0A1D42] group-hover:text-teal-700 transition-colors text-sm sm:text-base font-bold tracking-tight">
                LingExpress
              </span>
              <span className="text-[11px] text-slate-500 hidden sm:block font-medium">
                灵思跨境专线
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => handleAnchorNavigation(event, item.id)}
                className="text-slate-600 hover:text-[#0A1D42] transition-colors text-sm font-medium py-1"
              >
                {item.label}
              </a>
            ))}
            <span className="h-4 w-px bg-slate-200" aria-hidden="true" />
            <a
              href="/network-check"
              className="inline-flex items-center gap-1 text-teal-700 hover:text-teal-800 transition-colors text-sm font-semibold"
            >
              免费测速
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="/en"
              hrefLang="en"
              className="text-slate-600 hover:text-[#0A1D42] hover:border-slate-400 transition-colors text-xs font-semibold border border-slate-200 rounded-md px-2.5 py-1"
            >
              EN
            </a>
            <Button
              className="bg-[#0A1D42] hover:bg-[#132E63] text-white font-semibold px-5 h-10 rounded-lg transition-colors"
              asChild
            >
              <a href="#contact" onClick={(event) => handleAnchorNavigation(event, "contact")}>
                开通咨询
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-slate-700 hover:text-[#0A1D42] p-2.5 rounded-lg hover:bg-slate-100 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileMenuOpen ? "关闭导航菜单" : "打开导航菜单"}
            type="button"
          >
            {isMobileMenuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div id="mobile-navigation" className="lg:hidden pb-5 pt-2 border-t border-slate-200">
            <div className="space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(event) => handleAnchorNavigation(event, item.id)}
                  className="block w-full text-left px-3 py-2.5 rounded-lg text-slate-700 hover:text-[#0A1D42] hover:bg-slate-50 transition-colors text-sm font-medium"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/network-check"
                className="block w-full text-left px-3 py-2.5 rounded-lg text-teal-700 hover:bg-teal-50 transition-colors text-sm font-semibold"
              >
                免费网络测速体检
              </a>
              <a
                href="/roi-calculator"
                className="block w-full text-left px-3 py-2.5 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors text-sm font-medium"
              >
                跨境专线 ROI 计算器
              </a>
              <a
                href="/en"
                hrefLang="en"
                className="block w-full text-left px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors text-sm"
              >
                English Version
              </a>
            </div>
            <Button
              className="w-full mt-4 bg-[#0A1D42] hover:bg-[#132E63] text-white h-11 font-semibold"
              asChild
            >
              <a href="#contact" onClick={(event) => handleAnchorNavigation(event, "contact")}>
                立即开通咨询
              </a>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
