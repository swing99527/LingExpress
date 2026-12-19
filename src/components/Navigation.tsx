import { useState, useEffect, type MouseEvent } from "react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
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
    { label: "业务痛点", id: "problems" },
    { label: "解决方案", id: "solution" },
    { label: "专线对比", id: "comparison" },
    { label: "客户案例", id: "use-cases" },
    { label: "价格套餐", id: "pricing" },
    { label: "常见问题", id: "faq" },
    { label: "联系我们", id: "contact" },
  ];

  return (
    <nav
      aria-label="主导航"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href="#hero"
              className="flex items-center gap-2 sm:gap-3 group"
              onClick={(event) => handleAnchorNavigation(event, "hero")}
              aria-label="LingExpress 灵思跨境专线 - 返回页面顶部"
            >
              <Logo className="w-8 h-8 sm:w-10 sm:h-10" />
              <div className="flex flex-col">
                <span className="text-gray-900 transition-colors group-hover:text-blue-600 text-sm sm:text-base font-medium">
                  LingExpress
                </span>
                <span className="text-xs text-gray-500 hidden sm:block">灵思跨境专线</span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => handleAnchorNavigation(event, item.id)}
                className="text-gray-700 hover:text-blue-600 transition-colors text-sm"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/network-check"
              className="text-blue-600 hover:text-blue-700 transition-colors text-sm font-medium"
            >
              免费测速体检
            </a>
            <a
              href="/en"
              hrefLang="en"
              className="text-gray-500 hover:text-blue-600 transition-colors text-xs border border-gray-300 rounded px-2 py-1"
            >
              EN
            </a>
            <Button className="bg-orange-500 hover:bg-orange-600" asChild>
              <a href="#contact" onClick={(event) => handleAnchorNavigation(event, "contact")}>
                获取专属方案
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-700 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileMenuOpen ? "关闭导航菜单" : "打开导航菜单"}
            type="button"
          >
            {isMobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div id="mobile-navigation" className="lg:hidden mt-4 pb-4 border-t pt-4">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => handleAnchorNavigation(event, item.id)}
                className="block w-full text-left py-3 text-gray-700 hover:text-blue-600 transition-colors text-sm"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/network-check"
              className="block w-full text-left py-3 text-blue-600 hover:text-blue-700 transition-colors text-sm font-medium"
            >
              免费网络体检工具
            </a>
            <a
              href="/roi-calculator"
              className="block w-full text-left py-3 text-blue-600 hover:text-blue-700 transition-colors text-sm font-medium"
            >
              跨境专线 ROI 计算器
            </a>
            <a
              href="/en"
              hrefLang="en"
              className="block w-full text-left py-3 text-gray-600 hover:text-blue-600 transition-colors text-sm"
            >
              English Version
            </a>
            <Button className="w-full mt-4 bg-orange-500 hover:bg-orange-600" asChild>
              <a href="#contact" onClick={(event) => handleAnchorNavigation(event, "contact")}>
                获取专属方案
              </a>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
