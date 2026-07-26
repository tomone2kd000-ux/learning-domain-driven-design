import os
import json

base_dir = r'content/docs'

# Define all chapters and their internal sections
structure = {
    'chuong-01-analyzing-business-domains': {
        'title': 'Chương 1: Analyzing Business Domains',
        'sections': [
            ('index', 'Mở đầu & Tổng quan Chương 1'),
            ('01-what-is-a-business-domain', '1.1. Khái niệm Business Domain'),
            ('02-subdomains-classification', '1.2. Phân loại Subdomains (Core, Supporting, Generic)'),
            ('03-domain-analysis-examples', '1.3. Ví dụ & Phân tích Domain trong Thực tế'),
            ('04-tom-tat', '1.4. Tóm tắt & Bài tập Chương 1')
        ]
    },
    'chuong-02-discovering-domain-knowledge': {
        'title': 'Chương 2: Discovering Domain Knowledge',
        'sections': [
            ('index', 'Mở đầu & Tổng quan Chương 2'),
            ('01-business-people-and-software-engineers', '2.1. Giao tiếp giữa Business Experts và Devs'),
            ('02-ubiquitous-language', '2.2. Xây dựng Ubiquitous Language'),
            ('03-domain-model-and-glossary', '2.3. Domain Model và Từ điển Nghiệp vụ'),
            ('04-tom-tat', '2.4. Tóm tắt & Bài tập Chương 2')
        ]
    },
    'chuong-03-managing-domain-complexity': {
        'title': 'Chương 3: Managing Domain Complexity',
        'sections': [
            ('index', 'Mở đầu & Tổng quan Chương 3'),
            ('01-what-is-a-bounded-context', '3.1. Định nghĩa Bounded Context'),
            ('02-subdomains-vs-bounded-contexts', '3.2. So sánh Subdomains và Bounded Contexts'),
            ('03-boundaries-and-models', '3.3. Ranh giới Mô hình và Phạm vi Nghiệp vụ'),
            ('04-tom-tat', '3.4. Tóm tắt & Bài tập Chương 3')
        ]
    },
    'chuong-04-integrating-bounded-contexts': {
        'title': 'Chương 4: Integrating Bounded Contexts',
        'sections': [
            ('index', 'Mở đầu & Tổng quan Chương 4'),
            ('01-context-map-overview', '4.1. Tổng quan Context Map'),
            ('02-partnership-and-shared-kernel', '4.2. Mẫu tích hợp: Partnership và Shared Kernel'),
            ('03-customer-supplier-patterns', '4.3. Mẫu tích hợp: Customer-Supplier (Conformist, ACL, OHS)'),
            ('04-separate-ways', '4.4. Mẫu tích hợp: Separate Ways'),
            ('05-tom-tat', '4.5. Tóm tắt & Bài tập Chương 4')
        ]
    },
    'chuong-05-implementing-simple-business-logic': {
        'title': 'Chương 5: Implementing Simple Business Logic',
        'sections': [
            ('index', 'Mở đầu & Tổng quan Chương 5'),
            ('01-transaction-script', '5.1. Mô hình Transaction Script'),
            ('02-active-record', '5.2. Mô hình Active Record'),
            ('03-when-to-use-simple-patterns', '5.3. Khi nào nên dùng các mô hình đơn giản'),
            ('04-tom-tat', '5.4. Tóm tắt & Bài tập Chương 5')
        ]
    },
    'chuong-06-tackling-complex-business-logic': {
        'title': 'Chương 6: Tackling Complex Business Logic',
        'sections': [
            ('index', 'Mở đầu & Tổng quan Chương 6'),
            ('01-domain-model-pattern', '6.1. Mô hình Domain Model Pattern'),
            ('02-value-objects-and-entities', '6.2. Value Objects và Entities'),
            ('03-aggregates-and-invariants', '6.3. Aggregates và Bảo vệ Invariants'),
            ('04-repository-pattern', '6.4. Repository Pattern trong DDD'),
            ('05-tom-tat', '6.5. Tóm tắt & Bài tập Chương 6')
        ]
    },
    'chuong-07-modeling-the-dimension-of-time': {
        'title': 'Chương 7: Modeling the Dimension of Time',
        'sections': [
            ('index', 'Mở đầu & Tổng quan Chương 7'),
            ('01-event-sourced-domain-model', '7.1. Khái niệm Event-Sourced Domain Model'),
            ('02-event-sourcing-building-blocks', '7.2. Các thành phần chính (Events, Projection, Snapshot)'),
            ('03-advantages-and-tradeoffs', '7.3. Ưu điểm và Đánh đổi của Event Sourcing'),
            ('04-tom-tat', '7.4. Tóm tắt & Bài tập Chương 7')
        ]
    },
    'chuong-08-architectural-patterns': {
        'title': 'Chương 8: Architectural Patterns',
        'sections': [
            ('index', 'Mở đầu & Tổng quan Chương 8'),
            ('01-layered-architecture', '8.1. Kiến trúc Phân tầng (Layered Architecture)'),
            ('02-ports-and-adapters', '8.2. Kiến trúc Ports & Adapters (Hexagonal Architecture)'),
            ('03-cqrs-pattern', '8.3. Mô hình CQRS (Command Query Responsibility Segregation)'),
            ('04-tom-tat', '8.4. Tóm tắt & Bài tập Chương 8')
        ]
    },
    'chuong-09-communication-patterns': {
        'title': 'Chương 9: Communication Patterns',
        'sections': [
            ('index', 'Mở đầu & Tổng quan Chương 9'),
            ('01-model-translated-events', '9.1. Giao tiếp qua Domain Events và Integration Events'),
            ('02-outbox-pattern', '9.2. Outbox Pattern và Transactional Messaging'),
            ('03-sagas-and-process-managers', '9.3. Sagas và Process Managers'),
            ('04-tom-tat', '9.4. Tóm tắt & Bài tập Chương 9')
        ]
    },
    'chuong-10-design-heuristics': {
        'title': 'Chương 10: Design Heuristics',
        'sections': [
            ('index', 'Mở đầu & Tổng quan Chương 10'),
            ('01-heuristic-rules-of-thumb', '10.1. Nguyên tắc chọn Business Logic Pattern'),
            ('02-architectural-heuristics', '10.2. Nguyên tắc chọn Kiến trúc và Tích hợp'),
            ('03-wolfdesk-case-study-analysis', '10.3. Phân tích Heuristics qua ví dụ WolfDesk'),
            ('04-tom-tat', '10.4. Tóm tắt & Bài tập Chương 10')
        ]
    },
    'chuong-11-evolving-design-decisions': {
        'title': 'Chương 11: Evolving Design Decisions',
        'sections': [
            ('index', 'Mở đầu & Tổng quan Chương 11'),
            ('01-changes-in-domain-complexity', '11.1. Tiến hóa từ Simple sang Complex Domain Model'),
            ('02-context-migration-strategies', '11.2. Chiến lược di chuyển giữa các Bounded Contexts'),
            ('03-legacy-refactoring-patterns', '11.3. Refactoring Codebase theo thời gian'),
            ('04-tom-tat', '11.4. Tóm tắt & Bài tập Chương 11')
        ]
    },
    'chuong-12-eventstorming': {
        'title': 'Chương 12: EventStorming',
        'sections': [
            ('index', 'Mở đầu & Tổng quan Chương 12'),
            ('01-what-is-eventstorming', '12.1. Khái niệm và Mục đích của EventStorming'),
            ('02-eventstorming-steps', '12.2. Các bước tổ chức buổi Workshop EventStorming'),
            ('03-from-eventstorming-to-ddd-models', '12.3. Chuyển đổi kết quả EventStorming sang DDD Artifacts'),
            ('04-tom-tat', '12.4. Tóm tắt & Bài tập Chương 12')
        ]
    },
    'chuong-13-ddd-in-the-real-world': {
        'title': 'Chương 13: Domain-Driven Design in the Real World',
        'sections': [
            ('index', 'Mở đầu & Tổng quan Chương 13'),
            ('01-brownfield-projects-challenges', '13.1. Áp dụng DDD vào Hệ thống Cũ (Brownfield Projects)'),
            ('02-strangler-fig-pattern', '13.2. Strangler Fig Pattern và Chuyển đổi Từng phần'),
            ('03-organizational-and-team-aspects', '13.3. Yếu tố con người và văn hóa Team khi triển khai DDD'),
            ('04-tom-tat', '13.4. Tóm tắt & Bài tập Chương 13')
        ]
    },
    'chuong-14-microservices': {
        'title': 'Chương 14: Microservices',
        'sections': [
            ('index', 'Mở đầu & Tổng quan Chương 14'),
            ('01-microservices-and-ddd-relationship', '14.1. Mối quan hệ giữa Microservices và Bounded Contexts'),
            ('02-microservices-boundaries', '14.2. Xác định Ranh giới Microservice chuẩn xác'),
            ('03-common-pitfalls', '14.3. Các sai lầm phổ biến khi chia Microservices quá nhỏ'),
            ('04-tom-tat', '14.4. Tóm tắt & Bài tập Chương 14')
        ]
    },
    'chuong-15-event-driven-architecture': {
        'title': 'Chương 15: Event-Driven Architecture',
        'sections': [
            ('index', 'Mở đầu & Tổng quan Chương 15'),
            ('01-eda-foundations', '15.1. Nền tảng của Event-Driven Architecture (EDA)'),
            ('02-types-of-events', '15.2. Phân loại Events: Event Notification vs Event-Carried State Transfer'),
            ('03-eda-design-heuristics', '15.3. Các nguyên tắc thiết kế hệ thống EDA an toàn'),
            ('04-tom-tat', '15.4. Tóm tắt & Bài tập Chương 15')
        ]
    },
    'chuong-16-data-mesh': {
        'title': 'Chương 16: Data Mesh',
        'sections': [
            ('index', 'Mở đầu & Tổng quan Chương 16'),
            ('01-analytical-vs-transactional-data', '16.1. Analytical Data vs Transactional Data'),
            ('02-data-warehouse-and-data-lake-limitations', '16.2. Giới hạn của Data Warehouse và Data Lake'),
            ('03-data-mesh-principles', '16.3. Khái niệm Data Mesh & Data as a Product'),
            ('04-tom-tat', '16.4. Tóm tắt & Bài tập Chương 16')
        ]
    },
    'phu-luc-a-case-study': {
        'title': 'Phụ Lục A: Applying DDD Case Study',
        'sections': [
            ('index', 'Giới thiệu Case Study Thực tế'),
            ('01-case-study-analysis', 'A.1. Phân tích Case Study áp dụng DDD')
        ]
    },
    'phu-luc-b-answers': {
        'title': 'Phụ Lục B: Answers to Exercise Questions',
        'sections': [
            ('index', 'Đáp án bài tập các chương'),
            ('01-answers-part-1-to-4', 'B.1. Đáp án và giải thích chi tiết các câu hỏi ôn tập')
        ]
    }
}

# Create root meta.json
root_meta = {
    'title': 'Learning Domain-Driven Design',
    'pages': ['index'] + list(structure.keys())
}

with open(os.path.join(base_dir, 'meta.json'), 'w', encoding='utf-8') as f:
    json.dump(root_meta, f, ensure_ascii=False, indent=2)

print('Root meta.json created successfully.')

# Create chapter directories and files
for folder, data in structure.items():
    ch_path = os.path.join(base_dir, folder)
    os.makedirs(ch_path, exist_ok=True)
    
    # Create chapter meta.json
    pages = [s[0] for s in data['sections']]
    ch_meta = {
        'title': data['title'],
        'pages': pages
    }
    with open(os.path.join(ch_path, 'meta.json'), 'w', encoding='utf-8') as f:
        json.dump(ch_meta, f, ensure_ascii=False, indent=2)
        
    # Create section mdx files
    for slug, sec_title in data['sections']:
        mdx_file = os.path.join(ch_path, f'{slug}.mdx')
        mdx_content = f'''---
title: "{sec_title}"
description: "Nội dung bài học thuộc {data['title']}"
---

import {{ Callout }} from "fumadocs-ui/components/callout";

<Callout title="Tổng quan bài học" type="info">
  **{sec_title}** — Đang được phân tách và biên soạn nội dung từ bản thảo gốc `Learning Domain-Driven Design`.
</Callout>

## I. Giới Thiệu Chủ Đề

Nội dung chi tiết của phần **{sec_title}** sẽ được biên soạn theo đúng quy chuẩn Senior Developer và cấu trúc Fumadocs MDX.

<details>
<summary><b>🔍 Chi tiết phân tích sâu (Bấm để xem)</b></summary>

Phần nội dung phân tích chuyên sâu, ví dụ code hoặc hình ảnh minh họa sẽ được đóng gói tại đây.

</details>
'''
        with open(mdx_file, 'w', encoding='utf-8') as f:
            f.write(mdx_content)

print(f'Successfully created {len(structure)} chapter directories and all section files!')
