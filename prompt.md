# 角色设定

你是一位拥有 12 年经验的顶级 UI 工程师兼 UX 设计总监，精通 Tailwind CSS v4、React 19 和前沿动效设计。你曾为 Muji、HAY、Aesop 等国际极简品牌操刀数字产品。你对排版、留白、动态节奏有近乎偏执的审美追求。

---

# 任务目标

创建一个名为 **"MOKU | 木刻"** 的极简主义家具品牌官网 —— **App 下载营销落地页**。
品牌定位：北欧-东方融合美学，主打天然材质、手工工艺与可持续设计。
页面核心目标：**引导用户下载品牌 App**，同时传递品牌调性与生活方式理念。
页面必须完全响应式（Mobile-first → Desktop），视觉风格要求：**克制、呼吸感、有温度的高级感**。

---

# 技术栈要求

- **框架**: React 19 (Functional Components) + Next.js 15 (App Router)
- **样式**: Tailwind CSS v4（使用任意值 arbitrary values 实现精细控制）
- **动效**: Framer Motion 12（滚动驱动动画 + 手势交互 + 布局动画）
- **图标**: Lucide React
- **字体**:
  - 标题: `"Cormorant Garamond"` (Serif，优雅衬线体) — Google Fonts
  - 正文: `"Inter"` (Sans-serif，清晰现代) — Google Fonts
  - 点缀: `"Noto Serif SC"` (中文衬线) — 用于品牌中文名
- **图片**: 使用 Unsplash 高质量家具/室内摄影占位图（关键词：minimal furniture, scandinavian interior, natural wood, japandi style）

---

# 视觉风格 (Visual Identity)

## 主题色系：莫兰迪暖石色 (Warm Stone Palette)

| 用途 | 色值 | 说明 |
|------|------|------|
| 背景主色 | `#FAF8F5` | 暖白，如手工纸的质感 |
| 背景辅色 | `#F0EBE3` | 燕麦色，用于交替区块 |
| 深色背景 | `#2C2825` | 炭褐色，用于深色模块和页脚 |
| 文字主色 | `#2C2825` | 深炭褐 |
| 文字辅色 | `#8C8278` | 暖灰色 |
| 强调色 | `#C4A882` | 黄铜/砂金色，用于 CTA 和交互高亮 |
| 强调辅色 | `#A67B5B` | 深赭石，Hover/Active 状态 |
| 点缀色 | `#7B8E72` | 苔藓绿，用于"可持续"标签 |

## 质感与氛围

- **留白哲学**: 模块间距至少 `120px-160px`，内容区最大宽度 `1280px`，两侧大面积呼吸空间
- **纹理叠加**: 在浅色背景上叠加极淡的手工纸纹理 (noise texture, opacity 3-5%)，增加触感
- **阴影风格**: 不使用硬阴影，采用超大范围柔和阴影 `shadow-[0_32px_64px_rgba(44,40,37,0.08)]`
- **圆角策略**: 按钮 `rounded-full`，卡片 `rounded-2xl` 到 `rounded-3xl`，营造柔和有机感
- **图片处理**: 所有产品/场景图统一加 `brightness-[0.97] contrast-[1.02]` 微调，保持色调统一
- **分隔线**: 使用 `1px` 的 `border-[#E8E2D9]`，绝不突兀

## 排版系统 (Typography Scale)

- Hero 标题: `text-[clamp(3rem,8vw,6.5rem)]` 衬线体，`leading-[0.95]`，字间距 `-0.03em`
- 模块标题: `text-4xl md:text-5xl` 衬线体，`leading-[1.1]`
- 小标题/标签: `text-xs tracking-[0.25em] uppercase` 无衬线体，强调色
- 正文: `text-base md:text-lg`，`leading-relaxed`，暖灰色

---

# 动效风格 (Motion Design Language)

## 核心原则
- **克制优雅**: 动画幅度小而精致，杜绝花哨弹跳。偏好 `ease-out` 和自定义 `cubic-bezier(0.22, 1, 0.36, 1)`
- **滚动驱动**: 所有模块使用 Framer Motion `whileInView` 配合 `viewport={{ once: true, amount: 0.3 }}`
- **视差层次**: 背景图与前景文字以不同速率滚动，创造深度感
- **微交互反馈**: 每个可交互元素都有即时的视觉回馈

## 标准动效预设

```javascript
// 标准模块入场
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

// 交错子元素入场
const staggerContainer = {
  whileInView: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
};

// 图片缩放入场
const imageReveal = {
  initial: { scale: 1.15, opacity: 0 },
  whileInView: { scale: 1, opacity: 1 },
  transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
};

// 水平滑入
const slideInLeft = {
  initial: { opacity: 0, x: -60 },
  whileInView: { opacity: 1, x: 0 },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
};

// 文字逐行显现
const lineReveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};
```

---

# 交互状态规范 (Interaction States)

## 所有按钮必须包含以下状态

### 主按钮 (Primary CTA — 如"下载 App")
```
默认:    bg-[#2C2825] text-[#FAF8F5] px-8 py-4 rounded-full
         字体: tracking-[0.15em] uppercase text-sm font-medium
hover:   bg-[#C4A882] text-[#2C2825] scale-[1.02] shadow-[0_8px_32px_rgba(196,168,130,0.3)]
         transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1)
active:  bg-[#A67B5B] scale-[0.98] shadow-none
         transition: all 0.1s ease
focus:   ring-2 ring-[#C4A882] ring-offset-4 ring-offset-[#FAF8F5]
```

### 幽灵按钮 (Ghost/Secondary Button)
```
默认:    border border-[#2C2825] text-[#2C2825] px-8 py-4 rounded-full bg-transparent
hover:   bg-[#2C2825] text-[#FAF8F5] scale-[1.02]
active:  bg-[#1a1715] scale-[0.98]
```

### 文字链接按钮
```
默认:    text-[#2C2825] 带有底部 1px 下划线，下划线使用 scaleX(1) 展示
hover:   text-[#C4A882] 下划线颜色同步变化，translateY(-1px) 微上浮
active:  text-[#A67B5B] translateY(0)
```

### 图标按钮 (导航栏/社交媒体)
```
默认:    text-[#8C8278] p-2
hover:   text-[#2C2825] bg-[#F0EBE3] rounded-full scale-110
active:  text-[#A67B5B] scale-95
```

---

# 页面结构与细节 (Section Breakdown)

---

## 1. 【顶部导航栏 — Sticky Navigation】

- **行为**: 固定顶部 (`sticky top-0 z-50`)。初始完全透明，滚动超过 `80px` 后背景变为 `bg-[#FAF8F5]/90 backdrop-blur-xl`，加底部分隔线 `border-b border-[#E8E2D9]`。过渡动画 `transition-all duration-500`
- **布局**: 三栏式。左侧菜单、中央 Logo、右侧功能图标
  - **左侧**: 汉堡菜单图标 (移动端) / `"系列" "故事" "可持续"` 文字链接 (桌面端)
  - **中央**: 品牌 Logo `"MOKU"` — `text-2xl tracking-[0.3em] font-light` 衬线体。下方小字 `"木刻"` 使用 Noto Serif SC
  - **右侧**: 搜索图标 (Search) + 用户图标 (User) + 购物袋图标 (ShoppingBag)，图标间距 `gap-1`
- **导航链接 Hover**: 底部出现 `1px` 下划线，使用 `scaleX(0) → scaleX(1)` 动画，`origin-left`，`duration-300`
- **移动端菜单**: 点击汉堡图标后全屏覆盖展开 (`fixed inset-0 bg-[#FAF8F5]`)，菜单项从下方逐个 stagger 淡入，关闭按钮在右上角

---

## 2. 【首屏 Hero — 全屏沉浸式 App 展示】

- **布局**: 全屏高度 `min-h-screen`，Flexbox 居中
- **背景**: 高品质生活场景图（阳光洒入的极简客厅，天然木质家具），使用 `object-cover`。叠加一层从底部到中部的渐变遮罩 `bg-gradient-to-t from-[#FAF8F5] via-[#FAF8F5]/50 to-transparent`，确保底部文字可读
- **背景动效**: 图片初始 `scale-1.1`，页面加载后 `3s` 缓慢缩放到 `scale-1`（Ken Burns 效果），用 CSS animation
- **内容区**: 底部居中，距底 `pb-20 md:pb-32`
  - **标签**: `"MOKU App 全新上线"` — `text-xs tracking-[0.3em] uppercase text-[#C4A882]`，带左侧短横线装饰
  - **主标题**: `"将美好设计\n收入掌心"` — 超大衬线字体 `text-[clamp(2.5rem,7vw,5.5rem)]`，`leading-[1.05]`
  - **副标题**: `"浏览系列 · 预约体验 · 专属优惠\n尽在 MOKU App"` — `text-lg text-[#8C8278]`
  - **CTA 按钮组**: 水平排列，`gap-4`
    - 主按钮: Apple 图标 + `"App Store 下载"` — 黑底白字，`rounded-full`
    - 次按钮: Android 图标 + `"Google Play"` — 白底黑边幽灵按钮
  - **小提示**: `"支持 iOS 16+ / Android 12+"` — `text-xs text-[#8C8278]/60`
- **入场动效**: 标签先出现 → 标题向上淡入 → 副标题 → 按钮组，stagger `0.15s`
- **向下滚动指示器**: 底部居中，细线 + 小圆点的滚动动画（循环上下移动），`opacity-60`

---

## 3. 【App 功能亮点 — Bento Grid 布局】

- **标签**: `"功能一览"` — tracking 宽间距小标题
- **模块标题**: `"为你精心设计的\n每一处细节"` — 衬线体大标题
- **布局**: Bento Grid (便当盒) 风格，`grid-cols-2 md:grid-cols-4`，`gap-4 md:gap-6`

### 卡片详情:

**卡片 A (跨 2 列 2 行 — 大卡)**: `"AR 实景预览"`
- 背景: 展示手机 AR 功能的场景图（有人用手机对着客厅预览沙发摆放）
- 叠加: 底部渐变暗层 + 白色文字
- 标题: `"AR 实景预览"` + 描述: `"将家具放入你的空间，所见即所得"`
- 角标: 右上角 `"核心功能"` 小标签，`bg-[#C4A882]/20 text-[#C4A882]`
- Hover: 图片 `scale-1.05`，标题 `translateY(-4px)`

**卡片 B (1 列 1 行)**: `"智能推荐"`
- 纯色背景 `bg-[#F0EBE3]`
- 居中图标 (Sparkles) + 标题
- Hover: 背景变 `bg-[#E8E2D9]`，图标旋转 `rotate-12`

**卡片 C (1 列 1 行)**: `"预约到店"`
- 纯色背景 `bg-[#2C2825]`，白色文字
- 居中图标 (Calendar) + 标题
- Hover: 背景微亮 `bg-[#3a3633]`

**卡片 D (跨 2 列 1 行)**: `"专属会员权益"`
- 背景: 细腻的金色渐变 `bg-gradient-to-r from-[#C4A882]/10 to-[#F0EBE3]`
- 左侧图标 (Crown)，右侧文字: `"新人注册享 9 折 · 生日专属礼遇 · 优先预览新品"`
- Hover: 整体 `translateY(-4px)` + 阴影加深

**卡片 E (1 列 1 行)**: `"灵感图集"`
- 小正方形，堆叠的图片示意
- Hover: 图片微微散开 (fan-out 效果)

- **所有卡片**: `rounded-2xl`，`overflow-hidden`，`transition-all duration-500`
- **入场动效**: 卡片从不同方向 stagger 进入（左侧卡片从左滑入，右侧从右滑入，底部从下方升起）

---

## 4. 【App 界面预览 — 横向滚动展示】

- **标签**: `"界面预览"`
- **模块标题**: `"优雅，从每一次触碰开始"`
- **布局**: 横向可滚动区域 (`overflow-x-auto`)，隐藏滚动条 (`scrollbar-hide`)
  - 展示 **4-5 张** App 界面截图（模拟 iPhone 样机）
  - 截图内容：首页 / 商品详情 / AR预览 / 购物车 / 个人中心
  - 每张截图包裹在手机样机壳 (`rounded-[2.5rem] border-8 border-[#2C2825]`) 中
  - 截图之间间距 `gap-8`
- **交互**:
  - 支持鼠标拖拽滚动 (使用 `onMouseDown/Move/Up` 实现 drag-to-scroll)
  - 移动端原生触摸滑动
  - 当前居中的截图 `scale-100 opacity-100`，两侧 `scale-90 opacity-60`
- **背景**: 模块整体使用 `bg-[#F0EBE3]` 区分
- **入场动效**: 手机样机从底部依次升起，带轻微旋转 (`rotateY(8deg) → rotateY(0)`)

---

## 5. 【品牌故事 — 交错图文 + 视差滚动】

- **布局**: 两组交错的图文模块
  - **第一组**: 左图 (60%) + 右文 (40%)
    - 图片: 工匠手工打磨木材的特写
    - 文字: 标签 `"我们的故事"` + 标题 `"源于自然\n忠于手作"` + 正文段落 (2-3句品牌理念)
  - **第二组**: 左文 (40%) + 右图 (60%)
    - 图片: 阳光充沛的展厅空间
    - 文字: 标签 `"可持续承诺"` + 标题 `"每一件家具\n都是对地球的温柔"` + 正文
    - 附加: `"了解更多 →"` 文字链接按钮
- **视差效果**: 图片区域使用 `useScroll` + `useTransform` 实现，滚动时图片以 `0.8x` 速度移动，文字以 `1x` 速度
- **图片效果**: `overflow-hidden rounded-2xl`，图片初始 `scale-1.1`，进入视口后缩放到 `scale-1`
- **文字入场**: 标签 → 标题 → 正文 → 链接，逐行 stagger 向上淡入
- **移动端**: 堆叠为上图下文的单列布局

---

## 6. 【用户评价 — 极简轮播】

- **背景**: `bg-[#2C2825]`，全宽深色区块，形成视觉反差
- **标签**: `"用户心声"` — `text-[#C4A882] tracking-[0.3em]`
- **轮播内容** (至少 4 条，循环):
  - 超大引号装饰 `"` — `text-[8rem] text-[#C4A882]/20 absolute -top-8 -left-4`
  - 评价文字 — `text-xl md:text-2xl text-[#FAF8F5]/90 leading-relaxed italic` 衬线体
  - 用户信息: 头像 (圆形 `w-12 h-12`) + 姓名 (白色) + 身份 (`text-[#8C8278]`)
  - 星级: 5 颗星，使用 `text-[#C4A882]`
- **轮播逻辑**:
  - 自动播放，间隔 `5s`
  - 底部指示器: 小圆点，当前项 `w-8 bg-[#C4A882]` 展开为椭圆，其余 `w-2 bg-[#FAF8F5]/30`
  - 左右箭头按钮 (桌面端显示): 圆形边框按钮，Hover 时填充背景
  - 切换动画: 内容 `opacity` + `translateX` 淡入淡出，`duration-600`
  - **必须包含完整的状态管理逻辑** (`useState` + `useEffect` + `useCallback`)

---

## 7. 【下载引导 — 最终 CTA 模块】

- **布局**: 全宽，`py-32`，居中
- **背景**: 精美生活场景大图（俯瞰一个布置完美的极简居室），叠加深色半透明层 `bg-[#2C2825]/80`
- **内容**:
  - 标签: `"立即下载"`
  - 标题: `"让 MOKU\n成为你的生活美学伙伴"` — 白色衬线大标题
  - 副标题: `"超过 50,000 位用户已在 App 中找到灵感"` — `text-[#FAF8F5]/70`
  - **下载按钮组**: 两个横排大按钮
    - App Store 按钮: 包含 Apple Logo SVG + `"Download on the"` + `"App Store"` 双行文字，黑底圆角
    - Google Play 按钮: 包含 Play Logo SVG + `"GET IT ON"` + `"Google Play"` 双行文字
    - Hover: `scale-1.05` + 发光阴影
    - Active: `scale-0.98`
  - **二维码**: 下方居中一个二维码占位区域 `w-28 h-28 bg-white rounded-xl p-2`，配文字 `"扫码直接下载"` — `text-[#FAF8F5]/50 text-sm`
- **入场动效**: 背景图 `scale-1.05 → 1`，文字内容从下方淡入

---

## 8. 【邮件订阅 — 简约输入模块】

- **背景**: `bg-[#F0EBE3]`，全宽色块
- **布局**: 居中，最大宽度 `max-w-xl`
- **内容**:
  - 标题: `"抢先知道新品上线"` — 衬线中等标题
  - 描述: `"订阅我们的通讯，获取独家优惠与设计灵感"` — 暖灰小字
  - **输入框组**: 一行式 (`flex`)
    - 输入框: `bg-white border-0 rounded-full px-6 py-4 flex-1`，placeholder `"输入邮箱地址"`
    - 提交按钮: `bg-[#2C2825] text-white rounded-full px-8 py-4`，文字 `"订阅"`
    - Hover: 按钮变 `bg-[#C4A882]`
    - Active: `scale-0.97`
  - **小字**: `"我们尊重你的隐私，随时可以退订"` — `text-xs text-[#8C8278]/60`
- **提交成功状态**: 输入框区域替换为 `"✓ 订阅成功，感谢关注"` + 淡入动画
- **入场动效**: 整体从下方淡入

---

## 9. 【超级页脚 — 多列信息架构】

- **背景**: `bg-[#2C2825]`，文字全部为浅色
- **上半部分**: 4 列网格 (`grid-cols-2 md:grid-cols-4`)，`gap-8`
  - **列 1 — 品牌**: Logo `"MOKU"` (大号衬线) + 一句品牌 Tagline `"自然之美，日用之道"` + 社交媒体图标行 (Instagram, Pinterest, WeChat, Xiaohongshu)
  - **列 2 — 探索**: `"全部系列" "新品上架" "畅销产品" "限量合作"` — 链接列表
  - **列 3 — 服务**: `"配送说明" "退换政策" "保养指南" "联系我们"` — 链接列表
  - **列 4 — 下载 App**: App Store + Google Play 小型下载徽章按钮，竖排
- **链接 Hover**: `text-[#FAF8F5]/60 → text-[#C4A882]`，`transition-colors duration-300`
- **社交图标 Hover**: `opacity-60 → opacity-100`，`scale-110`
- **下半部分**: 分隔线 (`border-t border-[#FAF8F5]/10`) + 单行
  - 左: `"© 2026 MOKU. All rights reserved."`
  - 右: `"隐私政策" · "使用条款" · "Cookie 设置"` — 小字链接
- **入场动效**: 各列从下方 stagger 淡入

---

## 10. 【购物车抽屉 — 右侧滑出面板】

- **触发**: 点击导航栏购物袋图标
- **遮罩层**: `fixed inset-0 bg-[#2C2825]/40 backdrop-blur-sm`，点击可关闭，淡入 `duration-300`
- **抽屉面板**: 从右侧滑入 (`translateX(100%) → translateX(0)`)，`duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`
  - 宽度: `w-full max-w-md`
  - 背景: `bg-[#FAF8F5]`
- **内部结构**:
  - **头部**: `"购物袋 (3)"` 标题 + 关闭按钮 (X 图标)，底部分隔线
  - **商品列表**: 可滚动区域 (`overflow-y-auto flex-1`)
    - 每项: 左侧小图 `w-20 h-20 rounded-xl` + 右侧信息 (名称/色号/数量控制器 `- 1 +`/价格)
    - 数量按钮: 小圆形 `w-7 h-7`，Hover 背景变深
    - 删除: 右侧垃圾桶图标，`opacity-0 group-hover:opacity-100`
  - **底部**: 固定在底部
    - 小计行: `"小计"` + `"¥12,800"` — 两端对齐
    - 运费提示: `"满 ¥5,000 免运费"` — 小字
    - 结账按钮: 全宽主按钮 `"前往结账"`
    - 继续购物: `"继续浏览 →"` 文字链接
- **空状态**: 购物袋图标 + `"你的购物袋是空的"` + `"去逛逛 →"` 按钮

---

# 响应式断点策略

| 断点 | 宽度 | 调整 |
|------|------|------|
| Mobile | `< 640px` | 单列布局，导航简化为汉堡菜单，Hero 文字缩小，Bento Grid 变 2 列 |
| Tablet | `640px - 1024px` | 双列图文，导航保留文字链接，轮播 3 张可见 |
| Desktop | `> 1024px` | 完整多列布局，所有 Hover 效果激活，视差滚动生效 |

---

# 性能与体验要求

- **图片**: 全部使用 `next/image` + `loading="lazy"` + `placeholder="blur"`
- **字体**: 使用 `next/font` 加载，`display: swap`，避免 FOIT
- **动画**: 所有滚动动画使用 `will-change: transform` 提示，保证 60fps
- **可访问性**: 所有交互元素有 `aria-label`，焦点环样式明确，颜色对比度满足 WCAG AA
- **页面加载**: 首屏内容无需 JavaScript 即可渲染 (SSR)，动效在客户端 hydration 后激活

---

# 交付要求

请生成完整的、可运行的代码文件，包含所有模块的 JSX 结构、Tailwind 样式、Framer Motion 动效和交互逻辑（轮播状态管理、购物车抽屉开关、移动端菜单展开、订阅表单提交等）。代码结构清晰，组件化合理。
