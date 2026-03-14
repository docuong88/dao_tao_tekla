/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BookOpen, 
  CheckCircle2, 
  ChevronRight, 
  Code, 
  Cpu, 
  Download, 
  GraduationCap, 
  Layout, 
  Mail, 
  MessageSquare, 
  Phone, 
  PlayCircle, 
  Settings, 
  Star, 
  Users, 
  Video,
  Menu,
  X,
  ArrowRight,
  Building2,
  Trophy,
  Youtube,
  Facebook,
  Share2,
  Sun,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect } from 'react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode');
      return saved ? JSON.parse(saved) : false;
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Đào tạo Tekla Structures - DAOTAOTEKLA.NET',
          text: 'Chuyên gia đào tạo Tekla BIM thực chiến.',
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share failed:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      // Simple visual feedback could be added here if needed
    }
  };

  const courses = [
    {
      title: "Khóa học Tekla cho kết cấu thép cơ bản chuyên sâu",
      description: "Thành thạo kỹ năng tạo lập mô hình 3D, triển khai bản vẽ và quản lý khối lượng thực chiến cho nhà thép tiền chế (PEB).",
      icon: <Building2 className="w-8 h-8 text-tekla-blue" />,
      level: "Cơ bản - Chuyên sâu",
      duration: "Thực chiến",
      price: "5.000.000đ",
      link: "https://forms.gle/4zTfxFMrcMEP481H8",
      details: {
        objectives: [
          "Thành thạo tạo lập, triển khai mô hình 3D cho kết cấu thép & nhà tiền chế.",
          "Triển khai bản vẽ mặt bằng, lắp dựng, bản vẽ chế tạo từ mô hình.",
          "Quản lý mô hình: Bóc tách khối lượng, quản lý thư mục, cấu kiện.",
          "Phối hợp mô hình Tekla với Kiến trúc, Cơ điện; kiểm tra va chạm."
        ],
        outline: "http://bit.ly/2EH3thQ",
        promo: "Tặng bộ Tool Tekla Open API độc quyền phục vụ công việc thực tế.",
        payment: {
          account: "Đỗ Văn Cường",
          number: "68686 299 188",
          bank: "TP Bank chi nhánh Phạm Hùng",
          note: "Họ Và Tên + Nộp học phí khóa học Tekla cơ bản"
        }
      }
    },
    {
      title: "Tự học Tekla Structures nâng cao - Quản lý chuyên sâu!",
      description: "Làm chủ AutoConnection, Custom Component và hệ thống báo cáo chuyên sâu để tối ưu hóa hiệu suất làm việc.",
      icon: <Cpu className="w-8 h-8 text-tekla-blue" />,
      level: "Nâng cao",
      duration: "Chuyên sâu",
      price: "Liên hệ",
      link: "https://forms.gle/kxkcoNPLo6Ba9Q4s8",
      details: {
        objectives: [
          "Tạo và quản lý AutoConnection, Custom Component chuyên nghiệp.",
          "Thiết kế biểu mẫu báo cáo (Reports) và khung tên bản vẽ (Templates) mới.",
          "Tùy chỉnh hệ thống Tekla và xuất bản vẽ tự động.",
          "Nâng cao khả năng quản lý dự án phức tạp trong môi trường Tekla."
        ],
        outline: "http://www.mediafire.com/file/teeqgz3sb193atr/Noi_dung_dao_tao_Tekla_STD_Nang_Cao.pdf",
        audience: "Kỹ sư đã sử dụng Tekla Structures ở mức cơ bản.",
        contact: "daotaoteklavn@gmail.com"
      }
    },
    {
      title: "Bộ video tự học Tekla Open API đầu tiên ở Việt Nam!",
      description: "Cung cấp công cụ tùy biến mạnh mẽ trong Tekla Structures với ngôn ngữ lập trình C#.",
      icon: <Code className="w-8 h-8 text-tekla-blue" />,
      level: "Chuyên gia",
      duration: "Chuyên sâu",
      price: "Liên hệ",
      link: "https://forms.gle/PvW8VPpWYRYrLjGZ7",
      details: {
        objectives: [
          "Giới thiệu về ngôn ngữ lập trình C# và các lệnh cơ bản.",
          "Lập trình C# trong Tekla Structures sử dụng Tekla Open API.",
          "Thực hành lập trình trong mô hình, bản vẽ và system component.",
          "Phát triển các công cụ tùy biến mạnh mẽ theo nhu cầu doanh nghiệp."
        ],
        outline: "https://drive.google.com/file/d/0BwB3SBEKPpJpY3hhUG5PdnlST1E/view",
        audience: "Kỹ sư đã biết Tekla Structures và đam mê lập trình.",
        contact: "daotaoteklavn@gmail.com"
      }
    }
  ];

  const youtubeVideos = [
    {
      id: "UhC-kbaVZfA",
      title: "Khóa học kết cấu thép và nhà xưởng mới nhất",
      thumbnail: "https://img.youtube.com/vi/UhC-kbaVZfA/maxresdefault.jpg"
    },
    {
      id: "-06KNjgvkJI",
      title: "Khóa học Tháp Thép!",
      thumbnail: "https://img.youtube.com/vi/-06KNjgvkJI/maxresdefault.jpg"
    },
    {
      id: "XSwZCnQGklE",
      title: "Tekla PEB Lego mới nhất!",
      thumbnail: "https://img.youtube.com/vi/XSwZCnQGklE/maxresdefault.jpg"
    },
    {
      id: "Q5DaVv_lfao",
      title: "Các khóa học Tekla cần biết!",
      thumbnail: "https://img.youtube.com/vi/Q5DaVv_lfao/maxresdefault.jpg"
    }
  ];

  const roadmap = [
    { step: "01", title: "Nền Tảng & Setup", desc: "Thiết lập môi trường chuẩn BIM, làm quen giao diện và phím tắt tối ưu." },
    { step: "02", title: "Mô Hình Hóa 3D", desc: "Xây dựng hệ khung, xà gồ, giằng và các cấu kiện thép chính xác tuyệt đối." },
    { step: "03", title: "Connection Expert", desc: "Làm chủ thư viện liên kết, tạo Custom Component cho các nút giao phức tạp." },
    { step: "04", title: "Drawing & Reports", desc: "Thiết lập Template, xuất bản vẽ GA, Assembly, Part và thống kê vật tư tự động." },
    { step: "05", title: "Optimization", desc: "Ứng dụng Open API và các công cụ hỗ trợ để tối ưu hóa quy trình làm việc." }
  ];

  const testimonials = [
    { name: "Lê Minh Tuấn", role: "Kỹ sư trưởng - ATAD", content: "Khóa học giúp đội ngũ của chúng tôi chuẩn hóa quy trình BIM, giảm thiểu 30% sai sót trong giai đoạn thiết kế." },
    { name: "Hoàng Anh Đức", role: "Steel Detailer", content: "Từ một người chỉ biết vẽ 2D, tôi đã có thể làm chủ Tekla và nhận các dự án nhà xưởng lớn sau khóa PEB Masterclass." },
    { name: "Phạm Thanh Hải", role: "BIM Manager", content: "Kiến thức về Open API thực sự là một bước ngoặt, giúp công ty tôi tự động hóa được rất nhiều công đoạn thủ công." }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300 selection:bg-tekla-orange selection:text-white">
      {/* SEO Hidden Keywords */}
      <h1 className="sr-only">Đào tạo Tekla Structures - Học Tekla nhà thép tiền chế - Tekla BIM Việt Nam</h1>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-tekla-blue rounded-lg flex items-center justify-center">
                <Layout className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tighter text-tekla-blue dark:text-tekla-blue">
                DAOTAO<span className="text-tekla-orange">TEKLA</span>.NET
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-10">
              {/* Main Links */}
              <div className="flex items-center gap-8 border-r border-slate-200 dark:border-slate-800 pr-8">
                <a href="#about" className="text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-tekla-blue dark:hover:text-tekla-blue transition-all relative group">
                  Về chúng tôi
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-tekla-blue transition-all group-hover:w-full"></span>
                </a>
                <a href="#courses" className="text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-tekla-blue dark:hover:text-tekla-blue transition-all relative group">
                  Khóa học
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-tekla-blue transition-all group-hover:w-full"></span>
                </a>
                <a href="#roadmap" className="text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-tekla-blue dark:hover:text-tekla-blue transition-all relative group">
                  Lộ trình
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-tekla-blue transition-all group-hover:w-full"></span>
                </a>
              </div>

              {/* Social & Utility & Dark Mode */}
              <div className="flex items-center gap-5">
                <button 
                  onClick={toggleDarkMode}
                  className="p-2 text-slate-400 hover:text-tekla-blue dark:hover:text-tekla-orange hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all"
                  title={isDarkMode ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}
                >
                  {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
                <a 
                  href="https://www.youtube.com/@TeklaVi%E1%BB%87tNam?sub_confirmation=1" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-all"
                  title="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.facebook.com/groups/375041592684781" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-full transition-all"
                  title="Nhóm Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <button 
                  onClick={handleShare}
                  className="p-2 text-slate-400 hover:text-tekla-blue hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all"
                  title="Chia sẻ trang"
                >
                  <Share2 className="w-5 h-5" />
                </button>
                <a href="#contact" className="ml-2 px-6 py-3 bg-tekla-orange text-white rounded-xl text-sm font-extrabold hover:shadow-xl hover:shadow-tekla-orange/30 transition-all transform hover:-translate-y-1 active:scale-95">
                  Đăng ký tư vấn
                </a>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-4 md:hidden">
              <button 
                onClick={toggleDarkMode}
                className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button className="p-2 text-slate-600 dark:text-slate-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden"
            >
              <div className="px-6 py-8 space-y-6">
                <div className="space-y-4">
                  <a href="#about" className="block text-xl font-bold text-slate-700 dark:text-slate-200 hover:text-tekla-blue transition-colors" onClick={() => setIsMenuOpen(false)}>Về chúng tôi</a>
                  <a href="#courses" className="block text-xl font-bold text-slate-700 dark:text-slate-200 hover:text-tekla-blue transition-colors" onClick={() => setIsMenuOpen(false)}>Khóa học</a>
                  <a href="#roadmap" className="block text-xl font-bold text-slate-700 dark:text-slate-200 hover:text-tekla-blue transition-colors" onClick={() => setIsMenuOpen(false)}>Lộ trình</a>
                </div>
                
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center gap-6">
                  <a 
                    href="https://www.youtube.com/@TeklaVi%E1%BB%87tNam?sub_confirmation=1" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center transition-transform active:scale-90"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Youtube className="w-6 h-6" />
                  </a>
                  <a 
                    href="https://www.facebook.com/groups/375041592684781" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center transition-transform active:scale-90"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Facebook className="w-6 h-6" />
                  </a>
                  <button 
                    onClick={() => {
                      handleShare();
                      setIsMenuOpen(false);
                    }}
                    className="w-12 h-12 bg-slate-50 text-slate-600 rounded-2xl flex items-center justify-center transition-transform active:scale-90"
                  >
                    <Share2 className="w-6 h-6" />
                  </button>
                </div>

                <a href="#contact" className="block w-full py-4 bg-tekla-orange text-white text-center rounded-2xl font-extrabold text-lg shadow-lg shadow-tekla-orange/20" onClick={() => setIsMenuOpen(false)}>
                  Đăng ký tư vấn ngay
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tekla-blue/10 dark:bg-tekla-blue/20 text-tekla-blue text-xs font-bold uppercase tracking-wider mb-6">
                <Trophy className="w-3 h-3" />
                Đào tạo Tekla Structures số 1 Việt Nam
              </div>
              <h2 className="text-4xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-[1.1] mb-6">
                Làm Chủ <span className="text-tekla-blue">BIM & Kết Cấu Thép</span> Với Chuyên Gia Thực Chiến
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-xl leading-relaxed">
                Học Tekla không chỉ là học phần mềm, mà là học cách triển khai dự án thực tế. 
                Từ nhà thép tiền chế đến các tổ hợp kết cấu phức tạp.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#courses" className="px-8 py-4 bg-tekla-orange text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:shadow-2xl hover:shadow-tekla-orange/40 transition-all transform hover:-translate-y-1">
                  Khám phá khóa học <ArrowRight className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.youtube.com/@TeklaVi%E1%BB%87tNam?sub_confirmation=1" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                >
                  <PlayCircle className="w-5 h-5 text-tekla-blue" /> Xem Video giới thiệu
                </a>
              </div>
              <div className="mt-10 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://picsum.photos/seed/user${i}/100/100`} alt="Student" className="w-12 h-12 rounded-full border-4 border-white dark:border-slate-900 object-cover" referrerPolicy="no-referrer" />
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex text-yellow-400 mb-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="font-bold text-slate-900 dark:text-white">500+ Kỹ sư đã tốt nghiệp</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                <img 
                  /* Ảnh mô hình Tekla thực tế từ Google Drive - Định dạng ổn định hơn */
                  src="https://lh3.googleusercontent.com/d/1xiOoz-2EQ9WEnxJXaQ4xb3OJCy5vcFJU" 
                  alt="Tekla 3D Steel Model" 
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-tekla-orange/10 rounded-full blur-3xl -z-10"></div>
              <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-tekla-blue/10 rounded-full blur-3xl -z-10"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section id="about" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Tại Sao Chọn Đào Tạo Tại Đây?</h2>
            <div className="w-20 h-1.5 bg-tekla-orange mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Học Trên Dự Án Thật", desc: "Không dạy lý thuyết suông. Bạn sẽ được thực hành trên các bộ hồ sơ thiết kế thực tế đang triển khai.", icon: <CheckCircle2 className="w-10 h-10 text-tekla-blue" /> },
              { title: "Hỗ Trợ Cài Đặt & Tool", desc: "Cung cấp bộ cài chuẩn, thư viện liên kết và các Tool Open API độc quyền giúp tăng năng suất.", icon: <Settings className="w-10 h-10 text-tekla-blue" /> },
              { title: "Lộ Trình Bài Bản", desc: "Từ người chưa biết gì đến khi làm chủ BIM. Hỗ trợ giải đáp thắc mắc trọn đời sau khóa học.", icon: <GraduationCap className="w-10 h-10 text-tekla-blue" /> }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all"
              >
                <div className="mb-6">{item.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section id="courses" className="py-24 bg-tekla-light dark:bg-slate-900/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Các Khóa Học Tiêu Biểu</h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-xl">Lựa chọn lộ trình phù hợp với mục tiêu nghề nghiệp của bạn.</p>
            </div>
            <button className="flex items-center gap-2 text-tekla-blue font-bold hover:underline">
              Xem tất cả khóa học <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {courses.map((course, idx) => {
              const courseImages = [
                "https://lh3.googleusercontent.com/d/1pUYyz8Ix4OSm-FhyW7MZxIIvGWs76U_p", // PEB - Industrial
                "https://lh3.googleusercontent.com/d/1LqegEjcXEZuOw-MFo18xbHGTk0ieU7vT", // Advanced Steel - Construction
                "https://lh3.googleusercontent.com/d/1h4xn6cAoh7G3Tyh8emX4gcJ1xSeI-06M"  // Video - Modern Building
              ];
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800 group"
                >
                  <div className="h-48 bg-slate-200 dark:bg-slate-800 relative overflow-hidden">
                    <img src={courseImages[idx]} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur rounded-full text-[10px] font-bold uppercase tracking-widest text-tekla-blue shadow-sm">
                      {course.level}
                    </div>
                  </div>
                <div className="p-8">
                  <div className="mb-4">{course.icon}</div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-tekla-blue transition-colors">{course.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm leading-relaxed">{course.description}</p>
                  
                  {course.details && (
                    <div className="mb-6 space-y-4">
                      <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                        <p className="text-xs font-bold text-tekla-blue uppercase mb-2">Thông tin khóa học</p>
                        <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                          {course.details.objectives.map((obj, i) => (
                            <li key={i} className="flex gap-2">
                              <span className="text-tekla-orange">•</span> {obj}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {course.details.outline && (
                        <div className="text-xs">
                          <p className="font-bold text-slate-700 dark:text-slate-300 mb-1">Đề cương chi tiết:</p>
                          <a href={course.details.outline} target="_blank" rel="noopener noreferrer" className="text-tekla-blue hover:underline break-all">
                            {course.details.outline}
                          </a>
                        </div>
                      )}

                      {course.details.promo && (
                        <div className="text-xs">
                          <p className="font-bold text-slate-700 dark:text-slate-300 mb-1">Khuyến mại:</p>
                          <p className="text-slate-600 dark:text-slate-400 italic">{course.details.promo}</p>
                        </div>
                      )}

                      {course.details.audience && (
                        <div className="text-xs">
                          <p className="font-bold text-slate-700 dark:text-slate-300 mb-1">Đối tượng:</p>
                          <p className="text-slate-600 dark:text-slate-400">{course.details.audience}</p>
                        </div>
                      )}

                      {course.details.payment && (
                        <div className="text-xs bg-tekla-orange/5 dark:bg-tekla-orange/10 p-3 rounded-lg border border-tekla-orange/10 dark:border-tekla-orange/20">
                          <p className="font-bold text-tekla-orange mb-1">Thông tin chuyển khoản:</p>
                          <p className="text-slate-700 dark:text-slate-200 font-medium">{course.details.payment.account}</p>
                          <p className="text-slate-700 dark:text-slate-300">{course.details.payment.number} - {course.details.payment.bank}</p>
                        </div>
                      )}

                      {course.details.contact && (
                        <div className="text-xs text-tekla-blue font-bold">
                          Liên hệ: {course.details.contact}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                      <BookOpen className="w-4 h-4" /> {course.duration}
                    </div>
                    <div className="text-tekla-orange font-extrabold text-lg">{course.price}</div>
                  </div>
                  <a href={course.link} className="block w-full mt-8 py-4 bg-slate-900 dark:bg-tekla-blue text-white text-center rounded-xl font-bold hover:bg-tekla-blue dark:hover:bg-tekla-blue/80 transition-colors">
                    Đăng ký ngay
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
        </div>
      </section>

      {/* Learning Roadmap */}
      <section id="roadmap" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Lộ Trình Trở Thành Chuyên Gia</h2>
            <p className="text-slate-600 dark:text-slate-400">Từ con số 0 đến khi làm chủ các dự án phức tạp nhất.</p>
          </div>
          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-100 dark:bg-slate-800 -translate-y-1/2"></div>
            
            <div className="grid lg:grid-cols-5 gap-8 relative z-10">
              {roadmap.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-tekla-blue text-white rounded-2xl flex items-center justify-center text-2xl font-black mx-auto mb-6 shadow-xl shadow-tekla-blue/20 relative">
                    {item.step}
                    {idx < roadmap.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-tekla-blue -translate-y-1/2"></div>
                    )}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-3">{item.title}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Instructor Section */}
      <section className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 dark:bg-slate-900 rounded-[3rem] p-8 lg:p-16 border border-slate-100 dark:border-slate-800 flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/3">
              <div className="relative">
                <img 
                  src="https://lh3.googleusercontent.com/d/1-WYshFxO0mHamgHOZ32uKpZ7xuEHwv25" 
                  alt="Mr. Đỗ Cường" 
                  className="rounded-3xl shadow-2xl w-full aspect-[3/4] object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-6 -right-6 bg-tekla-orange text-white p-6 rounded-2xl shadow-xl">
                  <p className="text-3xl font-black">10+</p>
                  <p className="text-xs font-bold uppercase tracking-widest">Năm kinh nghiệm</p>
                </div>
              </div>
            </div>
            <div className="lg:w-2/3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tekla-blue/10 dark:bg-tekla-blue/20 text-tekla-blue text-xs font-bold uppercase tracking-wider mb-6">
                Giảng viên chuyên gia
              </div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white mb-6">Mr. Đỗ Cường</h2>
              <p className="text-lg text-tekla-blue font-bold mb-6">🇻🇳 Chứng chỉ Tekla xuất sắc do hãng Trimble Tekla cung cấp.</p>
              <div className="space-y-4 text-slate-600 dark:text-slate-400 mb-8">
                <p>🇻🇳 Kinh nghiệm đào tạo gần 10 năm cho các đơn vị hàng đầu trong lĩnh vực kết cấu thép:</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm font-medium">
                  {["Lilama", "Lilama 10", "TKIS", "SEICO", "Dong Anh Tower", "Thien Truong", "Minh Cuong", "HT Steel", "Hung Yen Steel", "Everrich Steel", "Hanoi Steel", "Vinaincon E&C", "Comess 5", "PECC"].map((company, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-tekla-orange" /> {company}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-4">
                <a href="#contact" className="px-8 py-4 bg-tekla-blue text-white rounded-xl font-bold hover:shadow-lg transition-all">Liên hệ giảng viên</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 dark:bg-slate-950 text-white transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-extrabold mb-4">Cảm Nhận Từ Học Viên</h2>
            <p className="text-slate-400">Những chia sẻ thực tế từ các kỹ sư đã tham gia khóa đào tạo.</p>
          </div>
          <div className="space-y-8">
            {testimonials.map((t, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 p-8 rounded-2xl border border-white/10"
              >
                <div className="flex text-yellow-400 mb-4">
                  {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-lg italic text-slate-300 mb-6">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold">{t.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* YouTube Channel Section */}
      <section className="py-24 bg-tekla-light dark:bg-slate-900/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 lg:p-16 shadow-xl border border-slate-100 dark:border-slate-800 flex flex-col lg:flex-row items-center gap-12"
          >
            <div className="lg:w-1/3">
              <div className="w-24 h-24 bg-red-600 rounded-3xl flex items-center justify-center mb-8 shadow-lg shadow-red-600/20">
                <Youtube className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4">Kênh Youtube: Tekla Việt Nam</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                Cập nhật những video hướng dẫn mới nhất, mẹo vặt Tekla và các buổi livestream chia sẻ kinh nghiệm từ chuyên gia.
              </p>
              <a 
                href="https://www.youtube.com/@TeklaVi%E1%BB%87tNam?sub_confirmation=1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all transform hover:-translate-y-1"
              >
                Đăng ký kênh ngay <ArrowRight className="w-5 h-5" />
              </a>
            </div>
            <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {youtubeVideos.map((video, i) => (
                <a 
                  key={i} 
                  href={`https://www.youtube.com/watch?v=${video.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer"
                >
                  <img 
                    src={video.thumbnail} 
                    alt={video.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayCircle className="w-12 h-12 text-white" />
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white text-xs font-bold bg-black/60 backdrop-blur-md px-2 py-1 rounded inline-block">
                      {video.title}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lead Form Section */}
      <section id="contact" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-tekla-blue rounded-[3rem] p-8 lg:p-20 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            
            <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
              <div className="text-white">
                <h2 className="text-3xl lg:text-5xl font-extrabold mb-6 leading-tight">Sẵn Sàng Để Trở Thành Chuyên Gia Tekla?</h2>
                <p className="text-white/80 text-lg mb-10">
                  Để lại thông tin, chúng tôi sẽ tư vấn lộ trình học phù hợp nhất với trình độ và mục tiêu của bạn.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-white/60">Hotline hỗ trợ</p>
                      <p className="text-xl font-bold">0916 299 188 - 0966 595 080</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-white/60">Email liên hệ</p>
                      <p className="text-xl font-bold">daotaoteklavn@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 lg:p-10 shadow-2xl">
                <form 
                  className="space-y-6"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    const name = formData.get('name');
                    const phone = formData.get('phone');
                    const course = formData.get('course');
                    
                    const subject = encodeURIComponent(`Yêu cầu tư vấn từ ${name}`);
                    const body = encodeURIComponent(`Thông tin khách hàng:\n- Họ tên: ${name}\n- Số điện thoại: ${phone}\n- Khóa học quan tâm: ${course}\n\n(Vui lòng nhấn gửi để chúng tôi nhận được yêu cầu của bạn)`);
                    
                    window.location.href = `mailto:daotaoteklavn@gmail.com?subject=${subject}&body=${body}`;
                  }}
                >
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Họ và tên</label>
                    <input 
                      name="name"
                      type="text" 
                      required
                      className="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-tekla-blue focus:border-transparent outline-none transition-all dark:text-white" 
                      placeholder="Nguyễn Văn A" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Số điện thoại</label>
                    <input 
                      name="phone"
                      type="tel" 
                      required
                      className="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-tekla-blue focus:border-transparent outline-none transition-all dark:text-white" 
                      placeholder="090 123 4567" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Khóa học quan tâm</label>
                    <input 
                      name="course"
                      type="text"
                      required
                      className="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-tekla-blue focus:border-transparent outline-none transition-all dark:text-white"
                      placeholder="Nhập khóa học bạn quan tâm..."
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-5 bg-tekla-orange text-white rounded-xl font-extrabold text-lg hover:shadow-xl hover:shadow-tekla-orange/30 transition-all transform hover:-translate-y-1"
                  >
                    Gửi yêu cầu tư vấn
                  </button>
                  <p className="text-center text-xs text-slate-400 dark:text-slate-500">Chúng tôi cam kết bảo mật thông tin của bạn.</p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-slate-900 py-12 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-8 h-8 bg-tekla-blue rounded flex items-center justify-center">
              <Layout className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-extrabold tracking-tighter text-tekla-blue">
              DAOTAO<span className="text-tekla-orange">TEKLA</span>.NET
            </span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-8">© 2026 DAOTAOTEKLA.NET. All rights reserved. Chuyên gia đào tạo Tekla BIM thực chiến.</p>
          <div className="flex justify-center gap-6">
            <a href="https://www.facebook.com/groups/375041592684781" target="_blank" rel="noopener noreferrer" className="p-2 bg-white dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-blue-600 transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="https://www.youtube.com/@TeklaVi%E1%BB%87tNam?sub_confirmation=1" target="_blank" rel="noopener noreferrer" className="p-2 bg-white dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-red-600 transition-colors"><Youtube className="w-5 h-5" /></a>
            <button onClick={handleShare} className="p-2 bg-white dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-tekla-blue transition-colors"><Share2 className="w-5 h-5" /></button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
