import Image from 'next/image';
import Link from 'next/link';
import {
  BookOpen,
  ArrowRight,
  Sparkles,
  Layers,
  Cpu,
  GitBranch,
  Star,
  CheckCircle2,
  Zap,
  BookMarked,
  ShieldCheck,
  Code2,
} from 'lucide-react';

export default function HomePage() {
  const chapters = [
    {
      part: 'Phần I: DDD Chiến Lược (Strategic DDD)',
      desc: 'Khoanh vùng ranh giới nghiệp vụ & xây dựng ngôn ngữ dùng chung.',
      items: [
        { num: '01', title: 'Domain-Driven Design Là Gì?', href: '/docs/chuong-01-domain-driven-design-la-gi' },
        { num: '02', title: 'Khám Phá Ngôn Ngữ Thống Nhất', href: '/docs/chuong-02-kham-pha-ngon-ngu-chung' },
        { num: '03', title: 'Quản Lý Ranh Giới Nghiệp Vụ', href: '/docs/chuong-03-quan-ly-ranh-gioi-nghiep-vu' },
        { num: '04', title: 'Tích Hợp Ranh Giới Nghiệp Vụ', href: '/docs/chuong-04-tich-hop-ranh-gioi-nghiep-vu' },
      ],
    },
    {
      part: 'Phần II: DDD Kỹ Thuật (Tactical DDD)',
      desc: 'Thiết kế mẫu kịch bản, Domain Model, Event Sourcing & Aggregate Invariant.',
      items: [
        { num: '05', title: 'Thực Thi Logic Nghiệp Vụ Đơn Giản', href: '/docs/chuong-05-implementing-simple-business-logic' },
        { num: '06', title: 'Xử Lý Logic Nghiệp Vụ Phức Tạp', href: '/docs/chuong-06-tackling-complex-business-logic' },
        { num: '07', title: 'Mô Hình Hóa Chiều Thời Gian (Event Sourcing)', href: '/docs/chuong-07-modeling-the-dimension-of-time' },
      ],
    },
    {
      part: 'Phần III: Mẫu Kiến Trúc & Giao Tiếp',
      desc: 'CQRS, Hexagonal Architecture, Outbox Pattern & Saga Management.',
      items: [
        { num: '08', title: 'Các Mẫu Kiến Trúc (Layered, Ports & Adapters, CQRS)', href: '/docs/chuong-08-architectural-patterns' },
        { num: '09', title: 'Mẫu Giao Tiếp (Outbox Pattern, Sagas)', href: '/docs/chuong-09-communication-patterns' },
        { num: '10', title: 'Quy Tắc Kinh Nghiệm Thiết Kế (Design Heuristics)', href: '/docs/chuong-10-design-heuristics' },
        { num: '11', title: 'Tự Do Hóa & Tiên Hoá Quyết Định Thiết Kế', href: '/docs/chuong-11-evolving-design-decisions' },
      ],
    },
    {
      part: 'Phần IV: DDD Trong Môi Trường Thực Tế',
      desc: 'EventStorming, Microservices, Event-Driven Architecture & Data Mesh.',
      items: [
        { num: '12', title: 'EventStorming Thực Chiến', href: '/docs/chuong-12-eventstorming' },
        { num: '13', title: 'DDD Trong Môi Trường Thực Tế', href: '/docs/chuong-13-ddd-in-the-real-world' },
        { num: '14', title: 'Microservices & Ranh Giới Nghiệp Vụ', href: '/docs/chuong-14-microservices' },
        { num: '15', title: 'Kiến Trúc Hướng Sự Kiện (Event-Driven)', href: '/docs/chuong-15-event-driven-architecture' },
        { num: '16', title: 'Data Mesh & Phân Phối Dữ Liệu', href: '/docs/chuong-16-data-mesh' },
      ],
    },
  ];

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white overflow-hidden">
      {/* Dynamic Ambient Glow Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-tr from-indigo-900/30 via-purple-900/20 to-blue-900/10 blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-96 left-1/4 w-96 h-96 bg-blue-600/10 blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-purple-600/10 blur-3xl pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wide backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
              Tài liệu Tiếng Việt Chuyên Sâu cho Senior Dev & System Architect
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
              Learning <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
                Domain-Driven Design
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Kiến trúc hệ thống phức tạp, khoanh vùng ranh giới nghiệp vụ (Bounded Context),
              ngôn ngữ chung (Ubiquitous Language) và chuyển đổi từ Monolith sang Event-Driven Microservices.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <Link
                href="/docs"
                className="group relative inline-flex items-center gap-3 px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 font-semibold text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] transition-all duration-200"
              >
                <BookOpen className="w-5 h-5 text-indigo-200 group-hover:rotate-6 transition-transform" />
                <span>Đọc Sách Ngay</span>
                <ArrowRight className="w-4 h-4 text-indigo-200 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href="https://github.com/tomone2kd000-ux/learning-domain-driven-design"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800/80 font-medium text-slate-200 hover:text-white backdrop-blur-md hover:border-slate-700 transition-all duration-200"
              >
                <GitBranch className="w-5 h-5 text-slate-400" />
                <span>GitHub Repo</span>
              </a>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-800/80 max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
              <div>
                <div className="text-2xl font-bold text-white">16+</div>
                <div className="text-xs text-slate-400">Chương chuyên sâu</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">100%</div>
                <div className="text-xs text-slate-400">Thuật ngữ chuẩn Dev</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">Fumadocs</div>
                <div className="text-xs text-slate-400">Giao diện đọc mượt</div>
              </div>
            </div>
          </div>

          {/* Right Column: Book Cover Presentation */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group max-w-sm sm:max-w-md w-full">
              {/* Glow backdrop around cover */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-30 group-hover:opacity-60 blur-xl transition duration-500" />

              {/* Book Image Container */}
              <div className="relative rounded-2xl bg-slate-900 border border-slate-800 p-3 shadow-2xl overflow-hidden backdrop-blur-xl">
                <Image
                  src="/cover.jpeg"
                  alt="Learning Domain-Driven Design Book Cover"
                  width={800}
                  height={1100}
                  priority
                  className="rounded-xl w-full h-auto object-cover transform group-hover:scale-[1.01] transition-transform duration-300"
                />

                {/* Floating Badge on Cover */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-slate-950/80 backdrop-blur-md border border-slate-800/80 flex items-center justify-between shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                      <BookMarked className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">Bản Dịch Chuẩn Senior</div>
                      <div className="text-xs text-slate-400">Tái bản & Cập nhật 2026</div>
                    </div>
                  </div>
                  <span className="flex h-3 w-3 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="py-16 bg-slate-900/40 border-y border-slate-800/60">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Giá Trị Cốt Lõi Từ Domain-Driven Design
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Giải quyết bài toán mô hình hóa nghiệp vụ phức tạp, triệt tiêu thảm họa "Quả bóng bùn lớn" (Big Ball of Mud).
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900 transition-all duration-200">
              <div className="w-12 h-12 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center mb-5">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Strategic DDD</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Khoanh vùng ranh giới nghiệp vụ (Bounded Context), phát triển ngôn ngữ chung (Ubiquitous Language) và lập bản đồ ranh giới.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-purple-500/50 hover:bg-slate-900 transition-all duration-200">
              <div className="w-12 h-12 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center mb-5">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Tactical DDD</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Nắm vững Value Objects, Entities, Aggregates, Domain Events & Repositories để bảo vệ tính toàn vẹn nghiệp vụ (Invariants).
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-pink-500/50 hover:bg-slate-900 transition-all duration-200">
              <div className="w-12 h-12 rounded-xl bg-pink-600/20 text-pink-400 border border-pink-500/30 flex items-center justify-center mb-5">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Modern Architecture</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Ứng dụng kiến trúc Layered, Ports & Adapters (Hexagonal), CQRS & Event Sourcing mô hình hóa chiều thời gian.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-900 transition-all duration-200">
              <div className="w-12 h-12 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mb-5">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Microservices & EDA</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Tích hợp ranh giới bằng Outbox Pattern, Sagas, Event-Driven Architecture và phân phối dữ liệu với Data Mesh.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter Roadmap Preview */}
      <section className="py-20 container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium mb-3">
            <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
            Lộ Trình Đọc Sách
          </div>
          <h2 className="text-3xl font-bold text-white">Nội Dung Chi Tiết 16 Chương</h2>
          <p className="text-slate-400 text-sm mt-2">
            Được sắp xếp hệ thống từ lý thuyết cốt lõi đến các kỹ thuật triển khai thực tế.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {chapters.map((group, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 transition-colors"
            >
              <div>
                <h3 className="text-xl font-bold text-indigo-300 mb-1">{group.part}</h3>
                <p className="text-xs text-slate-400 mb-6">{group.desc}</p>

                <div className="space-y-3">
                  {group.items.map((item, itemIdx) => (
                    <Link
                      key={itemIdx}
                      href={item.href}
                      className="group flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-indigo-500/40 hover:bg-indigo-950/20 transition-all duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-semibold px-2 py-1 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                          Chương {item.num}
                        </span>
                        <span className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                          {item.title}
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="pb-24 container mx-auto px-4">
        <div className="relative rounded-3xl bg-gradient-to-r from-indigo-900/80 via-purple-900/80 to-slate-900 border border-indigo-500/30 p-8 sm:p-12 text-center overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Sẵn Sàng Nâng Tầm Tư Duy Lập Trình & Thiết Kế Kiến Trúc?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Khám phá toàn bộ nội dung sách bằng giao diện đọc hiện đại, tìm kiếm nhanh và bài học được chuẩn hóa theo chuẩn Senior Developer Việt Nam.
            </p>
            <div>
              <Link
                href="/docs"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-white text-slate-950 font-bold hover:bg-slate-100 hover:scale-105 shadow-xl transition-all duration-200"
              >
                <BookOpen className="w-5 h-5 text-indigo-600" />
                <span>Bắt Đầu Đọc Sách Ngay</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
