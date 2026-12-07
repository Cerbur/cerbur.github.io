export type ShakeFrameLocale = "en" | "zh";
export type ShakeFramePageId = "overview" | "privacy" | "support";

export interface DocBullet {
  label: string;
  text: string;
}

export interface DocLink {
  label: string;
  href: string;
}

export interface DocSection {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  bullets?: DocBullet[];
  links?: DocLink[];
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface SupportChannel {
  eyebrow: string;
  title: string;
  description: string;
  actionLabel: string;
  href: string;
  handleText: string;
}

export interface ShakeFrameLocaleContent {
  htmlLang: string;
  appName: string;
  alternateAppName: string;
  skipLabel: string;
  navAriaLabel: string;
  switchLanguageLabel: string;
  nav: {
    overview: string;
    privacy: string;
    support: string;
  };
  footer: {
    note: string;
    homeLabel: string;
    sourceLabel: string;
  };
  overview: {
    pageTitle: string;
    pageDescription: string;
    eyebrow: string;
    heading: string;
    lead: string;
    meta: string[];
    primaryActionLabel: string;
    secondaryActionLabel: string;
    documentsSectionTitle: string;
    documents: {
      number: string;
      title: string;
      description: string;
      actionLabel: string;
      href: string;
    }[];
    highlightsSectionTitle: string;
    highlights: DocBullet[];
    contactSectionTitle: string;
    contactDescription: string;
  };
  privacy: {
    pageTitle: string;
    pageDescription: string;
    eyebrow: string;
    heading: string;
    lead: string;
    meta: string[];
    summaryBadge: string;
    summaryTitle: string;
    summaryBody: string;
    sections: DocSection[];
  };
  support: {
    pageTitle: string;
    pageDescription: string;
    eyebrow: string;
    heading: string;
    lead: string;
    meta: string[];
    channelsSectionTitle: string;
    channelsIntro: string;
    channels: SupportChannel[];
    bugReportHeading: string;
    bugReportTips: string[];
    subscriptionsSectionTitle: string;
    subscriptionsIntro: string;
    subscriptionsBullets: DocBullet[];
    subscriptionsLinks: DocLink[];
    faqSectionTitle: string;
    faq: FaqEntry[];
    legalSectionTitle: string;
    legalIntro: string;
    legalLinks: DocLink[];
  };
}

export const shakeframeMeta = {
  bundleId: "com.cerbur.shakeframe",
  developer: "cerbur",
  email: "cerbur@foxmail.com",
  xiaohongshuHandle: "cerbur",
  xiaohongshuUrl:
    "https://www.xiaohongshu.com/user/profile/62d1ac050000000002002354",
  githubUrl: "https://github.com/cerbur",
  appleStandardEulaUrl:
    "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
  applePrivacyUrl: "https://www.apple.com/legal/privacy/",
  appleRefundUrl: "https://reportaproblem.apple.com/",
  appleManageSubscriptionsUrl: "https://apps.apple.com/account/subscriptions",
  lastUpdated: {
    en: "December 7, 2026",
    zh: "2026 年 12 月 7 日",
  },
  routes: {
    en: {
      overview: "/shakeframe/",
      privacy: "/shakeframe/privacy/",
      support: "/shakeframe/support/",
    },
    zh: {
      overview: "/shakeframe/zh/",
      privacy: "/shakeframe/zh/privacy/",
      support: "/shakeframe/zh/support/",
    },
  },
} as const;

export function shakeframeAlternatePath(
  locale: ShakeFrameLocale,
  page: ShakeFramePageId,
): string {
  const target: ShakeFrameLocale = locale === "en" ? "zh" : "en";
  return shakeframeMeta.routes[target][page];
}

export const shakeframeContent: Record<
  ShakeFrameLocale,
  ShakeFrameLocaleContent
> = {
  en: {
    htmlLang: "en",
    appName: "ShakeFrame",
    alternateAppName: "摇摇相纸",
    skipLabel: "Skip to content",
    navAriaLabel: "ShakeFrame pages",
    switchLanguageLabel: "简体中文",
    nav: {
      overview: "Overview",
      privacy: "Privacy Policy",
      support: "Support",
    },
    footer: {
      note: "ShakeFrame (摇摇相纸) · iPhone & iPad",
      homeLabel: "cerbur.github.io",
      sourceLabel: "Site source",
    },
    overview: {
      pageTitle: "ShakeFrame — Privacy Policy & Support",
      pageDescription:
        "Official privacy policy, technical support, and legal documentation for ShakeFrame (摇摇相纸) on iPhone and iPad.",
      eyebrow: "IOS & IPADOS APP · COM.CERBUR.SHAKEFRAME",
      heading: "ShakeFrame",
      lead: "Turn everyday photos into gently swaying 3D parallax Polaroid prints, Live Photos, film-styled frames, and Home Screen corkboard photo walls — processed 100% on your device.",
      meta: [
        "Platform: iPhone & iPad (iOS / iPadOS 17+)",
        "Privacy: 100% On-Device · Data Not Collected",
        `Updated: ${shakeframeMeta.lastUpdated.en}`,
      ],
      primaryActionLabel: "Technical Support",
      secondaryActionLabel: "Privacy Policy",
      documentsSectionTitle: "App Documentation",
      documents: [
        {
          number: "01",
          title: "Privacy Policy",
          description:
            "How ShakeFrame handles photo permissions, 100% on-device AI depth and color processing, local storage, Home Screen widgets, Apple StoreKit purchases, and optional in-app feedback via Apple iCloud.",
          actionLabel: "Read Privacy Policy",
          href: shakeframeMeta.routes.en.privacy,
        },
        {
          number: "02",
          title: "Technical Support & FAQ",
          description:
            "Direct contact channels, subscription management, Restore Purchases, refunds, and answers to common questions about Live Photos and Photo Wall widgets.",
          actionLabel: "Visit Support",
          href: shakeframeMeta.routes.en.support,
        },
        {
          number: "03",
          title: "Terms of Use (Apple Standard EULA)",
          description:
            "ShakeFrame uses Apple’s Standard Licensed Application End User License Agreement for all App Store downloads, subscriptions, and one-time purchases.",
          actionLabel: "View Apple Standard EULA",
          href: shakeframeMeta.appleStandardEulaUrl,
        },
      ],
      highlightsSectionTitle: "At a Glance",
      highlights: [
        {
          label: "On-device 3D parallax & filters",
          text: "Depth estimation, occlusion inpainting, color presets, paper rendering, and Live Photo encoding run locally on your iPhone or iPad.",
        },
        {
          label: "Private by design",
          text: "No account sign-in, no cloud uploads, no advertising SDKs, and no third-party analytics or tracking.",
        },
        {
          label: "Bilingual support",
          text: "Available in English and Simplified Chinese with instant in-app language switching.",
        },
      ],
      contactSectionTitle: "Contact",
      contactDescription:
        "Need help with ShakeFrame, billing, or feedback? Reach the developer directly via email, Xiaohongshu, or GitHub.",
    },
    privacy: {
      pageTitle: "Privacy Policy — ShakeFrame",
      pageDescription:
        "Privacy Policy for ShakeFrame (摇摇相纸). All photo processing happens 100% on-device; ShakeFrame does not collect, upload, or sell personal data.",
      eyebrow: "SHAKEFRAME · PRIVACY POLICY",
      heading: "Privacy Policy",
      lead: "ShakeFrame is built as a local-first creative studio. Your photos, Live Photos, stickers, inscriptions, and photo walls stay strictly on your device.",
      meta: [
        `Effective Date: ${shakeframeMeta.lastUpdated.en}`,
        "Applies to: ShakeFrame (iPhone & iPad)",
        "Developer: cerbur",
      ],
      summaryBadge: "DATA NOT COLLECTED",
      summaryTitle: "100% On-Device Processing",
      summaryBody:
        "ShakeFrame does not require an account, does not operate a self-hosted backend, and does not collect, transmit, or share your photos, stickers, or usage analytics with us or any third party. The only data ever sent off-device is what you voluntarily choose to submit through the optional Send Feedback form in Settings.",
      sections: [
        {
          id: "data-collection",
          number: "01",
          title: "Information We Do Not Collect",
          paragraphs: [
            "ShakeFrame is designed so that you can create, archive, and export photos without giving up your personal information.",
          ],
          bullets: [
            {
              label: "No account or personal profile",
              text: "You never need to register, sign in, or provide your name, email address, or phone number to use ShakeFrame.",
            },
            {
              label: "No photo or media uploads",
              text: "Original photos, generated 3D sway Live Photos, static prints, custom stickers, inscriptions, and photo wall layouts never leave your device during editing, archiving, or exporting. Images are transmitted only if you voluntarily attach screenshots inside the optional Send Feedback form.",
            },
            {
              label: "No analytics, ads, or cross-app tracking",
              text: "ShakeFrame contains no third-party advertising networks, behavioral analytics SDKs, crash telemetry servers, or tracking identifiers (IDFA).",
            },
          ],
        },
        {
          id: "on-device-processing",
          number: "02",
          title: "On-Device Processing & Photo Permissions",
          paragraphs: [
            "Every step of the ShakeFrame pipeline — 3D depth estimation, occlusion completion, color grading, instant paper rendering, and Live Photo encoding — executes locally using Apple’s on-device frameworks (Core ML, Vision, Metal, Core Image, and AVFoundation).",
          ],
          bullets: [
            {
              label: "Selecting photos",
              text: "Photo import uses Apple’s system photo picker (PHPickerViewController / PhotosPicker), which grants ShakeFrame access only to the specific photo you select without requesting full photo library read permission.",
            },
            {
              label: "Optional capture date (EXIF)",
              text: "When you enable date stamping on photo paper, ShakeFrame reads the selected photo’s capture date locally on-device solely to render the date text on your print.",
            },
            {
              label: "Saving to Apple Photos",
              text: "Photo Library add permission is requested only when you explicitly choose to save a generated photo or Live Photo to your system photo library.",
            },
            {
              label: "Custom stickers from keyboard or photos",
              text: "Images, stickers, or Genmoji you import are processed and compressed locally on your device to create die-cut stickers for your personal library.",
            },
          ],
        },
        {
          id: "local-storage",
          number: "03",
          title: "Local Storage, Widgets & Data Deletion",
          paragraphs: [
            "All creations and app settings are stored exclusively inside ShakeFrame’s private on-device storage containers.",
          ],
          bullets: [
            {
              label: "Local Gallery & Custom Stickers",
              text: "Archived prints and custom stickers are stored locally in the app’s Application Support directory so you can revisit, re-export, or place them on photo walls offline.",
            },
            {
              label: "Photo Wall Home Screen Widgets",
              text: "Photo Wall snapshots are stored locally in ShakeFrame’s App Group container (group.com.cerbur.shakeframe) solely so the iOS / iPadOS WidgetKit extension can display your selected board on your Home Screen.",
            },
            {
              label: "Preferences",
              text: "Basic settings such as app language, PRO watermark toggle preference, and last printed paper style are stored locally in UserDefaults.",
            },
            {
              label: "Your control & deletion",
              text: "You can delete any archived print, custom sticker, or photo wall inside ShakeFrame at any time. Uninstalling ShakeFrame permanently removes all local data stored by the app on your device.",
            },
          ],
        },
        {
          id: "purchases",
          number: "04",
          title: "In-App Purchases & Subscriptions",
          paragraphs: [
            "ShakeFrame offers optional ShakeFrame PRO upgrades via auto-renewable subscriptions (Monthly and Yearly) and a one-time Lifetime purchase. All transactions are processed directly by Apple through StoreKit.",
          ],
          bullets: [
            {
              label: "Payment security",
              text: "Apple processes all payment credentials, invoices, renewals, cancellations, Offer Codes, and refunds. ShakeFrame never receives or stores your credit card details or Apple Account credentials.",
            },
            {
              label: "Entitlement verification",
              text: "ShakeFrame queries Apple StoreKit locally on your device to verify whether your Apple Account holds an active PRO entitlement.",
            },
            {
              label: "Auto-renewal terms",
              text: "Subscriptions renew automatically unless canceled at least 24 hours before the end of the current billing period. You can manage or cancel subscriptions anytime in your App Store Account Settings.",
            },
          ],
          links: [
            {
              label: "Apple Standard Terms of Use (EULA)",
              href: shakeframeMeta.appleStandardEulaUrl,
            },
            {
              label: "Apple Privacy Policy",
              href: shakeframeMeta.applePrivacyUrl,
            },
          ],
        },
        {
          id: "in-app-feedback",
          number: "05",
          title: "Optional In-App Feedback",
          paragraphs: [
            "ShakeFrame provides an optional “Send Feedback” form under Settings → About so you can report bugs or share suggestions directly with the developer. Using this form is entirely voluntary and is never required to use ShakeFrame.",
          ],
          bullets: [
            {
              label: "Voluntary content you submit",
              text: "Only when you explicitly tap Send does ShakeFrame submit the information you entered in the form: your selected feedback category, your written message, optional contact details you type in (such as an email address or social handle, used solely to reply to you), and up to 3 optional screenshots you choose to attach. Attached images are resized and compressed locally on your device (≤ 1280 px, ≤ 300 KB JPEG) with source EXIF and GPS metadata stripped before upload.",
            },
            {
              label: "Transparent, opt-in diagnostics",
              text: "An “Include Device & App Info” toggle appears in the form alongside the exact single-line text to be included (hardware model identifier, OS version, ShakeFrame version, app language, and PRO/Free status). No hidden fields are ever collected silently. If you turn this switch off, none of those diagnostic fields are sent.",
            },
            {
              label: "Submitted via Apple iCloud (CloudKit)",
              text: "Feedback is written directly to ShakeFrame’s Apple CloudKit container (iCloud.com.cerbur.shakeframe) with zero self-hosted servers and zero third-party SDKs. ShakeFrame never queries or accesses your Apple Account name, email address, or iCloud user identity. Write-only access rules prevent other users from reading any submitted feedback.",
            },
            {
              label: "Fallback options",
              text: "If iCloud is unavailable or not signed in on your device, your text and images remain preserved and you may choose to send them via Apple’s system Mail composer (to cerbur@foxmail.com) or copy the text manually and reach out through our Technical Support page.",
            },
            {
              label: "Purpose, retention & deletion",
              text: "Submitted feedback is used exclusively for troubleshooting, replying to your inquiry (when you provide contact details), and improving ShakeFrame — never for advertising, behavioral analytics, or tracking. You may request deletion of any feedback you submitted at any time by emailing cerbur@foxmail.com.",
            },
          ],
          links: [
            {
              label: "Apple Privacy Policy",
              href: shakeframeMeta.applePrivacyUrl,
            },
          ],
        },
        {
          id: "external-links",
          number: "06",
          title: "External Links",
          paragraphs: [
            "ShakeFrame provides optional links to external pages such as Apple’s Standard EULA, this Privacy Policy, our Technical Support page, and the developer’s Xiaohongshu profile. When you choose to open an external link, you leave ShakeFrame and the destination website or app is governed by its own privacy policy.",
          ],
        },
        {
          id: "children-and-changes",
          number: "07",
          title: "Children’s Privacy & Policy Updates",
          paragraphs: [
            "Because ShakeFrame does not collect personal data, we do not knowingly collect personal information from children under 13 (or the applicable age of digital consent in your region).",
            "If ShakeFrame introduces features in the future that change how data is handled, we will update this Privacy Policy before those changes take effect and revise the effective date at the top of this page.",
          ],
        },
        {
          id: "contact",
          number: "08",
          title: "Contact Us",
          paragraphs: [
            "If you have any questions about this Privacy Policy or how ShakeFrame handles your data, please contact the developer directly:",
          ],
          bullets: [
            { label: "Developer", text: shakeframeMeta.developer },
            { label: "Email", text: shakeframeMeta.email },
            {
              label: "Xiaohongshu",
              text: `@${shakeframeMeta.xiaohongshuHandle}`,
            },
            { label: "GitHub", text: "github.com/cerbur" },
          ],
          links: [
            {
              label: `Email ${shakeframeMeta.email}`,
              href: `mailto:${shakeframeMeta.email}`,
            },
            {
              label: "Xiaohongshu profile",
              href: shakeframeMeta.xiaohongshuUrl,
            },
            {
              label: "GitHub profile",
              href: shakeframeMeta.githubUrl,
            },
            {
              label: "Technical Support",
              href: shakeframeMeta.routes.en.support,
            },
          ],
        },
      ],
    },
    support: {
      pageTitle: "Technical Support — ShakeFrame",
      pageDescription:
        "Get technical support, manage ShakeFrame PRO subscriptions, restore purchases, and read frequently asked questions for ShakeFrame (摇摇相纸).",
      eyebrow: "SHAKEFRAME · TECHNICAL SUPPORT",
      heading: "Technical Support",
      lead: "Questions, bug reports, subscription help, or feature suggestions for ShakeFrame (摇摇相纸)? Reach out anytime or check the quick guides below.",
      meta: [
        "App: ShakeFrame (iPhone & iPad)",
        "Support Email: cerbur@foxmail.com",
        `Updated: ${shakeframeMeta.lastUpdated.en}`,
      ],
      channelsSectionTitle: "Contact Developer",
      channelsIntro:
        "Choose whichever channel is most convenient. Email is recommended for bug reports, purchase questions, and App Store support inquiries.",
      channels: [
        {
          eyebrow: "EMAIL · RECOMMENDED",
          title: "Email Support",
          description:
            "Best for troubleshooting, bug reports, purchase issues, and privacy inquiries.",
          actionLabel: "Send an email",
          href: `mailto:${shakeframeMeta.email}?subject=ShakeFrame%20Support`,
          handleText: shakeframeMeta.email,
        },
        {
          eyebrow: "XIAOHONGSHU · REDNOTE",
          title: "Developer Xiaohongshu",
          description:
            "Follow release notes, behind-the-scenes updates, and message the developer directly.",
          actionLabel: "Open Xiaohongshu",
          href: shakeframeMeta.xiaohongshuUrl,
          handleText: `ID: ${shakeframeMeta.xiaohongshuHandle}`,
        },
        {
          eyebrow: "GITHUB",
          title: "GitHub Profile",
          description:
            "Developer profile and public web repositories maintained by cerbur.",
          actionLabel: "Visit GitHub",
          href: shakeframeMeta.githubUrl,
          handleText: "github.com/cerbur",
        },
      ],
      bugReportHeading: "Helpful details to include when reporting an issue",
      bugReportTips: [
        "Your device model (e.g. iPhone 15 Pro, iPad Air) and iOS / iPadOS version.",
        "Your ShakeFrame version (open ShakeFrame → Settings → About).",
        "A brief description of what happened and steps to reproduce it (screenshots or screen recordings help a lot).",
      ],
      subscriptionsSectionTitle: "Subscriptions & Billing",
      subscriptionsIntro:
        "ShakeFrame PRO is available as a Monthly auto-renewable subscription, a Yearly auto-renewable subscription, or a one-time Lifetime purchase — all billed securely through Apple.",
      subscriptionsBullets: [
        {
          label: "Restore Purchases",
          text: "Reinstalled ShakeFrame or switched to a new iPhone/iPad? Open ShakeFrame → Settings → ShakeFrame PRO → tap “Restore Purchases” while signed in with the same Apple Account.",
        },
        {
          label: "Manage or Cancel Subscription",
          text: "Open iOS Settings → Apple Account → Subscriptions → ShakeFrame, or tap Manage Subscription inside ShakeFrame PRO. Cancel at least 24 hours before renewal to stop the next billing cycle.",
        },
        {
          label: "Redeem an Offer Code",
          text: "Open the ShakeFrame PRO screen and tap “Redeem Code” below the purchase button to enter an Apple Offer Code.",
        },
        {
          label: "Refund Requests",
          text: "App Store refunds are handled directly by Apple. Visit Apple’s Report a Problem portal using your Apple Account to request a refund.",
        },
      ],
      subscriptionsLinks: [
        {
          label: "Manage Apple Subscriptions",
          href: shakeframeMeta.appleManageSubscriptionsUrl,
        },
        {
          label: "Request a Refund via Apple",
          href: shakeframeMeta.appleRefundUrl,
        },
      ],
      faqSectionTitle: "FAQ",
      faq: [
        {
          question:
            "Why isn’t my 3D Shake Live Photo moving after saving or sharing?",
          answer:
            "In Apple Photos, press and hold the saved Live Photo to play the 3D parallax motion. When sending to friends, use AirDrop, iMessage, or apps that preserve Live Photo files—some social/chat apps compress Live Photos into static images unless Live Photo transmission is enabled.",
        },
        {
          question: "ShakeFrame says it cannot save to my Photo Library.",
          answer:
            "Open the iOS Settings app → Privacy & Security → Photos → ShakeFrame, and set access to “Add Photos Only” or “Full Access”, then return to ShakeFrame and tap Save again.",
        },
        {
          question: "How do I add a Photo Wall widget to my Home Screen?",
          answer:
            "First create a board in ShakeFrame’s Photo Wall tab. Then long-press an empty area on your Home Screen → tap Edit / “+” → search for “ShakeFrame” → add the matching widget size (2×2, 4×2, 4×4, or iPad 8×4). Long-press the widget and choose “Edit Widget” if you want to switch which Photo Wall is shown.",
        },
        {
          question: "Can I preview PRO effects before subscribing?",
          answer:
            "Yes. You can tap and preview all PRO 3D shake effects, color filters, and photo papers live in the editor at no cost. A PRO membership is only needed when printing or exporting a composition that uses PRO items, storing more than 5 custom stickers, or creating multiple / Extra Large / Felt photo walls.",
        },
        {
          question: "Are my photos uploaded to a cloud server?",
          answer:
            "No. All depth estimation, occlusion inpainting, color filters, rendering, and gallery storage run 100% locally on your device. Deleting items in ShakeFrame or uninstalling the app removes them from your device. Images leave your device only if you voluntarily attach screenshots inside Settings → Send Feedback.",
        },
      ],
      legalSectionTitle: "App Info & Legal",
      legalIntro:
        "ShakeFrame (摇摇相纸) supports iPhone and iPad running iOS / iPadOS 17 or later. Review our legal documents below:",
      legalLinks: [
        {
          label: "Privacy Policy",
          href: shakeframeMeta.routes.en.privacy,
        },
        {
          label: "Terms of Use (Apple Standard EULA)",
          href: shakeframeMeta.appleStandardEulaUrl,
        },
        {
          label: "ShakeFrame Overview",
          href: shakeframeMeta.routes.en.overview,
        },
      ],
    },
  },
  zh: {
    htmlLang: "zh-Hans",
    appName: "摇摇相纸",
    alternateAppName: "ShakeFrame",
    skipLabel: "跳到正文",
    navAriaLabel: "摇摇相纸页面导航",
    switchLanguageLabel: "English",
    nav: {
      overview: "概览",
      privacy: "隐私政策",
      support: "技术支持",
    },
    footer: {
      note: "摇摇相纸（ShakeFrame）· iPhone 与 iPad",
      homeLabel: "cerbur.github.io",
      sourceLabel: "站点源码",
    },
    overview: {
      pageTitle: "摇摇相纸（ShakeFrame）— 隐私政策与技术支持",
      pageDescription:
        "摇摇相纸（ShakeFrame）iPhone / iPad 应用的官方隐私政策、技术支持与条款说明。",
      eyebrow: "IOS 与 IPADOS 应用 · COM.CERBUR.SHAKEFRAME",
      heading: "摇摇相纸",
      lead: "选一张日常照片，生成轻轻晃动、富有前后景纵深的 3D 实况拍立得相纸，搭配纯参数胶片滤镜、个性贴纸与桌面照片墙小组件——全程 100% 本地端侧处理。",
      meta: [
        "支持设备：iPhone 与 iPad（iOS / iPadOS 17+）",
        "隐私保护：100% 本地处理 · 不收集任何数据",
        `更新日期：${shakeframeMeta.lastUpdated.zh}`,
      ],
      primaryActionLabel: "技术支持",
      secondaryActionLabel: "隐私政策",
      documentsSectionTitle: "应用文档",
      documents: [
        {
          number: "01",
          title: "隐私政策",
          description:
            "详细说明摇摇相纸如何处理相册权限、端侧 3D 纵深与滤镜渲染、本地存储、桌面小组件数据、Apple StoreKit 应用内购买以及可选的应用内意见反馈。",
          actionLabel: "查看隐私政策",
          href: shakeframeMeta.routes.zh.privacy,
        },
        {
          number: "02",
          title: "技术支持与常见问题",
          description:
            "开发者联系方式、PRO 订阅管理、恢复购买、退款指引，以及实况照片保存与照片墙桌面小组件常见问题解答。",
          actionLabel: "前往技术支持",
          href: shakeframeMeta.routes.zh.support,
        },
        {
          number: "03",
          title: "使用条款（Apple 标准最终用户许可协议）",
          description:
            "摇摇相纸遵循 Apple 标准最终用户许可协议（Standard EULA），适用于全部 App Store 下载、自动续期订阅与永久买断购买。",
          actionLabel: "查看 Apple 标准 EULA",
          href: shakeframeMeta.appleStandardEulaUrl,
        },
      ],
      highlightsSectionTitle: "核心特点",
      highlights: [
        {
          label: "100% 端侧 3D 视差与滤镜管线",
          text: "深度估计、遮挡补全、色彩滤镜、相纸渲染与实况照片封装全部在你的 iPhone 或 iPad 本地完成。",
        },
        {
          label: "默认隐私优先",
          text: "无需注册登录，不上传照片至任何服务器，不集成第三方广告、追踪或统计分析 SDK。",
        },
        {
          label: "简体中文 / English 双语支持",
          text: "支持跟随系统语言或在应用内「设置 → 语言」中一键切换。",
        },
      ],
      contactSectionTitle: "联系开发者",
      contactDescription:
        "如有使用问题、订阅疑问或功能建议，欢迎通过邮箱、小红书或 GitHub 直接联系开发者。",
    },
    privacy: {
      pageTitle: "隐私政策 — 摇摇相纸（ShakeFrame）",
      pageDescription:
        "摇摇相纸（ShakeFrame）隐私政策。所有照片处理与导出均在设备本地完成，我们不收集、上传或共享您的任何个人数据。",
      eyebrow: "摇摇相纸 · 隐私政策",
      heading: "隐私政策",
      lead: "摇摇相纸是一款坚持「本地优先」的影像创作工具。你的照片、实况照片、自定义贴纸、题字内容与照片墙排布始终仅保存在你的设备中。",
      meta: [
        `生效日期：${shakeframeMeta.lastUpdated.zh}`,
        "适用应用：摇摇相纸（iPhone 与 iPad）",
        "开发者：cerbur",
      ],
      summaryBadge: "不收集任何数据",
      summaryTitle: "100% 本地端侧处理",
      summaryBody:
        "摇摇相纸无需账号登录，不设自建云端服务器，不会收集、上传、出售或向任何第三方共享你的照片、贴纸、设备标识或使用行为数据。唯一会离开设备的内容，仅限于你在「设置 → 意见反馈」中主动填写并点击提交的反馈信息。",
      sections: [
        {
          id: "data-collection",
          number: "01",
          title: "我们不收集的信息",
          paragraphs: [
            "摇摇相纸在设计之初即遵循数据最小化原则，你可以完全离线完成选图、创作、归档与导出，而无需向开发者提供任何个人信息。",
          ],
          bullets: [
            {
              label: "无账号与个人资料",
              text: "使用摇摇相纸无需注册或登录，应用不会要求或静默收集你的姓名、邮箱、手机号或位置信息。",
            },
            {
              label: "不上传照片与作品",
              text: "你在创作、归档与导出过程中的原图、3D 摇晃实况照片、静态相纸、自定义贴纸、手写题字与照片墙布局绝不会上传至任何服务器。图片仅会在你主动使用「意见反馈」并自行选取截图附件时提交。",
            },
            {
              label: "无第三方统计、广告或跨应用追踪",
              text: "摇摇相纸未接入任何广告网络、行为分析统计 SDK、第三方崩溃上报服务或广告追踪标识符（IDFA）。",
            },
          ],
        },
        {
          id: "on-device-processing",
          number: "02",
          title: "端侧处理与相册权限说明",
          paragraphs: [
            "摇摇相纸的全部影像处理流程——包括 3D 深度估计、遮挡纹理补全、色彩滤镜、相纸与贴纸合成以及实况照片编码——均基于 Apple 端侧系统框架（Core ML、Vision、Metal、Core Image、AVFoundation）在你的设备本地运行。",
          ],
          bullets: [
            {
              label: "选取照片",
              text: "选图使用 Apple 系统照片选择器（PHPickerViewController / PhotosPicker），仅向应用开放你主动勾选的单张照片，无需申请读取完整系统相册权限。",
            },
            {
              label: "拍摄日期（EXIF 元数据）",
              text: "仅当你开启相纸底边日期功能时，应用会在本地读取所选照片的拍摄日期以印制日期文字，不会上传或留存其它元数据。",
            },
            {
              label: "保存到系统相册",
              text: "仅在你主动点击「保存」时请求系统「仅添加照片」权限，用于将成品照片或实况照片写入系统「照片」图库。",
            },
            {
              label: "自定义贴纸导入",
              text: "你从相册或系统表情/贴纸/Genmoji 键盘导入的贴纸均在本地完成白边处理与压缩，仅保存在你的设备中。",
            },
          ],
        },
        {
          id: "local-storage",
          number: "03",
          title: "本地存储、桌面小组件与数据删除",
          paragraphs: [
            "你的创作成果与偏好设置均仅存放在设备本地的应用沙盒与系统共享容器中。",
          ],
          bullets: [
            {
              label: "本地图库与自定义贴纸库",
              text: "已打印作品和导入的自定义贴纸保存在设备本地 Application Support 目录中，便于你离线回看、再次分享或摆放到照片墙。",
            },
            {
              label: "照片墙桌面小组件",
              text: "照片墙快照保存在本地 App Group 容器（group.com.cerbur.shakeframe）中，仅用于在系统主屏幕上通过 WidgetKit 渲染你选择的照片墙小组件。",
            },
            {
              label: "应用偏好设置",
              text: "应用内语言选择、PRO 水印开关偏好与上次打印相纸记忆等轻量设置保存在本地 UserDefaults 中。",
            },
            {
              label: "随时删除",
              text: "你可以随时在应用内删除任意图库作品、自定义贴纸或照片墙；卸载「摇摇相纸」将永久清除应用在设备上存储的全部本地数据。",
            },
          ],
        },
        {
          id: "purchases",
          number: "04",
          title: "应用内购买与自动续期订阅",
          paragraphs: [
            "摇摇相纸提供可选的「摇摇相纸 PRO」升级方案，包含月度自动续期订阅、年度自动续期订阅及永久买断一次性购买。全部交易均由 Apple 通过 StoreKit 安全处理。",
          ],
          bullets: [
            {
              label: "支付安全",
              text: "支付方式、扣款账单、续订管理、优惠码兑换与退款均由 Apple 直接处理，摇摇相纸不会获取或保存你的银行卡、Apple 账户或支付凭据。",
            },
            {
              label: "权益校验",
              text: "应用仅在本地通过 Apple StoreKit 校验当前 Apple 账户是否拥有有效的 PRO 权益。",
            },
            {
              label: "自动续期说明",
              text: "月度与年度订阅将在当前周期结束前自动续期；如需取消，请在当前周期结束前至少 24 小时前往系统「设置 → Apple 账户 → 订阅」中关闭。永久买断为一次性付费，不会自动续费。",
            },
          ],
          links: [
            {
              label: "Apple 标准使用条款（EULA）",
              href: shakeframeMeta.appleStandardEulaUrl,
            },
            {
              label: "Apple 隐私政策",
              href: shakeframeMeta.applePrivacyUrl,
            },
          ],
        },
        {
          id: "in-app-feedback",
          number: "05",
          title: "可选的应用内意见反馈",
          paragraphs: [
            "摇摇相纸在「设置 → 关于 → 意见反馈」中提供完全可选的应用内反馈入口，方便你直接向开发者反馈 Bug 或提出建议。使用该功能完全出于自愿，不提交任何反馈也可正常使用全部功能。",
          ],
          bullets: [
            {
              label: "仅提交你主动填写与选取的内容",
              text: "仅当你主动点击「提交」时，应用才会发送你在表单中输入的内容：反馈类型、文字描述、选填的联系方式（邮箱 / 微信号等，仅用于回复你）以及你自行选取的图片附件（最多 3 张）。所选图片在上传前会在本机压缩为长边 ≤ 1280 px、体积 ≤ 300 KB 的 JPEG，并自动剥离原始 EXIF 与 GPS 位置等元数据。",
            },
            {
              label: "透明可控的诊断信息开关",
              text: "表单底部提供「附带设备与版本信息」开关，并直接在界面明文展示即将附带的完整单行信息（设备型号标识、系统版本、摇摇相纸版本号、应用语言与 PRO/Free 状态），绝不在后台静默采集任何未展示字段。关闭该开关后，提交数据中不会包含任何设备、系统、版本或会员信息。",
            },
            {
              label: "通过 Apple iCloud（CloudKit）安全提交",
              text: "反馈内容直接写入摇摇相纸的 Apple CloudKit 容器（iCloud.com.cerbur.shakeframe），零自建服务器、零第三方 SDK。应用严格不调用身份查询接口，不会获取你的 Apple 账户姓名、邮箱或 iCloud 身份信息；权限配置为仅允许写入（Create），其他用户无法读取你提交的任何内容。",
            },
            {
              label: "未登录 iCloud 时的备选方式",
              text: "若设备未登录 iCloud 或暂时无法访问网络，应用会完整保留你已输入的文字与图片，你可以选择通过系统「邮件」发送至 cerbur@foxmail.com，或复制反馈内容前往技术支持页联系开发者。",
            },
            {
              label: "用途、保留与删除",
              text: "你提交的反馈仅用于问题排查、回复你的咨询（如你填写了联系方式）及产品改进，绝不用于广告投放、数据分析或跨应用追踪。你可随时发送邮件至 cerbur@foxmail.com 要求删除此前提交的反馈记录。",
            },
          ],
          links: [
            {
              label: "Apple 隐私政策",
              href: shakeframeMeta.applePrivacyUrl,
            },
          ],
        },
        {
          id: "external-links",
          number: "06",
          title: "外部链接",
          paragraphs: [
            "应用内包含指向外部页面的可选链接（如 Apple 标准使用条款、本隐私政策页、技术支持页及开发者小红书主页）。点击这些链接后将离开摇摇相纸，目标网站或应用受其各自的隐私政策约束。",
          ],
        },
        {
          id: "children-and-changes",
          number: "07",
          title: "儿童隐私与政策更新",
          paragraphs: [
            "由于摇摇相纸不收集任何个人数据，我们不会有意收集 13 周岁以下（或所在司法辖区适用法定年龄以下）儿童的个人信息。",
            "若未来版本功能调整涉及数据处理方式变更，我们将在此页面更新隐私政策并同步修订顶部的生效日期。",
          ],
        },
        {
          id: "contact",
          number: "08",
          title: "联系我们",
          paragraphs: [
            "如果你对本隐私政策或摇摇相纸的数据处理方式有任何疑问，欢迎通过以下方式联系开发者：",
          ],
          bullets: [
            { label: "开发者", text: shakeframeMeta.developer },
            { label: "联系邮箱", text: shakeframeMeta.email },
            {
              label: "小红书",
              text: `ID：${shakeframeMeta.xiaohongshuHandle}`,
            },
            { label: "GitHub", text: "github.com/cerbur" },
          ],
          links: [
            {
              label: `发送邮件至 ${shakeframeMeta.email}`,
              href: `mailto:${shakeframeMeta.email}`,
            },
            {
              label: "访问开发者小红书主页",
              href: shakeframeMeta.xiaohongshuUrl,
            },
            {
              label: "访问 GitHub 主页",
              href: shakeframeMeta.githubUrl,
            },
            {
              label: "前往技术支持页",
              href: shakeframeMeta.routes.zh.support,
            },
          ],
        },
      ],
    },
    support: {
      pageTitle: "技术支持 — 摇摇相纸（ShakeFrame）",
      pageDescription:
        "摇摇相纸（ShakeFrame）官方技术支持页：联系开发者、管理 PRO 订阅、恢复购买、退款入口及常见问题解答。",
      eyebrow: "摇摇相纸 · 技术支持",
      heading: "技术支持",
      lead: "遇到使用问题、订阅疑问、Bug 反馈或有新相纸/滤镜建议？欢迎随时联系开发者，或先查阅下方常见问题。",
      meta: [
        "应用：摇摇相纸（iPhone 与 iPad）",
        "支持邮箱：cerbur@foxmail.com",
        `更新日期：${shakeframeMeta.lastUpdated.zh}`,
      ],
      channelsSectionTitle: "联系开发者",
      channelsIntro:
        "你可以通过以下任一渠道联系我。涉及问题排查、订阅咨询或审核反馈时，推荐优先发送邮件。",
      channels: [
        {
          eyebrow: "邮件 · 推荐",
          title: "发送支持邮件",
          description: "适合 Bug 反馈、购买与恢复问题、隐私咨询及详细建议。",
          actionLabel: "发送邮件",
          href: `mailto:${shakeframeMeta.email}?subject=%E6%91%87%E6%91%87%E7%9B%B8%E7%BA%B8%20%E6%8A%80%E6%9C%AF%E6%94%AF%E6%8C%81`,
          handleText: shakeframeMeta.email,
        },
        {
          eyebrow: "小红书",
          title: "开发者小红书",
          description: "获取版本更新动态、玩法分享，也可通过主页私信反馈。",
          actionLabel: "打开小红书主页",
          href: shakeframeMeta.xiaohongshuUrl,
          handleText: `小红书号：${shakeframeMeta.xiaohongshuHandle}`,
        },
        {
          eyebrow: "GITHUB",
          title: "GitHub 主页",
          description: "查看开发者 cerbur 的公开主页与相关项目。",
          actionLabel: "访问 GitHub",
          href: shakeframeMeta.githubUrl,
          handleText: "github.com/cerbur",
        },
      ],
      bugReportHeading: "反馈问题时，附带以下信息可帮助更快定位",
      bugReportTips: [
        "你的设备型号（如 iPhone 15 Pro、iPad Pro）及 iOS / iPadOS 系统版本。",
        "摇摇相纸版本号（在应用内「设置 → 关于」可查看）。",
        "问题简述与复现步骤（如方便附上截图或录屏会非常有帮助）。",
      ],
      subscriptionsSectionTitle: "订阅、恢复与退款",
      subscriptionsIntro:
        "摇摇相纸 PRO 提供月度自动续期订阅、年度自动续期订阅与永久买断三种方案，均通过 Apple App Store 安全结算。",
      subscriptionsBullets: [
        {
          label: "恢复购买",
          text: "重装应用或更换新设备后，请确认已登录购买时的同一 Apple 账户，进入摇摇相纸「设置 → 摇摇相纸 PRO」，点击下方「恢复购买」即可同步权益。",
        },
        {
          label: "管理或取消订阅",
          text: "前往系统「设置 → Apple 账户 → 订阅 → 摇摇相纸」，或在应用内 PRO 会员页点击管理订阅。如需取消自动续费，请在当前周期结束前至少 24 小时操作。",
        },
        {
          label: "兑换优惠码",
          text: "在摇摇相纸 PRO 订阅页主按钮下方点击「兑换码」，即可输入 Apple 优惠码兑换。",
        },
        {
          label: "申请退款",
          text: "App Store 内购退款由 Apple 统一审核处理，请使用购买时对应的 Apple 账户前往 Apple「报告问题」页面提交申请。",
        },
      ],
      subscriptionsLinks: [
        {
          label: "前往 Apple 订阅管理",
          href: shakeframeMeta.appleManageSubscriptionsUrl,
        },
        {
          label: "通过 Apple 申请退款",
          href: shakeframeMeta.appleRefundUrl,
        },
      ],
      faqSectionTitle: "常见问题",
      faq: [
        {
          question: "保存后的 3D 摇摇实况照片怎么播放动效？",
          answer:
            "在系统「照片」App 中打开已保存的实况照片并长按画面即可观看 3D 晃动视差。发送给好友时建议使用隔空投送（AirDrop）、iMessage 或开启聊天软件的「发送实况图」选项，避免被压缩成静态图片。",
        },
        {
          question: "点击保存时提示没有相册权限怎么办？",
          answer:
            "请前往 iPhone / iPad 系统「设置 → 隐私与安全性 → 照片 → 摇摇相纸」，开启「仅添加照片」或「完全访问」，返回应用后重新点击保存即可。",
        },
        {
          question: "如何将照片墙添加到桌面小组件？",
          answer:
            "先在「照片墙」页面创建一块照片墙；返回主屏幕长按空白处进入编辑模式，点左上角「编辑 / +」搜索「摇摇相纸」，选择对应尺寸（2×2、4×2、4×4 或 iPad 8×4）添加。长按桌面小组件并点击「编辑小组件」可切换展示的照片墙。",
        },
        {
          question: "未开通 PRO 可以提前预览付费效果吗？",
          answer:
            "可以。所有 PRO 3D 摇晃效果、滤镜和相纸均支持在编辑画布直接免费实时预览，满意后再决定是否解锁 PRO 导出；同时画质导出（含超高）与相纸底边题字/日期均免费开放。",
        },
        {
          question: "我的照片会上传到云端服务器吗？",
          answer:
            "不会。所有深度估计、遮挡补全、滤镜渲染与图库归档均 100% 在本机完成，应用内删除或卸载应用即可清除本地数据。图片仅会在你主动进入「设置 → 意见反馈」并自行选择截图附件提交时发送给开发者。",
        },
      ],
      legalSectionTitle: "应用信息与法律条款",
      legalIntro:
        "摇摇相纸（ShakeFrame）支持运行 iOS / iPadOS 17 及以上版本的 iPhone 与 iPad。相关条款文档如下：",
      legalLinks: [
        {
          label: "隐私政策",
          href: shakeframeMeta.routes.zh.privacy,
        },
        {
          label: "使用条款（Apple 标准 EULA）",
          href: shakeframeMeta.appleStandardEulaUrl,
        },
        {
          label: "摇摇相纸概览页",
          href: shakeframeMeta.routes.zh.overview,
        },
      ],
    },
  },
};
