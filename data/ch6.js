window.NET_REVIEW = window.NET_REVIEW || {};
window.NET_REVIEW.chapters = window.NET_REVIEW.chapters || {};

window.NET_REVIEW.chapters[6] = {
  id: 6,
  title: "第六章 应用层",
  desc: "已融合第 6 章完整课件（159 页）、Drive 补传老师版提纲权威归属（确认实例 9 为老师权威例题，upload-b69388ec.docx 与 upload.docx 为同学资料）及 ChatGPT 历史第 1 次测验第 23~25 题要点。已确认雨课堂无第 6 章作业，本章以官方课件与老师版提纲为准（第 8 版教材 PDF 截断于第 140 页未涵盖第 6 章）。",
  mapItems: [
    {
      id: "m6-1",
      title: "6.1 应用层主要协议、作用与传输层协议/端口对照（老师版权威重点）",
      tags: ["focus"],
      sourceTags: ["dadca60f", "b69388ec", "student", "supplement"],
      desc: "HTTP(TCP 80)、HTTPS(TCP 443)、FTP(TCP 21/20)、TFTP(UDP 69)、TELNET(TCP 23)、SMTP(TCP 25)、POP3/IMAP(TCP)、DNS(UDP为主/TCP 53)、DHCP(UDP 67/68)、SNMP(UDP 161/162)。",
      pastRef: "",
      source: "Drive补传（计网复习提纲-老师版-12-16.docx = upload-dadca60f.docx，Ch6 权威重点）；此前补传课件（第6章课件：8___-_6_-___-new.pptx）；upload-b69388ec.docx & upload.docx（同学资料，Ch6）"
    },
    {
      id: "m6-2",
      title: "6.2 域名系统 DNS：域名结构、4 种域名服务器与解析过程（老师版权威重点）",
      tags: ["focus", "prin"],
      sourceTags: ["dadca60f", "b69388ec", "supplement"],
      desc: "层次树状域名与区(zone)；4 种域名服务器（根、顶级 TLD、权限、本地）；13 组根服务器与任播；主机→本地递归查询，本地→根/TLD/权限迭代查询；高速缓存与 TTL。",
      pastRef: "",
      source: "Drive补传（计网复习提纲-老师版-12-16.docx，Ch6 权威重点“域名服务器分为哪四种”）；此前补传课件（第6章课件，6.1 节教学重难点）；ChatGPT历史第1次测验（第23题要点）"
    },
    {
      id: "m6-3",
      title: "6.3 文件传送协议 FTP（双连接）与 TFTP / TELNET",
      tags: ["prin"],
      sourceTags: ["dadca60f", "b69388ec", "supplement"],
      desc: "FTP 基于 TCP 建立两条并行连接：控制连接（端口 21，全程打开）与数据连接（端口 20，动态建链传完即关）；TFTP 基于 UDP；TELNET 基于 TCP 并用 NVT 屏蔽系统差异。",
      pastRef: "",
      source: "此前补传课件（第6章课件：8___-_6_-___-new.pptx，6.2 & 6.3 节）；Drive补传（计网复习提纲-老师版-12-16.docx，Ch6）"
    },
    {
      id: "m6-4",
      title: "6.4 WWW、URL、HTTP/1.0 与 HTTP/1.1 持续连接、报文与 Cookie",
      tags: ["focus", "prin", "calc"],
      sourceTags: ["dadca60f", "b69388ec", "student", "supplement"],
      desc: "HTTP 面向事务、基于 TCP、无连接、无状态（用 Cookie 跟踪）；HTTP/1.0 非持续连接（2RTT+传输时间）vs HTTP/1.1 持续连接（非流水/流水线）；请求/响应报文结构与 1xx~5xx 状态码。",
      pastRef: "",
      source: "此前补传课件（第6章课件：8___-_6_-___-new.pptx，6.4 节）；Drive补传（计网复习提纲-老师版-12-16.docx，Ch6）；upload-b69388ec.docx & upload.docx（同学资料，Ch6）；ChatGPT历史第1次测验（第24题要点）"
    },
    {
      id: "m6-5",
      title: "6.5 HTTP 代理服务器（万维网高速缓存）工作流程",
      tags: ["prin"],
      sourceTags: ["b69388ec", "student", "supplement"],
      desc: "代表浏览器发 HTTP 请求：缓存命中直接返回以降低外网链路负载与时延；未命中则代向源点服务器获取、本地复制缓存再返回浏览器。",
      pastRef: "",
      source: "此前补传课件（第6章课件：8___-_6_-___-new.pptx，6.4.3 节代理服务器 5 步）；upload-b69388ec.docx & upload.docx（同学资料，Ch6）"
    },
    {
      id: "m6-6",
      title: "6.6 电子邮件（SMTP / POP3 / IMAP / Web 邮件）与 DHCP",
      tags: ["prin", "calc"],
      sourceTags: ["supplement"],
      desc: "SMTP（TCP 25，“推”发邮件，三阶段）；POP3（“拉”，读后默认删）vs IMAP（联机双向同步、可仅下首部）；Web 邮件（浏览器用 HTTP，服务器间用 SMTP）；DHCP（UDP 67/68、9 步交互、租期 T1=0.5T / T2=0.875T、中继代理）。",
      pastRef: "",
      source: "此前补传课件（第6章课件：8___-_6_-___-new.pptx，6.5 & 6.6 节教学重点）；ChatGPT历史第1次测验（第25题要点）"
    },
    {
      id: "m6-7",
      title: "6.7 综合大题：浏览器访问网站全过程各层协议及作用（老师版实例 9）",
      tags: ["focus", "prin", "hw"],
      sourceTags: ["dadca60f", "b69388ec", "student", "supplement"],
      desc: "按 TCP/IP 模型从应用层到网际层逐层写出访问网站用到的 7 个核心协议（HTTP、DNS、TCP、UDP、IP、ICMP、ARP）及其具体作用。",
      pastRef: "往届参考（同学资料 upload.docx 备注）：“（这道例题我们考了简答题）”。",
      source: "Drive补传（计网复习提纲-老师版-12-16.docx，实例 9 权威重点）；upload-b69388ec.docx & upload.docx（同学资料，Ch6-2）"
    }
  ],

  cards: [
    {
      id: "ch6-c1",
      tags: ["focus"],
      front: "应用层常见协议有哪些？各自作用及基于什么传输层协议？",
      back: "• DNS（域名系统）：域名解析为 IP → UDP（主要）、TCP（端口 53）。\n• HTTP / HTTPS（超文本传输协议）：浏览器与 Web 服务器间传输网页（HTTPS 加密）→ TCP（端口 80 / 443）。\n• FTP（文件传输协议）：异构系统间交互式文件上传下载 → TCP（控制 21、数据 20）；TFTP → UDP（端口 69）。\n• SMTP（简单邮件传送协议）：发邮件（UA→服务器、服务器→服务器，“推”）→ TCP（端口 25）。\n• POP3 / IMAP（邮件读取协议）：收邮件（“拉”）→ TCP。\n• DHCP（动态主机配置协议）：动态配置 IP、掩码、默认网关、DNS IP → UDP（服务器 67、客户 68）。\n• TELNET（远程终端协议）：远程登录（NVT 格式）→ TCP（端口 23）。\n• SNMP（简单网络管理协议）：网络设备监控管理 → UDP（端口 161/162）。",
      pastRef: "",
      correction: "",
      helper: "记忆技巧：只记走 UDP 的少数派——DNS(主)、DHCP、TFTP、SNMP，其余核心应用层协议基本走 TCP。",
      source: "Drive补传（计网复习提纲-老师版-12-16.docx，Ch6 权威重点）；此前补传课件（第6章课件 & 第5章课件端口表）；upload.docx（同学资料，Ch6-1）"
    },
    {
      id: "ch6-c2",
      tags: ["focus", "prin"],
      front: "域名服务器分为哪四种？简述 DNS 的递归查询、迭代查询及高速缓存作用（第 6 章课件 6.1 节）。",
      back: "四种域名服务器：\n① 根域名服务器（最高层，全球 13 组/13 个 IP，采用任播 anycast；不直接把域名转为最终 IP，而是告知下一步应查哪台顶级域名服务器）；\n② 顶级域名服务器（TLD，管理在其下注册的所有二级域名）；\n③ 权限域名服务器（管辖一个“区 zone”，保存该区主机域名到 IP 的映射）；\n④ 本地域名服务器（又称默认域名服务器，主机发出查询的首站）。\n解析过程：主机向本地域名服务器通常采用【递归查询】；本地域名服务器向根、顶级、权限域名服务器通常采用【迭代查询】（每次返回下一步该问谁的 IP，减轻根服务器负担）。\n高速缓存：存放最近用过的域名映射并设计时器（TTL），大幅减轻根服务器负荷并减少查询报文数量。",
      pastRef: "",
      correction: "",
      helper: "注意课件强调：DNS 服务器管辖单位是“区(zone)”而不是“域(domain)”，一个域可划分为一个或多个区。",
      source: "Drive补传（计网复习提纲-老师版-12-16.docx，Ch6 权威重点）；此前补传课件（第6章课件，6.1.3 节）；ChatGPT历史第1次测验（第23题要点：DNS）"
    },
    {
      id: "ch6-c3",
      tags: ["prin"],
      front: "FTP 的基本工作原理是什么？为什么使用两个 TCP 连接和两个熟知端口？",
      back: "FTP 采用客户-服务器方式，使用 TCP 可靠传输（一个主进程监听端口 21 接收请求，并发创建从属进程处理单个客户）。\n两条并行 TCP 连接：\n① 控制连接（熟知端口 21）：在整个会话期间一直保持打开，传输客户发出的控制命令与传送请求。\n② 数据连接（熟知端口 20）：收到文件传输请求后由控制进程动态创建，专门传送文件内容，传送完毕立即释放关闭。\n对比 TFTP：TFTP 基于 UDP，需自带差错改正，不支持交互/列目录/身份鉴别，但代码占内存小。",
      pastRef: "",
      correction: "",
      helper: "控制信息与文件数据分离（带外控制），便于传输大文件时仍能通过控制连接发送中止等指令。",
      source: "此前补传课件（第6章课件，6.2 节）；Drive补传（计网复习提纲-老师版-12-16.docx，Ch6）"
    },
    {
      id: "ch6-c4",
      tags: ["focus", "prin", "calc"],
      front: "HTTP 的主要特点是什么？对比 HTTP/1.0 非持续连接与 HTTP/1.1 持续连接（非流水/流水线），并写出 5 大类状态码。",
      back: "HTTP 特点：面向事务的应用层协议；基于 TCP 可靠传送，但 HTTP 本身是无连接、无状态的（用 Cookie 跟踪用户状态，服务器通过 Set-Cookie 分配识别码）。\n连接方式与时间开销：\n• HTTP/1.0 非持续连接：每请求 1 个文档都要新建 TCP 连接，所需时间 ≥ 2 RTT + 文档传输时间（1 主页 + 10 图需 ≥ 22 RTT + 11 文档传输时间），服务器负担重。\n• HTTP/1.1 持续连接：响应后保持 TCP 连接复用：\n  - 非流水线：收到前一个响应再发下一个请求（1 主页 + 10 图需 ≥ 2 RTT + 10 RTT + 11 文档传输时间 = 12 RTT + 11 传输时间）；\n  - 流水线：不等前响应即可连续发请求，效率最高。\n响应状态码 5 大类：1xx 通知信息；2xx 成功（如 202）；3xx 重定向；4xx 客户差错（400 错误请求、404 找不到）；5xx 服务器差错。",
      pastRef: "",
      correction: "",
      helper: "URL 一般形式：<协议>://<主机>:<端口>/<路径>（HTTP 默认端口 80 可省；路径区分大小写，协议和主机不区分）。",
      source: "此前补传课件（第6章课件，6.4.2 & 6.4.3 节）；Drive补传（计网复习提纲-老师版-12-16.docx，Ch6）；upload.docx（同学资料，Ch6-2）；ChatGPT历史第1次测验（第24题要点：HTTP）"
    },
    {
      id: "ch6-c5",
      tags: ["prin"],
      front: "HTTP 代理服务器（万维网高速缓存）的作用和 5 步工作流程是什么？",
      back: "作用：又称万维网高速缓存，代表浏览器发出 HTTP 请求；缓存常用对象可大幅减少外网接入链路通信量、降低访问时延，也可隐藏客户端真实 IP 实现访问控制。\n课件 5 步工作流程：\n(1) 浏览器访问互联网服务器时，先与校园网高速缓存（代理服务器）建 TCP 连接并发送 HTTP 请求；\n(2) 若高速缓存已存放请求对象，直接封装 HTTP 响应返回浏览器；\n(3) 若未存放，高速缓存代表浏览器与源点服务器建 TCP 连接并转发 HTTP 请求；\n(4) 源点服务器将对象放入 HTTP 响应返回给高速缓存；\n(5) 高速缓存先复制到本地存储留待后用，再通过已建 TCP 连接返回给浏览器。",
      pastRef: "",
      correction: "",
      helper: "代理服务器同时充当双重身份：对浏览器而言它是“服务器”，对源点服务器而言它是“客户”。",
      source: "此前补传课件（第6章课件，6.4.3 节代理服务器）；upload-b69388ec.docx & upload.docx（同学资料，Ch6）"
    },
    {
      id: "ch6-c6",
      tags: ["prin"],
      front: "简述电子邮件系统三构件、SMTP/POP3/IMAP 与 Web 邮件的协议分工（第 6 章课件 6.5 节）。",
      back: "三大构件：用户代理（UA，邮件客户端）、邮件服务器（同时充当客户与服务器）、邮件发送和读取协议。\n协议分工：\n• SMTP（TCP 端口 25）：基于 ASCII 文本，采用“推(push)”方式，用于发件方 UA→发件邮件服务器、发件邮件服务器→收件邮件服务器（不经中间邮件服务器）；通信分连接建立、邮件传送、连接释放三阶段。\n• POP3（TCP）：“拉(pull)”方式读邮件，支持用户鉴别，读取后服务器默认删除邮件，操作仅限本地客户端。\n• IMAP（TCP）：联机协议，支持仅下载邮件首部、服务器端建文件夹与多端同步（缺点是查阅须联网）。\n• 基于万维网的电子邮件：浏览器与邮件服务器之间收发均用 HTTP（POST 提交、GET 读取），两个邮件服务器之间仍使用 SMTP。\n• MIME：扩充以支持非 ASCII 文本、图片、声音等多媒体附件。",
      pastRef: "",
      correction: "",
      helper: "高频考点：发件服务器与收件服务器之间永远走 SMTP，不用 POP3/IMAP。",
      source: "此前补传课件（第6章课件，6.5 节）；ChatGPT历史第1次测验（第25题要点：SMTP/POP3/IMAP）"
    },
    {
      id: "ch6-c7",
      tags: ["prin", "calc"],
      front: "DHCP 协议的作用、传输层端口、中继代理及租用期更新机制是什么（第 6 章课件 6.6 节）？",
      back: "作用：提供即插即用连网机制，自动配置 4 项参数——IP 地址、子网掩码、默认路由器 IP、域名服务器 IP。\n工作方式：客户-服务器方式，基于 UDP（服务器被动打开端口 67，客户主动打开端口 68）。\n核心 4 步分配（广播发现 → 提供 → 请求 → 确认）：\n① 客户广播发 DHCPDISCOVER（目的 255.255.255.255）；\n② DHCP 服务器单播回 DHCPOFFER；\n③ 客户选定一台发 DHCPREQUEST；\n④ 服务器回 DHCPACK，进入已绑定状态。\n中继代理：解决跨网段无 DHCP 服务器问题，收到广播 DISCOVER 后以【单播】转发给远端 DHCP 服务器。\n租用期 T 计时器：T1 = 0.5T（过半发 DHCPREQUEST 续租；收到 DHCPACK 续期，收到 DHCPNACK 须立刻停用重申请）；若无响应则在 T2 = 0.875T 重发请求；可随时发 DHCPRELEASE 提前释放。",
      pastRef: "",
      correction: "",
      helper: "必背两个比例：T1 = 0.5T（50%），T2 = 0.875T（87.5%）。",
      source: "此前补传课件（第6章课件，6.6 节 DHCP 工作过程）"
    }
  ],

  demo: {
    mode: "sequence",
    title: "老师版实例 9：浏览器输入网址到首页显示全过程（TCP/IP 各层 7 大协议协同演练）",
    source: "Drive补传（计网复习提纲-老师版-12-16.docx，实例 9 权威重点）；此前补传课件（第6章课件）；upload.docx（同学资料，Ch6-2）",
    actors: ["学生 A 主机（浏览器）", "各层协议报文交互", "DNS / 网关 / Web 服务器"],
    events: [
      {
        left: "解析 URL，需要目标域名对应 IP",
        arrow: "【应用层 DNS + 传输层 UDP】查询域名 ──▶",
        right: "本地域名服务器（递归→迭代解析）返回目标 IP",
        lost: false
      },
      {
        left: "跨网转发前需封装链路帧，先找默认网关 MAC",
        arrow: "【网络层 ARP】广播请求网关 MAC / 单播应答 ◀─▶",
        right: "默认网关返回自身物理 MAC 地址",
        lost: false
      },
      {
        left: "按目标 IP 发起可靠连接（SYN）",
        arrow: "【传输层 TCP】三次握手（SYN / SYN+ACK / ACK）◀─▶",
        right: "Web 服务器监听端口 80 完成建链",
        lost: false
      },
      {
        left: "浏览器生成 HTTP GET 请求报文",
        arrow: "【应用层 HTTP + 网络层 IP】路由选路转发 ──▶",
        right: "沿途路由器依 IP 转发表逐跳转发至 Web 服务器",
        lost: false
      },
      {
        left: "收到网页资源并渲染首页（若故障收 ICMP）",
        arrow: "◀── 【HTTP 响应 + TCP 可靠交付 + ICMP 差错监控】",
        right: "Web 服务器返回 HTML/CSS/图片响应报文",
        lost: false
      },
      {
        left: "数据传输完毕，执行四次挥手关闭连接",
        arrow: "【传输层 TCP】四次挥手（FIN / ACK）◀─▶",
        right: "双方释放连接与缓存资源",
        lost: false
      }
    ],
    steps: [
      {
        explain: "Step 0（域名解析 · DNS + UDP）：学生在浏览器输入网址按回车，浏览器先通过应用层 DNS 协议（常规基于传输层无连接、低开销的 UDP）向域名服务器发起解析，经递归/迭代查询获得目标 Web 服务器 IP 地址。",
        activeRow: 0
      },
      {
        explain: "Step 1（地址解析 · ARP）：要将封装后的 IP 数据报发往外部网络，必须先交给本网默认网关；网络层 ARP 协议在局域网内广播请求、单播回复，将下一跳（默认网关）的 IP 地址映射为物理 MAC 地址。",
        activeRow: 1
      },
      {
        explain: "Step 2（建立可靠通道 · TCP）：浏览器拿到目标 Web 服务器 IP 后，传输层 TCP 协议与服务器端口 80 执行“三次握手”，在客户和服务器进程间建立面向连接的可靠传输通道。",
        activeRow: 2
      },
      {
        explain: "Step 3（发出网页请求与跨网路由 · HTTP + IP）：应用层 HTTP 协议封装 GET 请求报文，交给 TCP 分段、再由网络层 IP 协议封装源/目的 IP 并经沿途路由器逐跳路由转发至 Web 服务器。",
        activeRow: 3
      },
      {
        explain: "Step 4（返回响应与差错监控 · HTTP + TCP + ICMP）：Web 服务器通过 HTTP 响应报文发回首页资源，TCP 保证按序可靠送达；若途中发生路由不可达或超时等故障，网络层 ICMP 协议负责差错检测与报告。",
        activeRow: 4
      },
      {
        explain: "Step 5（渲染显示与释放连接 · TCP 四次挥手）：浏览器解析 HTML 渲染显示网站首页；传输完毕后通过 TCP 四次挥手释放连接。总结 7 协议：应用层(HTTP, DNS)、传输层(TCP, UDP)、网络层(IP, ICMP, ARP)。",
        activeRow: 5
      }
    ]
  },

  calcExercise: {
    title: "第六章课件定量计算 4 步实训：HTTP 连接 RTT 开销与 DHCP 租期计时器",
    prompt: "严格依据第 6 章官方课件（6.4.3 节 HTTP/1.0 与 HTTP/1.1 连接时延原例、6.6 节 DHCP 租用期 T1/T2 计时器规则）设计（已确认雨课堂无第 6 章作业）。",
    source: "此前补传课件（第6章课件：8___-_6_-___-new.pptx，6.4.3 节 & 6.6 节）",
    steps: [
      {
        id: "ch6-calc-1",
        label: "步骤 1 · HTTP/1.0 请求单个万维网文档的 RTT 开销",
        question: "在 HTTP/1.0 非持续连接下，请求并接收 1 个万维网文档（不含文档自身传输时间），最少需要消耗几个 RTT？",
        inputType: "number",
        unit: "个 RTT",
        expected: 2,
        tolerance: 0.01,
        explanation: "1 个 RTT 用于三报文握手建立 TCP 连接 + 1 个 RTT 用于发送 HTTP 请求并收到文档首字节 = 2 RTT（总时间 ≥ 2 RTT + 文档传输时间）。"
      },
      {
        id: "ch6-calc-2",
        label: "步骤 2 · 课件原例（1 主页 + 10 图片）：HTTP/1.0 非持续连接 RTT 数",
        question: "课件原例：某主页 page.html 包含 10 个链接图片（共 11 个对象）。采用 HTTP/1.0 非持续连接逐一请求，至少消耗多少个 RTT（不含文档传输时间）？",
        inputType: "number",
        unit: "个 RTT",
        expected: 22,
        tolerance: 0.01,
        explanation: "非持续连接每个对象都需重新建链并请求，11 个对象 × 2 RTT = 22 RTT（总时间 ≥ 22 RTT + 11 个文档的传输时间）。"
      },
      {
        id: "ch6-calc-3",
        label: "步骤 3 · 同一原例：HTTP/1.1 持续连接（非流水线方式）RTT 数",
        question: "同一主页（1 个 page.html + 10 张图片），改用 HTTP/1.1 持续连接（非流水线方式，复用同一 TCP 连接但逐个等待响应），至少消耗多少个 RTT？",
        inputType: "number",
        unit: "个 RTT",
        expected: 12,
        tolerance: 0.01,
        explanation: "首个 page.html 需 2 RTT（建链 1 RTT + 请求 1 RTT），后续 10 张图复用连接各需 1 RTT，共 2 + 10 = 12 RTT（总时间 ≥ 12 RTT + 11 个文档传输时间）。"
      },
      {
        id: "ch6-calc-4",
        label: "步骤 4 · DHCP 租用期更新计时器 T2（课件 6.6 节）",
        question: "若 DHCP 服务器分配给客户的 IP 租用期 T = 8 小时，当 T1（0.5T = 4 小时）续租未获响应时，客户将在计时器 T2（0.875T）触发重发请求。T2 等于几小时？",
        inputType: "number",
        unit: "小时",
        expected: 7,
        tolerance: 0.01,
        explanation: "T2 = 0.875 × T = 0.875 × 8 = 7 小时（即租用期过了 87.5% 时重新发送 DHCPREQUEST）。"
      }
    ]
  },

  homeworks: [
    {
      id: "ch6-hw-1",
      title: "老师版实例 9（权威简答例题）：访问网站全过程各层协议及作用",
      question: "一名学生 A 希望访问网站 www.baidu.com，在其浏览器中输入 http://www.baidu.com 并按回车，直到 baidu 的网站首页显示在其浏览器中。请问：在此过程中，按照 TCP/IP 参考模型，从应用层到网络层都用到了哪些协议，每个协议所起的作用是什么？（注：同学版 upload-b69388ec.docx 前半句写 www.tust.edu.cn 后半句仍为 baidu，以老师版为准。）",
      textbookAnswerStatus: "已确认雨课堂无第 6 章作业，本章以官方课件与老师版提纲为准；老师版提纲已附标准简答要点（计网复习提纲-老师版-12-16.docx 实例 9），教材第 6 章附录 A 答案原文：待补。",
      originalMaterialAnswer: "老师版提纲标准简答采分版：\n(1) 应用层用到的协议：HTTP——WWW 访问协议；DNS——域名解析。\n(2) 传输层用到的协议：TCP——在客户和服务器之间建立连接，提供可靠的数据传输；UDP——为应用层提供无连接的传输服务，实现数据包的快速传输。\n(3) 网络层用到的协议：IP——进行路由选择；ICMP——提供网络传输中的差错检测；ARP——将目的 IP 地址映射成物理 MAC 地址。",
      derivedSteps: [
        "【应用层（2 个协议）】\n• DNS：将域名 www.baidu.com 解析为目标 Web 服务器的 IP 地址。\n• HTTP：WWW 万维网访问协议，浏览器发 HTTP GET 请求获取网页，服务器用 HTTP 响应返回 HTML/CSS/图片等资源。",
        "【传输层（2 个协议）】\n• UDP：提供无连接、低开销的快速传输服务，常规用于承载轻量级的 DNS 域名解析查询与响应。\n• TCP：提供面向连接的可靠传输服务，通过三次握手建链、序号确认、流量与拥塞控制确保 HTTP 网页数据完整按序送达，完毕后四次挥手释放。",
        "【网络层 / 网际层（3 个协议）】\n• IP：封装源/目的 IP 地址为 IP 数据报，经沿途路由器查表路由选择与逐跳转发。\n• ARP：将下一跳（默认网关或目的主机）的 IP 地址映射为物理 MAC 地址，以便数据链路层封装成帧传输。\n• ICMP：辅助 IP 工作，提供网络传输中的差错检测与故障报告（如目的不可达、超时）。"
      ],
      pastRef: "往届参考（同学资料 upload.docx 备注）：“（这道例题我们考了简答题）”。",
      helperNote: "答题策略：先完整列出老师版“三层 7 协议”采分骨架，再视时间展开各协议在本场景中的具体动作。",
      source: "Drive补传（计网复习提纲-老师版-12-16.docx，实例 9 权威重点）；upload-b69388ec.docx & upload.docx（同学资料，Ch6-2）"
    },
    {
      id: "ch6-hw-2",
      title: "第六章课件综合应用：DNS 4 类服务器解析链路与代理服务器加速原理",
      question: "结合第 6 章官方课件（6.1 & 6.4.3 节），完整梳理：(1) 主机 m.xyz.com 查询 y.abc.com 的 IP 时，本地域名服务器如何借助根/顶级/权限域名服务器完成迭代解析？(2) 校园网部署 HTTP 代理服务器后，命中与未命中分别如何工作？",
      textbookAnswerStatus: "已确认雨课堂无第 6 章作业，依据第 6 章官方课件 6.1.3 与 6.4.3 节图解整理（第 6 章教材课后习题附录 A 答案原文：待补）。",
      originalMaterialAnswer: "8___-_6_-___-new.pptx 课件明确给出 DNS 8 步迭代查询图与代理服务器 5 步工作流程图。",
      derivedSteps: [
        "【(1) DNS 解析 8 步完整链路（递归 + 迭代）】\n• 第 1 步：主机 m.xyz.com 向本地域名服务器 dns.xyz.com 发递归查询请求。\n• 第 2~3 步：本地域名服务器向【根域名服务器】发迭代查询；根服务器返回 .com 【顶级域名服务器】的 IP。\n• 第 4~5 步：本地域名服务器再向 dns.com 顶级域名服务器发迭代查询；后者返回 dns.abc.com 【权限域名服务器】的 IP。\n• 第 6~7 步：本地域名服务器向 dns.abc.com 权限域名服务器查询，直接获得 y.abc.com 的 IP 地址。\n• 第 8 步：本地域名服务器缓存该记录（设 TTL），并将最终 IP 返回给主机 m.xyz.com。",
        "【(2) HTTP 代理服务器（高速缓存）双路径】\n• 路径 A（缓存命中）：浏览器连校园网代理发 HTTP 请求 → 代理本地已有副本 → 直接在局域网高速返回，不占用校园网外网出口链路。\n• 路径 B（缓存未命中）：代理代表浏览器连源点服务器发 HTTP 请求 → 源点返回响应给代理 → 代理先存一份到本地高速缓存供后续命中，再转发给当前浏览器。"
      ],
      pastRef: "",
      helperNote: "",
      source: "此前补传课件（第6章课件：8___-_6_-___-new.pptx，6.1.3 节 & 6.4.3 节）"
    }
  ],

  quiz: [
    {
      id: "ch6-q1",
      question: "1. 根据所起的作用，DNS 域名服务器分为哪四种类型？",
      options: [
        "主服务器、从服务器、代理服务器、邮件服务器",
        "根域名服务器、顶级域名服务器、权限域名服务器、本地域名服务器",
        "局域网服务器、城域网服务器、广域网服务器、互联网服务器",
        "递归服务器、迭代服务器、缓存服务器、反向服务器"
      ],
      answer: 1,
      explanation: "按作用分为根、顶级（TLD）、权限、本地四种域名服务器。",
      source: "Drive补传（计网复习提纲-老师版-12-16.docx，Ch6 权威重点）；此前补传课件（第6章课件，6.1.3 节）",
      jump: { chapter: 6, tab: "cards", cardIndex: 1 }
    },
    {
      id: "ch6-q2",
      question: "2. 关于文件传送协议 FTP 的工作原理，下列说法正确的是？",
      options: [
        "FTP 基于 UDP 协议传输文件",
        "FTP 只建立一条 TCP 连接同时传送命令与文件",
        "FTP 使用两条并行 TCP 连接：控制连接（端口 21，全程保持）与数据连接（端口 20，传完即关）",
        "FTP 每次传输完命令后立即断开 21 端口"
      ],
      answer: 2,
      explanation: "FTP 基于 TCP 建立控制连接（21，全程打开）和数据连接（20，动态建立、传完关闭）。",
      source: "此前补传课件（第6章课件，6.2.2 节）；Drive补传（计网复习提纲-老师版-12-16.docx，Ch6）",
      jump: { chapter: 6, tab: "cards", cardIndex: 2 }
    },
    {
      id: "ch6-q3",
      question: "3. HTTP 是无状态协议，万维网服务器通常使用什么机制来跟踪用户状态信息？",
      options: ["ARP 缓存", "Cookie", "NVT 虚拟终端", "ICMP 回声报文"],
      answer: 1,
      explanation: "万维网使用 Cookie（服务器通过 Set-Cookie 下发识别码、浏览器后续请求携带 Cookie）跟踪客户状态。",
      source: "此前补传课件（第6章课件，6.4.3 节）",
      jump: { chapter: 6, tab: "cards", cardIndex: 3 }
    },
    {
      id: "ch6-q4",
      question: "4. 在基于万维网的电子邮件（WebMail）系统中，两个邮件服务器之间传送邮件使用的是什么协议？",
      options: ["HTTP", "POP3", "IMAP", "SMTP"],
      answer: 3,
      explanation: "Web 邮件中浏览器与邮件服务器间用 HTTP（POST/GET），但两个邮件服务器之间仍使用 SMTP 协议。",
      source: "此前补传课件（第6章课件，6.5.5 节）",
      jump: { chapter: 6, tab: "cards", cardIndex: 5 }
    },
    {
      id: "ch6-q5",
      question: "5. （老师版实例 9）学生在浏览器输入网址访问首页的过程中，TCP/IP 网际层（网络层）用到的核心协议组合是？",
      options: ["HTTP、DNS", "TCP、UDP", "IP、ICMP、ARP", "SMTP、POP3、IMAP"],
      answer: 2,
      explanation: "应用层为 HTTP、DNS；传输层为 TCP、UDP；网际层（网络层）为 IP（选路）、ICMP（差错检测）、ARP（IP→MAC 映射）。",
      source: "Drive补传（计网复习提纲-老师版-12-16.docx，实例 9 权威重点）；upload.docx（同学资料，Ch6-2）",
      jump: { chapter: 6, tab: "demo" }
    },
    {
      id: "ch6-q6",
      question: "6. 【第 1 次测验要点自拟 · 第 23 题】关于域名系统 DNS 的解析过程与根域名服务器，下列说法正确的是？",
      options: [
        "根域名服务器直接保存互联网上所有主机的域名到 IP 地址映射并返回最终 IP",
        "主机向本地域名服务器查询一般采用递归查询，本地域名服务器向根/顶级/权限服务器查询通常采用迭代查询",
        "DNS 服务器的管辖范围严格以物理网络和 IP 子网为单位划分",
        "DNS 高速缓存中的记录永久有效，不需要设置计时器（TTL）"
      ],
      answer: 1,
      explanation: "根域名服务器不直接把域名转为最终 IP，而是告知下一步应查询哪台顶级域名服务器；DNS 以“区（zone）”为单位管辖，与物理子网无关；高速缓存必须设 TTL 计时器以兼顾开销与准确性。",
      source: "ChatGPT历史第1次测验（仅要点，原题干/选项不可查看，本题为按要点自拟的复习题）",
      jump: { chapter: 6, tab: "cards", cardIndex: 1 }
    },
    {
      id: "ch6-q7",
      question: "7. 【第 1 次测验要点自拟 · 第 24 题】关于超文本传送协议 HTTP 的连接方式与报文特征，下列说法错误的是？",
      options: [
        "HTTP 使用面向连接的 TCP 作为运输层协议，但 HTTP 协议本身是无连接、无状态的",
        "HTTP/1.0 采用非持续连接，每请求一个文档至少需要 2 RTT 加文档传输时间",
        "HTTP/1.1 默认采用持续连接，同一 TCP 连接可连续传送同一服务器上的多个请求和响应",
        "HTTP 响应状态码中，2xx 表示重定向，4xx 表示服务器内部差错"
      ],
      answer: 3,
      explanation: "HTTP 状态码 5 大类：1xx 通知信息、2xx 成功、3xx 重定向、4xx 客户差错（如 400、404）、5xx 服务器差错。",
      source: "ChatGPT历史第1次测验（仅要点，原题干/选项不可查看，本题为按要点自拟的复习题）",
      jump: { chapter: 6, tab: "cards", cardIndex: 3 }
    },
    {
      id: "ch6-q8",
      question: "8. 【第 1 次测验要点自拟 · 第 25 题】关于电子邮件协议 SMTP、POP3 与 IMAP，下列说法正确的是？",
      options: [
        "SMTP 使用“拉（pull）”方式从收件方邮件服务器读取邮件，默认端口 25",
        "POP3 允许用户直接在邮件服务器上创建文件夹并实现多终端实时同步",
        "SMTP 采用“推（push）”方式（TCP 25）负责发件与服务器间传信；POP3 与 IMAP 采用“拉（pull）”方式读信，其中 IMAP 为联机协议支持部分下载与多端同步",
        "SMTP、POP3 和 IMAP 均基于无连接的 UDP 协议工作"
      ],
      answer: 2,
      explanation: "SMTP（TCP 25，“推”）用于发信和邮件服务器间中转；POP3 与 IMAP（均基于 TCP，“拉”）用于读信，POP3 默认读后删且仅客户端生效，IMAP 联机支持仅下首部与多端同步。",
      source: "ChatGPT历史第1次测验（仅要点，原题干/选项不可查看，本题为按要点自拟的复习题）",
      jump: { chapter: 6, tab: "cards", cardIndex: 5 }
    }
  ]
};
