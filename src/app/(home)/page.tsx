import Image from 'next/image';
import Link from 'next/link';
import {
  BookOpen,
  ArrowRight,
  GitBranch,
  Layers,
  Cpu,
  Zap,
  Code2,
  BookMarked,
  Check,
  Sparkles,
} from 'lucide-react';

export default function HomePage() {
  const chapters = [
    {
      part: 'Phần I: DDD Chiến Lược (Strategic DDD)',
      desc: 'Khoanh vùng ranh giới nghiệp vụ & ngôn ngữ thống nhất.',
      items: [
        { num: '01', title: 'Domain-Driven Design Là Gì?', href: '/docs/chuong-01-domain-driven-design-la-gi' },
        { num: '02', title: 'Khám Phá Ngôn Ngữ Thống Nhất', href: '/docs/chuong-02-kham-pha-ngon-ngu-chung' },
        { num: '03', title: 'Quản Lý Ranh Giới Nghiệp Vụ', href: '/docs/chuong-03-quan-ly-ranh-gioi-nghiep-vu' },
        { num: '04', title: 'Tích Hợp Ranh Giới Nghiệp Vụ', href: '/docs/chuong-04-tich-hop-ranh-gioi-nghiep-vu' },
      ],
    },
    {
      part: 'Phần II: DDD Kỹ Thuật (Tactical DDD)',
      desc: 'Mẫu kịch bản, Domain Model, Event Sourcing & Aggregates.',
      items: [
        { num: '05', title: 'Thực Thi Logic Nghiệp Vụ Đơn Giản', href: '/docs/chuong-05-implementing-simple-business-logic' },
        { num: '06', title: 'Xử Lý Logic Nghiệp Vụ Phức Tạp', href: '/docs/chuong-06-tackling-complex-business-logic' },
        { num: '07', title: 'Mô Hình Hóa Chiều Thời Gian (Event Sourcing)', href: '/docs/chuong-07-modeling-the-dimension-of-time' },
      ],
    },
    {
      part: 'Phần III: Mẫu Kiến Trúc & Giao Tiếp',
      desc: 'CQRS, Hexagonal Architecture, Outbox Pattern & Sagas.',
      items: [
        { num: '08', title: 'Các Mẫu Kiến Trúc (Layered, Ports & Adapters, CQRS)', href: '/docs/chuong-08-architectural-patterns' },
        { num: '09', title: 'Mẫu Giao Tiếp (Outbox Pattern, Sagas)', href: '/docs/chuong-09-communication-patterns' },
        { num: '10', title: 'Quy Tắc Kinh Nghiệm Thiết Kế (Design Heuristics)', href: '/docs/chuong-10-design-heuristics' },
        { num: '11', title: 'Tự Do Hóa & Tiên Hoá Quyết Định Thiết Kế', href: '/docs/chuong-11-evolving-design-decisions' },
      ],
    },
    {
      part: 'Phần IV: DDD Trong Môi Trường Thực Tế',
      desc: 'EventStorming, Microservices, Event-Driven & Data Mesh.',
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
    <div className="min-h-screen bg-white text-zinc-900 selection:bg-zinc-900 selection:text-white font-sans antialiased">
      {/* Top Subtle Border / Status Bar */}
      <div className="border-b border-zinc-100 py-2.5 px-4 bg-zinc-50/50 text-center text-xs text-zinc-600">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-zinc-900" />
          Thiết kế Light Minimalist tinh tế (lấy cảm hứng từ Scira.ai)
        </span>
      </div>

      {/* Main Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="grid md:grid-cols-12 gap-10 items-center">
          {/* Left Hero Column */}
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-200 bg-zinc-50 text-zinc-700 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Tài liệu Tiếng Việt Chuyên Sâu cho Senior Dev
            </div>

            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-900 leading-[1.15]">
              Learning <br />
              <span className="text-zinc-900 font-bold">Domain-Driven Design</span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 font-normal leading-relaxed max-w-xl">
              Hướng dẫn toàn diện về kiến trúc phần mềm, Bounded Context, Ubiquitous Language và chuyển đổi từ Monolith sang Event-Driven Microservices.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-medium transition-all shadow-sm"
              >
                <BookOpen className="w-4 h-4" />
                <span>Đọc Sách Ngay</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <a
                href="https://github.com/tomone2kd000-ux/learning-domain-driven-design"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 hover:text-zinc-900 text-sm font-medium transition-all"
              >
                <GitBranch className="w-4 h-4 text-zinc-500" />
                <span>GitHub</span>
              </a>
            </div>

            {/* Key Features Quick List */}
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 pt-6 border-t border-zinc-100 text-xs text-zinc-600">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-zinc-900" />
                <span>Dịch chuẩn Senior Dev</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-zinc-900" />
                <span>16 Chương + Phụ Lục</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-zinc-900" />
                <span>Nền tảng Fumadocs mượt</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-zinc-900" />
                <span>Miễn phí 100%</span>
              </div>
            </div>
          </div>

          {/* Right Hero Column: Clean Minimal Book Cover */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative max-w-xs sm:max-w-sm w-full p-2 bg-white rounded-2xl border border-zinc-200 shadow-xl shadow-zinc-200/50">
              <div className="relative overflow-hidden rounded-xl bg-zinc-50">
                <Image
                  src="/cover.jpeg"
                  alt="Learning Domain-Driven Design Book Cover"
                  width={600}
                  height={800}
                  priority
                  className="rounded-xl w-full h-auto object-cover"
                />
              </div>

              <div className="mt-3 px-2 py-1.5 flex items-center justify-between text-xs text-zinc-500">
                <span className="font-medium text-zinc-700">Tác giả: Vlad Khononov</span>
                <span className="px-2 py-0.5 rounded bg-zinc-100 text-zinc-600 font-mono text-[10px]">Vietnamese Edition</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Feature Section */}
      <section className="border-t border-zinc-100 bg-zinc-50/50 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-10 max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
              Nội Dung Cốt Lõi
            </h2>
            <p className="text-sm text-zinc-500 mt-1">
              Phân tách tư duy từ chiến lược nghiệp vụ tới kỹ thuật lập trình thực tế.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-xl bg-white border border-zinc-200/80 shadow-xs hover:border-zinc-300 transition-colors">
              <Layers className="w-5 h-5 text-zinc-900 mb-3" />
              <h3 className="text-sm font-semibold text-zinc-900 mb-1">Strategic DDD</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Bounded Context, Ubiquitous Language & Context Mapping.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-zinc-200/80 shadow-xs hover:border-zinc-300 transition-colors">
              <Code2 className="w-5 h-5 text-zinc-900 mb-3" />
              <h3 className="text-sm font-semibold text-zinc-900 mb-1">Tactical DDD</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Entities, Value Objects, Aggregates & Repositories.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-zinc-200/80 shadow-xs hover:border-zinc-300 transition-colors">
              <Cpu className="w-5 h-5 text-zinc-900 mb-3" />
              <h3 className="text-sm font-semibold text-zinc-900 mb-1">Architectures</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Hexagonal Ports & Adapters, CQRS & Event Sourcing.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-zinc-200/80 shadow-xs hover:border-zinc-300 transition-colors">
              <Zap className="w-5 h-5 text-zinc-900 mb-3" />
              <h3 className="text-sm font-semibold text-zinc-900 mb-1">Microservices</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Event-Driven Architecture, Outbox Pattern & Data Mesh.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter Roadmap List (Scira Minimalist Style) */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="mb-10">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
            Danh Mục 16 Chương
          </h2>
          <p className="text-sm text-zinc-500 mt-1">
            Chọn chương bạn muốn học để truy cập trực tiếp bài viết.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {chapters.map((group, idx) => (
            <div key={idx} className="p-5 rounded-xl border border-zinc-200 bg-white">
              <h3 className="text-base font-semibold text-zinc-900 mb-1">{group.part}</h3>
              <p className="text-xs text-zinc-500 mb-4">{group.desc}</p>

              <div className="space-y-2">
                {group.items.map((item, itemIdx) => (
                  <Link
                    key={itemIdx}
                    href={item.href}
                    className="group flex items-center justify-between p-2.5 rounded-lg bg-zinc-50 hover:bg-zinc-100 border border-zinc-100 transition-all text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] text-zinc-400 font-medium">
                        {item.num}
                      </span>
                      <span className="font-medium text-zinc-800 group-hover:text-zinc-900">
                        {item.title}
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-0.5 transition-all" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-zinc-100 py-10 bg-zinc-50/50 text-center text-xs text-zinc-500">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            Learning Domain-Driven Design (Vietnamese Edition)
          </div>
          <div className="flex items-center gap-4">
            <Link href="/docs" className="hover:text-zinc-900 transition-colors">
              Đọc Sách
            </Link>
            <a
              href="https://github.com/tomone2kd000-ux/learning-domain-driven-design"
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-900 transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
