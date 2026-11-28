import type { Locale } from "./translations";

export interface LegalContent {
  privacy: {
    metaTitle: string;
    metaDesc: string;
    badge: string;
    title: string;
    effectiveDate: string;
    backLink: string;
    homeLink: string;
    termsLink: string;
    sections: {
      title: string;
      content: string[];
      list?: string[];
      highlight?: {
        title: string;
        body: string;
      };
      cards?: {
        title: string;
        desc: string;
      }[];
    }[];
  };
  terms: {
    metaTitle: string;
    metaDesc: string;
    badge: string;
    title: string;
    effectiveDate: string;
    backLink: string;
    homeLink: string;
    privacyLink: string;
    sections: {
      title: string;
      content: string[];
      list?: string[];
      callout?: {
        title: string;
        body: string;
      };
    }[];
  };
}

export const legalTranslations: Record<Locale, LegalContent> = {
  en: {
    privacy: {
      metaTitle: "Privacy Policy — Kiroku",
      metaDesc: "Privacy Policy for Kiroku, the minimalist living documentation library and writing platform. Learn how we collect, use, and protect your data.",
      badge: "Privacy & Data Protection",
      title: "Privacy Policy",
      effectiveDate: "Effective Date: September 6, 2026",
      backLink: "Back to Kiroku",
      homeLink: "Home",
      termsLink: "Terms of Service",
      sections: [
        {
          title: "1. Overview & Core Philosophy",
          content: [
            "Welcome to Kiroku (\"we\", \"our\", or \"us\"), accessible at https://kiroku.xyz, created and operated by Ullas Kunder (ullaskunder.com).",
            "Kiroku is a serene, high-speed living documentation library and writing environment. We believe that your thoughts, notes, and documentation belong strictly to you. We are committed to transparency, minimal data collection, and robust user privacy.",
          ],
        },
        {
          title: "2. Information We Collect",
          content: [
            "We only collect information strictly necessary to provide, authenticate, and maintain your workspace:",
          ],
          list: [
            "Account & Authentication: When you register or sign in, authentication is securely managed by Clerk (clerk.com). We collect your email address, name, and account identifier. We never see or store your raw passwords.",
            "Documents & Workspace Content: We store and synchronize the books, chapters, pages, markdown text, code blocks, diagrams, and revision histories that you choose to sync.",
            "Technical & Diagnostic Data: Standard technical logs including browser type, operating system, IP address, and crash logs to maintain service reliability.",
            "Information We DO NOT Collect: We do not collect phone numbers, physical addresses, biometric identifiers, or government-issued IDs.",
          ],
        },
        {
          title: "3. Authentication & Account Security (Clerk)",
          content: [
            "Kiroku uses Clerk (clerk.com), an industry-leading authentication and user management platform, to provide secure, encrypted sign-in and session management. When you authenticate, your credentials and sessions are handled directly and securely through Clerk's SOC 2 Type II compliant infrastructure.",
          ],
          highlight: {
            title: "Secure Authentication & Data Privacy",
            body: "We do not sell, rent, or trade your account information to third parties, advertisers, or data brokers, and your private documents are never used to train generalized AI/ML models.",
          },
          list: [
            "Authentication sessions, passwordless codes, and tokens are encrypted end-to-end via Clerk.",
            "We do not sell, rent, or trade user identity data to advertisers or data brokers.",
            "You can manage, update, or revoke active sessions anytime in your account settings.",
          ],
        },
        {
          title: "4. How We Use Your Information",
          content: [
            "We process your information exclusively for the following purposes:",
          ],
          list: [
            "To provide, operate, and maintain your distraction-free documentation workspace.",
            "To authenticate your identity and protect against unauthorized access.",
            "To save, sync, and restore your documents across your connected devices.",
            "To manage optional subscription tiers (Plus) and feature entitlements.",
            "To respond to support requests and deliver critical operational notices.",
          ],
        },
        {
          title: "5. Data Storage, Retention & Security",
          content: [
            "We implement industry-standard encryption (HTTPS/TLS in transit and secure database access controls) to safeguard your data.",
            "Data Retention: We retain your personal data and documents for as long as your account remains active. When you delete a page or document, it is immediately removed from your workspace or moved to your trash archive.",
          ],
        },
        {
          title: "6. Your Rights & Data Deletion Process",
          content: [
            "Regardless of your location (including rights under GDPR, CCPA, and global privacy standards), you have full control over your personal data:",
          ],
          cards: [
            {
              title: "Access & Export",
              desc: "Export your documents, markdown files, and workspace archives locally at any time.",
            },
            {
              title: "Account & Data Deletion",
              desc: "Request full deletion of your account, profile, and cloud workspace data within 30 days.",
            },
          ],
        },
        {
          title: "7. Third-Party Service Providers",
          content: [
            "We utilize trusted third-party cloud infrastructure providers bound by strict data protection agreements: Cloud hosting infrastructure, Turso / LibSQL database, and Clerk (authentication & session management).",
          ],
        },
        {
          title: "8. Children's Privacy",
          content: [
            "Kiroku is not directed at children under the age of 13 (or under 16 where applicable by local law), and we do not knowingly collect personal information from children.",
          ],
        },
        {
          title: "9. Changes to This Privacy Policy",
          content: [
            "We may update this Privacy Policy periodically. Any modifications will be posted on this page with an updated Effective Date.",
          ],
        },
        {
          title: "10. Contact Information",
          content: [
            "If you have any questions or privacy inquiries regarding this Privacy Policy or your personal data, please contact support@kiroku.xyz or visit ullaskunder.com/contact.",
          ],
        },
      ],
    },
    terms: {
      metaTitle: "Terms of Service — Kiroku",
      metaDesc: "Terms of Service for Kiroku, the minimalist living documentation library and writing platform. Review terms governing usage, account security, and intellectual property.",
      badge: "Legal Agreement",
      title: "Terms of Service",
      effectiveDate: "Effective Date: September 6, 2026",
      backLink: "Back to Kiroku",
      homeLink: "Home",
      privacyLink: "Privacy Policy",
      sections: [
        {
          title: "1. Acceptance of Terms",
          content: [
            "These Terms of Service constitute a legally binding agreement between you (\"User\", \"you\") and Ullas Kunder (\"Developer\", \"we\", \"us\"), governing your access to and use of the Kiroku application, website (https://kiroku.xyz), and related sync services.",
            "By accessing, creating an account on, or using Kiroku, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy.",
          ],
        },
        {
          title: "2. Eligibility & Account Security",
          content: [
            "You must be at least 13 years of age to use Kiroku. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.",
          ],
        },
        {
          title: "3. User Content & Intellectual Property Ownership",
          content: [
            "You own 100% of your content. All documents, notes, books, chapters, pages, code snippets, diagrams, markdown text, and files you create, upload, or import to Kiroku remain your sole and exclusive property. We claim zero ownership over your intellectual property.",
            "Limited License: By using Kiroku, you grant us only the limited, revocable license to host, store, and synchronize your content solely as required to provide the Service to you. We do not use your private content to train AI models.",
          ],
          callout: {
            title: "You Own 100% of Your Content",
            body: "All notes and files remain your exclusive property. We claim zero ownership and never sell your content.",
          },
        },
        {
          title: "4. Acceptable Use Policy",
          content: [
            "You agree not to misuse the Service. Specifically, you agree not to use Kiroku for unlawful purposes, transmit malware, reverse-engineer the system, engage in abusive automated scraping, or infringe upon third-party rights.",
          ],
        },
        {
          title: "5. Subscriptions, Pricing & Entitlements",
          content: [
            "Kiroku offers free workspace capabilities alongside optional paid feature tiers (\"Plus\") offering expanded storage, unlimited pages, curated themes, PDF exports, and on-demand cloud synchronization.",
            "You may cancel your subscription at any time. Your access to paid features will continue through the end of your current billing period.",
          ],
        },
        {
          title: "6. Disclaimer of Warranties & Limitation of Liability",
          content: [
            "THE SERVICE IS PROVIDED ON AN \"AS IS\" AND \"AS AVAILABLE\" BASIS WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED.",
            "TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT SHALL ULLAS KUNDER OR KIROKU BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES, OR LOSS OF DATA ARISING FROM YOUR USE OF THE SERVICE.",
          ],
        },
        {
          title: "7. Termination & Governing Law",
          content: [
            "You are free to stop using Kiroku at any time. These Terms shall be governed by applicable laws. Any disputes shall be resolved through good-faith informal negotiations.",
          ],
        },
        {
          title: "8. Contact Information",
          content: [
            "For questions, clarifications, or notices regarding these Terms of Service, please reach out via support@kiroku.xyz or visit ullaskunder.com/contact.",
          ],
        },
      ],
    },
  },
  ja: {
    privacy: {
      metaTitle: "プライバシーポリシー — Kiroku",
      metaDesc: "ミニマルな思考・執筆ワークスペース「Kiroku」のプライバシーポリシー。データの収集、利用、安全管理について説明します。",
      badge: "プライバシーとデータ保護",
      title: "プライバシーポリシー",
      effectiveDate: "発効日: 2026年9月6日",
      backLink: "Kiroku トップに戻る",
      homeLink: "ホーム",
      termsLink: "利用規約",
      sections: [
        {
          title: "1. 概要と基本理念",
          content: [
            "Kiroku（以下「当サービス」「当社」）へようこそ。当サービスは https://kiroku.xyz にて提供され、Ullas Kunder（ullaskunder.com）によって開発・運営されています。",
            "Kiroku は、静かで高速な思考・執筆環境を提供します。私たちは、お客様の思考、ノート、ドキュメントはお客様自身にのみ帰属すべきものであると信じています。透明性の確保、必要最小限のデータ収集、そして堅牢なプライバシー保護をお約束します。",
          ],
        },
        {
          title: "2. 収集する情報",
          content: [
            "当サービスでは、ワークスペースの提供、認証、保守に厳格に必要な情報のみを収集します：",
          ],
          list: [
            "アカウントおよび認証情報: 登録またはサインイン時の認証は、業界標準の Clerk (clerk.com) により安全に管理されます。お名前、メールアドレス、アカウント識別子を取得しますが、生のパスワードを当方が閲覧または保管することはありません。",
            "ドキュメントおよびワークスペース内容: 複数端末間での同期とバックアップを選択された場合のみ、ノート、ブック、Markdownテキスト、数式、図表、改訂履歴を保存します。",
            "技術・診断データ: サービスの安定性とセキュリティを保つため、ブラウザ種類、OS、IPアドレス、エラーログ等の標準的な技術情報を記録する場合があります。",
            "収集しない情報: 電話番号、住所、生体認証データ、政府発行の身分証明書番号等は一切収集しません。",
          ],
        },
        {
          title: "3. 認証とアカウント管理（Clerk）",
          content: [
            "Kiroku では、業界標準の安全な認証およびセッション管理プラットフォームである Clerk (clerk.com) を導入しています。認証時、お客様の認証情報およびセッションは SOC 2 Type II に準拠した Clerk の強固なインフラストラクチャを通じて安全に処理されます。",
          ],
          highlight: {
            title: "安全な認証とデータプライバシーの保護",
            body: "お客様の認証情報やアカウントデータを第三者や広告主に売却・提供することは一切ありません。また、お客様のプライベートなノートを AI/ML モデルの学習に使用することもありません。",
          },
          list: [
            "認証セッションやワンタイムコードは Clerk によりエンドツーエンドで暗号化されます。",
            "ユーザーの身元情報やデータを広告主やデータブローカーに売却・取引することはありません。",
            "アカウント設定からいつでもアクティブなセッションを確認・管理・終了できます。",
          ],
        },
        {
          title: "4. 情報の利用目的",
          content: [
            "収集した情報は、以下の目的にのみ使用されます：",
          ],
          list: [
            "集中できる静かな執筆・ドキュメントワークスペースの提供と維持。",
            "不正アクセスの防止および本人確認。",
            "お客様の端末間でのノートの安全な同期とバックアップ。",
            "有料プラン（Plus）および機能利用権の管理。",
            "サポートへの返答および重要なお知らせの送信。",
          ],
        },
        {
          title: "5. データの保管・保持期間・セキュリティ",
          content: [
            "通信時の HTTPS/TLS 暗号化や安全なアクセス制御など、業界標準のセキュリティ対策を実施してお客様のデータを保護しています。",
            "データの保持: お客様のアカウントが有効である限りデータを保持します。ページやノートを削除した場合、ワークスペースから即時削除またはゴミ箱アーカイブへ移動されます。",
          ],
        },
        {
          title: "6. お客様の権利とデータ削除手順",
          content: [
            "お客様のお住まいの地域に関わらず（GDPR、CCPA等のプライバシー法に準拠）、ご自身のデータに対する完全な管理権を有しています：",
          ],
          cards: [
            {
              title: "アクセスと書き出し",
              desc: "Markdown ファイルやワークスペース全体のデータをいつでもローカルに書き出せます。",
            },
            {
              title: "アカウントとデータの完全削除",
              desc: "アカウントおよびクラウド上のすべてのデータの完全削除をいつでも請求できます（30日以内に処理）。",
            },
          ],
        },
        {
          title: "7. 第三者サービス提供者",
          content: [
            "サービス運用のため、厳格なデータ保護契約を結んだ信頼できるクラウド事業者（ホスティング、Turso / LibSQL データベース、Clerk 認証サービス）を利用しています。",
          ],
        },
        {
          title: "8. お子様のプライバシー",
          content: [
            "Kiroku は 13 歳未満のお子様を対象としておらず、意図的にお子様の個人情報を収集することはありません。",
          ],
        },
        {
          title: "9. プライバシーポリシーの改定",
          content: [
            "機能拡張や法令改正に伴い、本ポリシーを改定する場合があります。改定内容は本ページに最新の発効日とともに掲載されます。",
          ],
        },
        {
          title: "10. お問い合わせ先",
          content: [
            "個人情報や本ポリシーに関するご質問・ご要望は、support@kiroku.xyz または ullaskunder.com/contact までご連絡ください。",
          ],
        },
      ],
    },
    terms: {
      metaTitle: "利用規約 — Kiroku",
      metaDesc: "ミニマルな思考・執筆ワークスペース「Kiroku」の利用規約。ご利用条件、知的財産権、アカウントの取り扱いについて定めています。",
      badge: "法的合意",
      title: "利用規約",
      effectiveDate: "発効日: 2026年9月6日",
      backLink: "Kiroku トップに戻る",
      homeLink: "ホーム",
      privacyLink: "プライバシーポリシー",
      sections: [
        {
          title: "1. 規約への同意",
          content: [
            "本利用規約（以下「本規約」）は、お客様（以下「ユーザー」）と Ullas Kunder（以下「開発者」「当方」）との間で、Kiroku アプリケーションおよびウェブサイト（https://kiroku.xyz）の利用条件を定めるものです。",
            "Kiroku にアクセス、アカウント作成、またはご利用いただくことで、お客様は本規約およびプライバシーポリシーに同意したものとみなされます。",
          ],
        },
        {
          title: "2. 利用資格およびアカウント管理",
          content: [
            "当サービスのご利用には 13 歳以上である必要があります。ユーザーは自己のアカウント認証情報を適切に管理する責任を負い、アカウントを通じて行われたすべての行為について責任を負うものとします。",
          ],
        },
        {
          title: "3. ユーザーコンテンツの権利と知的財産権",
          content: [
            "お客様のコンテンツはお客様に 100% 帰属します。Kiroku で作成、保存、またはインポートしたすべてのノート、数式、コード、図表、テキストはお客様固有の財産です。当方が所有権を主張することは一切ありません。",
            "限定的ライセンス: 当サービスを正常に提供・同期するために必要な範囲内でのみ、データ保管・転送を行う限定的ライセンスを当方に許諾するものとします。お客様の私的なコンテンツを AI の学習データに使用することはありません。",
          ],
          callout: {
            title: "コンテンツの完全な所有権",
            body: "作成されたすべてのノートの著作権はお客様に留保されます。当方が所有権を主張したり第三者に売却することはありません。",
          },
        },
        {
          title: "4. 禁止事項",
          content: [
            "ユーザーは、違法行為、不正アクセス、マルウェアの送信、システムの解析・リバースエンジニアリング、過剰な負荷をかけるスクレイピング、第三者の権利侵害等の行為を行ってはなりません。",
          ],
        },
        {
          title: "5. サブスクリプションと料金",
          content: [
            "Kiroku は無料プランのほか、拡張クラウドストレージや高機能を提供する有料プラン（Plus）を提供しています。",
            "有料プランはいつでも解約可能です。解約後も、すでにお支払い済みの請求期間満了まで引き続き有料機能をご利用いただけます。",
          ],
        },
        {
          title: "6. 免責事項および責任の制限",
          content: [
            "当サービスは「現状有姿（AS IS）」かつ「提供可能な範囲」で提供され、明示・黙示を問わずいかなる保証も行いません。",
            "法律で許容される最大限の範囲において、当サービスの使用または使用不能から生じるいかなる損害についても、開発者は責任を負わないものとします。",
          ],
        },
        {
          title: "7. 規約の変更および準拠法",
          content: [
            "当方は必要に応じて本規約を変更する権利を有します。本規約に関する紛争が生じた場合は、誠実な協議によって解決を図るものとします。",
          ],
        },
        {
          title: "8. お問い合わせ窓口",
          content: [
            "本利用規約に関するご質問は、support@kiroku.xyz または ullaskunder.com/contact までお問い合わせください。",
          ],
        },
      ],
    },
  },
  zh: {
    privacy: {
      metaTitle: "隐私政策 — Kiroku",
      metaDesc: "极简数字知识库与写作空间 Kiroku 的隐私政策。了解我们如何收集、使用和保护您的个人数据与笔记内容。",
      badge: "隐私与数据合规",
      title: "隐私政策",
      effectiveDate: "生效日期：2026年9月6日",
      backLink: "返回 Kiroku 首页",
      homeLink: "首页",
      termsLink: "服务条款",
      sections: [
        {
          title: "1. 概述与核心准则",
          content: [
            "欢迎使用 Kiroku（以下简称“我们”或“本服务”），网站访问地址为 https://kiroku.xyz，由开发者 Ullas Kunder（ullaskunder.com）创建与运营。",
            "Kiroku 是一个宁静、高速的知识库与 Markdown 写作空间。我们坚信您的思想、笔记和文档完全属于您自己。我们致力于保持透明、最小化数据收集并提供严格的隐私保障。",
          ],
        },
        {
          title: "2. 我们收集的信息",
          content: [
            "我们仅收集提供工作区服务、身份验证及运维保障所必需的信息：",
          ],
          list: [
            "账户与身份凭证：注册与登录认证由业界领先的 Clerk (clerk.com) 安全托管。我们收集您的姓名、电子邮箱及账户唯一标识符，绝不接触或明文存储您的密码。",
            "文档与工作区内容：仅当您选择云端同步时，我们会存储并同步您创建的笔记本、页面、Markdown 文本、数学公式、图表及历史版本。",
            "技术与诊断日志：用于系统可靠性与安全的标准网络日志（浏览器类型、操作系统、IP 地址、故障崩溃报告）。",
            "我们决不收集的信息：我们绝不收集电话号码、家庭地址、生物识别信息或政府身份证件。",
          ],
        },
        {
          title: "3. 身份认证与账户安全（Clerk）",
          content: [
            "Kiroku 采用行业领先的认证与用户管理平台 Clerk (clerk.com) 提供安全加密的登录与会话服务。当您进行身份验证时，凭据和会话将通过符合 SOC 2 Type II 国际合规标准的 Clerk 基础设施安全处理。",
          ],
          highlight: {
            title: "高标准安全认证与数据隐私",
            body: "我们绝不向第三方机构或广告商出售、出租您的身份数据，您的私密笔记与工作区内容也绝不会用于训练公开通用 AI/ML 模型。",
          },
          list: [
            "登录凭证、验证码与会话令牌通过 Clerk 实施端到端加密保护。",
            "绝不向广告商或数据代理商出售用户身份信息。",
            "您可以随时在账户设置中心查看、管理或注销已授权的登录设备。",
          ],
        },
        {
          title: "4. 信息的使用目的",
          content: [
            "我们处理信息的唯一目的包括：",
          ],
          list: [
            "提供并维护免受干扰的纯粹写作环境。",
            "验证您的身份，防范未授权访问。",
            "在您授权的多台设备之间实时同步与备份数据。",
            "管理可选的高级付费订阅权益（Plus）。",
            "响应您的技术咨询与发送重要安全运维通知。",
          ],
        },
        {
          title: "5. 数据存储、安全与保留期限",
          content: [
            "我们采用全站 HTTPS/TLS 传输加密与严格的数据库访问控制等业界安全规范来保护您的数据。",
            "数据保留：只要您的账户处于有效状态，我们将持续保留您的数据。当您删除页面或笔记本时，内容将立即从生产空间移除或移至回收站。",
          ],
        },
        {
          title: "6. 您的权利与数据完全删除",
          content: [
            "无论您身处何地（包括 GDPR、CCPA 等全球法规保障），您对自身数据享有绝对控制权：",
          ],
          cards: [
            {
              title: "随心导出",
              desc: "可随时将所有笔记与 Markdown 档案一键导出至本地设备保存。",
            },
            {
              title: "彻底注销与抹除",
              desc: "可随时申请彻底注销账户并永久删除云端全部工作区数据（30天内完成）。",
            },
          ],
        },
        {
          title: "7. 第三方基础设施",
          content: [
            "为确保极速与安全，我们依托签订严格数据协议的优质服务商：合规云基础设施托管、Turso / LibSQL 数据库以及 Clerk 认证与会话管理服务。",
          ],
        },
        {
          title: "8. 未成年人隐私",
          content: [
            "Kiroku 不面向 13 岁以下未成年人，亦不会故意收集该群体的个人信息。",
          ],
        },
        {
          title: "9. 政策更新",
          content: [
            "本隐私政策可能会随着产品改进或法规要求进行修订，最新版本均会公布于本页面并注明生效日期。",
          ],
        },
        {
          title: "10. 联系方式",
          content: [
            "如有任何隐私相关疑问，请发送邮件至 support@kiroku.xyz 或通过 ullaskunder.com/contact 与我们取得联系。",
          ],
        },
      ],
    },
    terms: {
      metaTitle: "服务条款 — Kiroku",
      metaDesc: "极简数字知识库与写作空间 Kiroku 的服务条款。了解使用规范、知识产权归属及账户安全条款。",
      badge: "法律协议",
      title: "服务条款",
      effectiveDate: "生效日期：2026年9月6日",
      backLink: "返回 Kiroku 首页",
      homeLink: "首页",
      privacyLink: "隐私政策",
      sections: [
        {
          title: "1. 接受条款",
          content: [
            "本服务条款（简称“条款”）是您（“用户”）与 Ullas Kunder（“开发者”、“我们”）之间就访问与使用 Kiroku 应用程序及网站（https://kiroku.xyz）所达成的具有法律约束力的协议。",
            "访问、注册或使用 Kiroku，即表示您已阅读、理解并同意接受本条款及《隐私政策》的约束。",
          ],
        },
        {
          title: "2. 使用资格与账户安全",
          content: [
            "您必须年满 13 周岁方可使用本服务。您有责任妥善保管账户登录凭据，并对您账户下的所有操作承担全部责任。",
          ],
        },
        {
          title: "3. 用户内容与知识产权归属",
          content: [
            "您拥有内容的 100% 完整所有权。在 Kiroku 中创建、上传或保存的任何笔记、书籍、Markdown 文本、数学公式或文件，均属于您的专属知识产权。我们绝不对您的内容主张所有权。",
            "有限授权：您仅授予我们为向您提供存储、格式排版及跨设备同步所必需的有限使用许可。我们绝不将您的内容用于训练公开人工智能模型。",
          ],
          callout: {
            title: "您拥有内容的全部所有权",
            body: "所有笔记和文档均为您的独占财产，我们绝不宣称所有权，亦绝不出售您的内容。",
          },
        },
        {
          title: "4. 合理使用规范",
          content: [
            "您同意不滥用本服务，严禁进行违法活动、传播恶意软件、逆向工程解构系统、恶意爬取攻击或侵犯任何第三方的合法权益。",
          ],
        },
        {
          title: "5. 订阅权益与计费规则",
          content: [
            "Kiroku 提供免费基础空间，同时提供可选的升级付费套餐（Plus），包含更大云端容量、无水印 PDF 导出与高级主题定制等功能。",
            "您可以随时取消订阅。在当前已付费周期结束前，您仍可正常使用对应的高级会员权益。",
          ],
        },
        {
          title: "6. 免责声明与责任限制",
          content: [
            "本服务按“现状”（AS IS）及“现有”（AS AVAILABLE）基础提供，不提供任何形式的明示或暗示保证。",
            "在法律允许的最大范围内，开发者与 Kiroku 对因使用或无法使用本服务所造成的任何间接损失、数据遗失不承担赔偿责任。",
          ],
        },
        {
          title: "7. 条款修订与管辖法律",
          content: [
            "我们保留随时更新本条款的权利。本条款受相关法律管辖。任何分歧均应首先通过友好协商解决。",
          ],
        },
        {
          title: "8. 联系信息",
          content: [
            "关于本服务条款的任何疑问，请联系 support@kiroku.xyz 或访问 ullaskunder.com/contact。",
          ],
        },
      ],
    },
  },
  de: {
    privacy: {
      metaTitle: "Datenschutzerklärung — Kiroku",
      metaDesc: "Datenschutzerklärung für Kiroku, den minimalistischen Markdown- und Formel-Arbeitsbereich. Erfahren Sie, wie wir Ihre Daten schützen.",
      badge: "Datenschutz & Sicherheit",
      title: "Datenschutzerklärung",
      effectiveDate: "Gültig ab: 6. September 2026",
      backLink: "Zurück zu Kiroku",
      homeLink: "Startseite",
      termsLink: "Nutzungsbedingungen",
      sections: [
        {
          title: "1. Übersicht & Leitphilosophie",
          content: [
            "Willkommen bei Kiroku („wir“, „unser“ oder „uns“), erreichbar unter https://kiroku.xyz, entwickelt und betrieben von Ullas Kunder (ullaskunder.com).",
            "Kiroku ist eine ruhige, hochperformante Umgebung für Notizen und Dokumentation. Wir sind der festen Überzeugung, dass Ihre Gedanken und Notizen ausschließlich Ihnen gehören. Wir verpflichten uns zu Transparenz, minimaler Datenerhebung und robustem Datenschutz.",
          ],
        },
        {
          title: "2. Erhobene Daten",
          content: [
            "Wir erfassen ausschließlich Informationen, die für die Bereitstellung und Absicherung Ihres Arbeitsbereichs zwingend erforderlich sind:",
          ],
          list: [
            "Konto- und Anmeldedaten: Die Registrierung und Anmeldung wird sicher über Clerk (clerk.com) verwaltet. Wir erfassen Namen, E-Mail-Adresse und Benutzer-ID. Wir haben zu keinem Zeitpunkt Zugriff auf Ihre Klartext-Passwörter.",
            "Dokumente & Inhalte: Bücher, Kapitel, Markdown-Texte, Formeln und Revisionsverläufe werden nur dann gespeichert, wenn Sie die Cloud-Synchronisation aktivieren.",
            "Technische Betriebsdaten: Standard-Serverprotokolle (Browsertyp, Betriebssystem, IP-Adresse, Fehlerberichte) zur Gewährleistung der Stabilität.",
            "Daten, die wir NICHT erheben: Wir erfassen weder Telefonnummern noch Adressen, biometrische Merkmale oder behördliche Ausweisnummern.",
          ],
        },
        {
          title: "3. Authentifizierung & Kontosicherheit (Clerk)",
          content: [
            "Kiroku nutzt Clerk (clerk.com), eine führende Plattform für Authentifizierung und Benutzerverwaltung, um verschlüsselte und sichere Anmeldesitzungen bereitzustellen. Ihre Anmeldedaten werden über die SOC 2 Type II-zertifizierte Infrastruktur von Clerk verarbeitet.",
          ],
          highlight: {
            title: "Sichere Authentifizierung & Datenschutz",
            body: "Wir verkaufen oder vermieten Ihre Identitätsdaten unter keinen Umständen an Dritte oder Werbenetzwerke. Ihre privaten Notizen werden niemals zum Trainieren von KI-Modellen verwendet.",
          },
          list: [
            "Anmeldesitzungen und Tokens werden über Clerk durchgehend verschlüsselt.",
            "Kein Verkauf oder Handel mit Benutzerdaten an Werbenetzwerke oder Datenhändler.",
            "Sie können aktive Sitzungen jederzeit in Ihren Kontoeinstellungen verwalten oder beenden.",
          ],
        },
        {
          title: "4. Zweck der Datenverarbeitung",
          content: [
            "Wir verarbeiten Ihre Daten ausschließlich für folgende Zwecke:",
          ],
          list: [
            "Bereitstellung und Pflege Ihres ablenkungsfreien Schreibbereichs.",
            "Sichere Authentifizierung und Schutz vor unbefugtem Zugriff.",
            "Synchronisation Ihrer Notizen auf Ihren verbundenen Geräten.",
            "Verwaltung optionaler Premium-Funktionen (Plus).",
            "Beantwortung von Supportanfragen und sicherheitsrelevante Mitteilungen.",
          ],
        },
        {
          title: "5. Speicherung, Sicherheit & Aufbewahrung",
          content: [
            "Wir setzen modernste Verschlüsselungsstandards (HTTPS/TLS bei der Übertragung und geschützte Datenbanken) ein.",
            "Aufbewahrung: Daten bleiben gespeichert, solange Ihr Konto aktiv ist. Gelöschte Seiten werden unverzüglich aus Ihrem aktiven Arbeitsbereich entfernt.",
          ],
        },
        {
          title: "6. Ihre Rechte (DSGVO-Konformität)",
          content: [
            "Unabhängig von Ihrem Wohnort haben Sie die volle Kontrolle über Ihre personenbezogenen Daten:",
          ],
          cards: [
            {
              title: "Export & Einsicht",
              desc: "Laden Sie Ihre Notizen und Markdown-Dokumente jederzeit lokal herunter.",
            },
            {
              title: "Vollständige Löschung",
              desc: "Verlangen Sie jederzeit die restlose Löschung Ihres Kontos und aller Cloud-Inhalte (Bearbeitung innerhalb von 30 Tagen).",
            },
          ],
        },
        {
          title: "7. Drittanbieter & Infrastruktur",
          content: [
            "Zur Bereitstellung nutzen wir vertraglich gebundene, zuverlässige Cloud-Dienste: Hosting-Infrastruktur, Turso / LibSQL Datenbank und Clerk (Authentifizierung & Kontoverwaltung).",
          ],
        },
        {
          title: "8. Schutz von Minderjährigen",
          content: [
            "Kiroku richtet sich nicht an Personen unter 13 Jahren (bzw. 16 Jahren gemäß lokalen Vorgaben).",
          ],
        },
        {
          title: "9. Änderungen dieser Richtlinie",
          content: [
            "Diese Datenschutzerklärung kann gelegentlich aktualisiert werden. Änderungen werden auf dieser Seite mit aktualisiertem Datum bekanntgegeben.",
          ],
        },
        {
          title: "10. Kontakt",
          content: [
            "Bei Fragen zum Datenschutz wenden Sie sich bitte an support@kiroku.xyz oder besuchen Sie ullaskunder.com/contact.",
          ],
        },
      ],
    },
    terms: {
      metaTitle: "Nutzungsbedingungen — Kiroku",
      metaDesc: "Nutzungsbedingungen für Kiroku, den minimalistischen Markdown- und Formel-Arbeitsbereich. Erfahren Sie mehr über Nutzungsrechte, Kontosicherheit und geistiges Eigentum.",
      badge: "Rechtliche Vereinbarung",
      title: "Nutzungsbedingungen",
      effectiveDate: "Gültig ab: 6. September 2026",
      backLink: "Zurück zu Kiroku",
      homeLink: "Startseite",
      privacyLink: "Datenschutzerklärung",
      sections: [
        {
          title: "1. Geltungsbereich & Zustimmung",
          content: [
            "Diese Nutzungsbedingungen („Bedingungen“) regeln das Vertragsverhältnis zwischen Ihnen („Nutzer“) und Ullas Kunder („Entwickler“, „wir“) für die Nutzung der Kiroku-Plattform (https://kiroku.xyz).",
            "Durch die Nutzung von Kiroku erklären Sie sich mit diesen Bedingungen und unserer Datenschutzerklärung einverstanden.",
          ],
        },
        {
          title: "2. Berechtigung & Kontosicherheit",
          content: [
            "Sie müssen mindestens 13 Jahre alt sein, um Kiroku zu nutzen. Sie sind für die Geheimhaltung Ihrer Zugangsdaten und alle Aktivitäten unter Ihrem Konto voll verantwortlich.",
          ],
        },
        {
          title: "3. Geistiges Eigentum & Ihre Inhalte",
          content: [
            "Ihre Inhalte gehören zu 100 % Ihnen. Sämtliche Dokumente, Markdown-Texte, Formeln und Notizen bleiben Ihr ausschließliches Eigentum. Wir erheben keinerlei Eigentumsansprüche auf Ihre Werke.",
            "Eingeschränkte Betriebslizenz: Sie gewähren uns lediglich das für den Betrieb und die geräteübergreifende Synchronisation zwingend erforderliche Nutzungsrecht. Wir nutzen Ihre privaten Dokumente nicht zum Trainieren von KI-Modellen.",
          ],
          callout: {
            title: "Sie besitzen 100 % Ihrer Inhalte",
            body: "Ihre Notizen bleiben Ihr ausschließliches Eigentum. Wir beanspruchen keine Rechte daran und verkaufen Ihre Daten niemals.",
          },
        },
        {
          title: "4. Zulässige Nutzung",
          content: [
            "Die missbräuchliche Nutzung der Plattform ist untersagt. Insbesondere sind rechtswidrige Handlungen, Schadsoftware, Reverse Engineering und das Umgehen von Zugriffsbeschränkungen verboten.",
          ],
        },
        {
          title: "5. Abonnements & Zahlungsbedingungen",
          content: [
            "Neben dem kostenlosen Kontomodell bietet Kiroku optionale kostenpflichtige Abonnements („Plus“) mit erweitertem Speicherplatz und Zusatzfunktionen an.",
            "Abonnements können jederzeit gekündigt werden. Sie behalten den Zugriff auf die Premium-Funktionen bis zum Ende des aktuellen Abrechnungszeitraums.",
          ],
        },
        {
          title: "6. Gewährleistungsausschluss & Haftungsbeschränkung",
          content: [
            "DIE BEREITSTELLUNG DES DIENSTES ERFOLGT OHNE MÄNGELGEWÄHR („AS IS“) UND NACH VERFÜGBARKEIT.",
            "SOWEIT GESETZLICH ZULÄSSIG, HAFTEN DER ENTWICKLER UND KIROKU NICHT FÜR MITTELBARE SCHÄDEN, DATENVERLUST ODER ENTGANGENEN GEWINN.",
          ],
        },
        {
          title: "7. Vertragsänderungen & Anwendbares Recht",
          content: [
            "Wir behalten uns das Recht vor, diese Bedingungen bei Bedarf anzupassen. Streitigkeiten sind nach Möglichkeit einvernehmlich beizulegen.",
          ],
        },
        {
          title: "8. Kontakt",
          content: [
            "Bei Fragen zu diesen Bedingungen kontaktieren Sie uns bitte unter support@kiroku.xyz oder unter ullaskunder.com/contact.",
          ],
        },
      ],
    },
  },
};
