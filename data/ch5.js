window.NET_REVIEW = window.NET_REVIEW || {};
window.NET_REVIEW.chapters = window.NET_REVIEW.chapters || {};

window.NET_REVIEW.chapters[5] = {
  id: 5,
  title: "第五章 传输层",
  desc: "取两份提纲并集，融入本次补传的教材 P219（TCP 概述与面向字节流）及 P236（图 5-21 流量控制与持续计时器）拍图，完整覆盖 TCP/UDP、熟知端口、连续 ARQ、拥塞控制与连接管理。",
  mapItems: [
    {
      id: "m5-1",
      title: "5.1 传输层功能与熟知端口",
      tags: ["focus"],
      sourceTags: ["dadca60f", "b69388ec", "student", "supplement"],
      desc: "进程间端到端通信、复用与分用（依靠端口号）、可靠传输、流量控制、拥塞控制；常用熟知端口（FTP 21/20、TELNET 23、SMTP 25、DNS 53、DHCP 67/68、HTTP 80、BGP 179 等）。",
      pastRef: "",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》） & upload-b69388ec.docx（同学资料，Ch5）；upload.docx（同学资料，Ch5-1）；8___-_6_-___-new.pptx（本次补传材料：第6章课件端口汇总）"
    },
    {
      id: "m5-2",
      title: "5.2 TCP 概述与五大主要特点（教材 P219）",
      tags: ["focus", "prin"],
      sourceTags: ["dadca60f", "b69388ec", "student", "supplement"],
      desc: "面向连接、每一条连接仅两个端点（点对点）、可靠交付、全双工通信（收发双缓存）、面向字节流（图 5-7：不保证数据块边界一一对应但保证字节序列完全一致）。",
      pastRef: "同学资料 upload.doc P1 将“P219”列为重点页码；本次补传材料 aa22509ebc483bda88cb31b347e314af.jpg 完整还原该页。",
      source: "aa22509ebc483bda88cb31b347e314af.jpg（本次补传材料：教材 P219 拍图）；upload.doc（同学资料，P1）；upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，Ch5）"
    },
    {
      id: "m5-3",
      title: "5.3 TCP 与 UDP 的特点与核心对比",
      tags: ["focus", "prin"],
      sourceTags: ["dadca60f", "b69388ec", "student"],
      desc: "从连接性、可靠性、传输单位（报文段 vs 用户数据报）、流量/拥塞控制、首部开销（20~60 B vs 8 B）与适用场景全面对比。",
      pastRef: "",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》） & upload-b69388ec.docx（同学资料，Ch5）；upload.docx（同学资料，Ch5-2）"
    },
    {
      id: "m5-4",
      title: "5.4 可靠传输原理与实现（习题 5-21 & 5-23）",
      tags: ["focus", "prin", "calc", "hw"],
      sourceTags: ["dadca60f", "b69388ec", "student"],
      desc: "停止等待协议、连续 ARQ（累积确认、回退 N）、选择重传；TCP 依靠字节序号、累积确认号、滑动窗口、超时重传与快重传实现可靠传输。",
      pastRef: "",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，Ch5 & 实例8 5-23）；upload-b69388ec.docx（同学资料，Ch5 & 5-21）；upload.docx（同学资料，Ch5-3/4 & 5-21）"
    },
    {
      id: "m5-5",
      title: "5.5 TCP 流量控制与图 5-21（教材 P236）及 RTO 选择",
      tags: ["focus", "prin"],
      sourceTags: ["dadca60f", "b69388ec", "student", "supplement"],
      desc: "利用可变接收窗口 rwnd（单位为字节）控制发送速率；图 5-21 完整过程（含 201~300 丢失、rwnd 400→300→100→0、大写 ACK=1 与小写 ack 含义、零窗口死锁与持续计时器）；RTO = RTTs + 4×RTTd。",
      pastRef: "同学资料 upload.doc P1 明确写“1. 图和旁边的文字都要看，图中涉及到的参数要搞明白”并列“P236”；本次补传材料 28feacd8c95bdf95e6787cd61b8c888c.jpg 完整还原 P236。",
      source: "28feacd8c95bdf95e6787cd61b8c888c.jpg（本次补传材料：教材 P236 拍图）；upload.doc（同学资料，P1）；upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》） & upload-b69388ec.docx（同学资料，Ch5）；upload.docx（同学资料，Ch5-5）"
    },
    {
      id: "m5-6",
      title: "5.6 TCP 拥塞控制四种算法（习题 5-37 / 5-38 / 5-39）",
      tags: ["focus", "prin", "calc", "hw"],
      sourceTags: ["dadca60f", "b69388ec", "student"],
      desc: "慢开始（指数增长）、拥塞避免（加法增大）、快重传（3 个重复确认）、快恢复（乘法减小后 cwnd=ssthresh）；感知拥塞的两种方式（超时 vs 3 重复确认）与 cwnd/ssthresh 动态演进。",
      pastRef: "upload-dadca60f.docx 拍图中用红笔圈出习题 5-37、5-38、5-39。",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，Ch5 & 实例7 5-39）；upload-b69388ec.docx（同学资料，Ch5 & 5-37/38/39）；upload.docx（同学资料，Ch5-6/7 & 5-37/38/39）"
    },
    {
      id: "m5-7",
      title: "5.7 流量控制与拥塞控制的主要区别",
      tags: ["focus", "prin"],
      sourceTags: ["b69388ec", "student"],
      desc: "从目的（防接收端缓存溢出 vs 防全网过载）、限制变量（rwnd vs cwnd）、范围（端到端局部 vs 全局网络）与触发条件四维度对比。",
      pastRef: "",
      source: "upload-b69388ec.docx（同学资料，Ch5）；upload.docx（同学资料，Ch5-8）"
    },
    {
      id: "m5-8",
      title: "5.8 TCP 连接管理（三次握手与四次挥手）",
      tags: ["focus", "prin"],
      sourceTags: ["dadca60f", "b69388ec", "student"],
      desc: "建立连接三次握手（SYN → SYN+ACK → ACK）与释放连接四次挥手（FIN → ACK → FIN → ACK + 2MSL 等待）的标志位、序号/确认号与状态变迁。",
      pastRef: "往届参考（同学资料 upload.docx 备注）：“（课本上的图片很重要）”。",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》） & upload-b69388ec.docx（同学资料，Ch5）；upload.docx（同学资料，Ch5-9）"
    }
  ],

  cards: [
    {
      id: "ch5-c1",
      tags: ["focus", "prin"],
      front: "依据教材 P219（5.3.1 节），TCP 最主要的五大特点是什么？“面向字节流”的具体含义是什么？",
      back: "TCP 五大特点：\n① 面向连接的运输层协议（传送前先建连接，传送后释放连接，像“打电话”）；\n② 每一条 TCP 连接只能有两个端点（endpoint），即点对点（一对一）；\n③ 提供可靠交付的服务（无差错、不丢失、不重复，且按序到达）；\n④ 提供全双工通信（两端均设有发送缓存和接收缓存，任何时候可双向发送）；\n⑤ 面向字节流：TCP 把应用程序交下来的数据看成一连串无结构的字节流，不保证接收方应用进程收到的数据块大小与发送方发出的数据块一一对应（如发 10 块、收 4 块），但保证接收方应用进程收到的字节序列与发送方发出的完全一致（图 5-7）。",
      pastRef: "同学资料 upload.doc P1 将“P219”列为重点页码。",
      correction: "",
      helper: "图 5-7 关键细节：TCP 把应用字节写入发送缓存，自行切分加上首部 H 构成报文段发送，接收端剥去首部写入接收缓存供应用按需读取。",
      source: "aa22509ebc483bda88cb31b347e314af.jpg（本次补传材料：教材 P219 拍图）；upload.doc（同学资料，P1）"
    },
    {
      id: "ch5-c2",
      tags: ["focus", "prin"],
      front: "对比 TCP 与 UDP 的核心区别，并列举常见应用层协议对应的熟知端口号。",
      back: "TCP vs UDP 核心区别：\n• 连接性：TCP 面向连接；UDP 无连接。\n• 可靠性：TCP 可靠传输（确认、重传、排序）；UDP 不可靠传输（无确认无重传）。\n• 传输单位：TCP 报文段（面向字节流）；UDP 用户数据报（面向报文）。\n• 流量与拥塞控制：TCP 均有；UDP 均无。\n• 首部开销：TCP 20~60 字节（大）；UDP 仅 8 字节（小）。\n• 适用场景：TCP 用于要求可靠传输（HTTP、FTP、SMTP、TELNET）；UDP 用于实时性高或短查询（语音/视频、DNS、DHCP、TFTP、SNMP）。\n材料中明确出现的熟知端口：FTP（控制 21 / 数据 20，TCP）、SMTP（25，TCP）、DHCP（服务器 67 / 客户 68，UDP）、HTTP（80，TCP）、BGP（179，TCP）。",
      pastRef: "",
      correction: "",
      helper: "辅助理解（常见补充熟知端口）：TELNET=23(TCP)、DNS=53(UDP/TCP)、TFTP=69(UDP)、POP3=110(TCP)、HTTPS=443(TCP)。",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》） & upload-b69388ec.docx（同学资料，Ch5）；upload.docx（同学资料，Ch5-2 & Ch4-7）；8___-_6_-___-new.pptx（本次补传材料：第6章课件）"
    },
    {
      id: "ch5-c3",
      tags: ["focus", "prin"],
      front: "简述可靠传输的基本原理（停止等待、连续 ARQ、选择重传）以及 TCP 实现可靠传输的机制。",
      back: "基本原理（解决丢失、重复、乱序）：\n① 停止等待协议：每发 1 个分组就停下等待确认，超时未收到则重传。\n② 连续 ARQ 协议：可连续发送窗口内多个分组，接收方采用累积确认（对按序到达的最后一个分组确认）；某分组丢失时重传该分组及后续分组。\n③ 选择重传：接收方缓存失序到达的分组，仅要求重传丢失分组。\nTCP 实现机制：滑动窗口 + 确认重传（每个字节分配序号，报文段 seq 为数据首字节序号；确认号 ack 为期望收到的下一个字节序号；结合超时重传与收到 3 个重复确认的快重传）。",
      pastRef: "",
      correction: "",
      helper: "累积确认的优点是即使前面某个 ACK 丢失，只要后续更大 ack 的确认到达就能一并确认之前全部数据。",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》） & upload-b69388ec.docx（同学资料，Ch5）；upload.docx（同学资料，Ch5-3 & Ch5-4）"
    },
    {
      id: "ch5-c4",
      tags: ["focus", "prin"],
      front: "依据教材 P236（5.7.1 节与图 5-21），TCP 如何利用滑动窗口实现流量控制？如何解决零窗口死锁？",
      back: "核心定义：流量控制就是让发送方发送速率不要太快，要让接收方来得及接收。\n图 5-21 关键规则（P236 原文要点）：\n① 接收方通过确认报文中的接收窗口字段 rwnd（receiver window）通知发送方自身可用缓存；TCP 窗口单位是【字节】，不是报文段；发送窗口 ≤ min(cwnd, rwnd)。\n② 符号区分：大写 ACK 表示首部中的确认标志位（仅当 ACK = 1 时确认号字段才有效），小写 ack 表示确认号字段的数值。\n③ 零窗口死锁与持续计时器：当 B 发送 rwnd = 0 暂停 A 发送后，若 B 后来发出的非零窗口通知（如 rwnd = 400）丢失，双方将陷入互相等待死锁。TCP 为每个连接设置【持续计时器（persistence timer）】，超时即发送零窗口探测报文段打破死锁。",
      pastRef: "同学资料 upload.doc P1 强调：“图和旁边的文字都要看，图中涉及到的参数要搞明白”，并列重点页“P236”。",
      correction: "",
      helper: "做图 5-21 题必记三个数字：初始 rwnd=400、每报文段 100 字节、B 三次降窗为 300 → 100 → 0。",
      source: "28feacd8c95bdf95e6787cd61b8c888c.jpg（本次补传材料：教材 P236 拍图）；upload.doc（同学资料，P1）；upload.docx（同学资料，Ch5-5）"
    },
    {
      id: "ch5-c5",
      tags: ["prin"],
      front: "TCP 如何自适应选择超时重传时间 RTO？",
      back: "超时重传时间 RTO 应略大于平均往返时间 RTT。TCP 采用自适应算法：\n① 测量每次往返时间样本，计算加权平均往返时间 RTTs；\n② 计算往返时间偏差的加权平均值 RTTd；\n③ 最终超时重传时间：RTO = RTTs + 4 × RTTd。",
      pastRef: "",
      correction: "",
      helper: "RTO 太短会导致不必要的重传加剧网络负担，太长会导致丢包后网络长时间空闲降低吞吐。",
      source: "upload-b69388ec.docx（同学资料，Ch5）；upload.docx（同学资料，Ch5-5）"
    },
    {
      id: "ch5-c6",
      tags: ["focus", "prin", "calc"],
      front: "解释 TCP 拥塞控制的四种算法（慢开始、拥塞避免、快重传、快恢复），并说明“乘法减小”和“加法增大”的适用条件。",
      back: "① 慢开始：连接建立或超时恢复时 cwnd = 1，每经过一个 RTT（每收到确认）按指数规律翻倍增长，快速探测网络容量，直到 cwnd ≥ ssthresh。\n② 拥塞避免：当 cwnd ≥ ssthresh 后改为线性增长（每经过一个 RTT，cwnd = cwnd + 1），防止过快增长引发拥塞。\n③ 快重传：接收方收到失序报文段立即发重复确认；发送方连续收到 3 个重复确认，立刻重传丢失报文段，无需等待超时。\n④ 快恢复：收到 3 个重复确认后，将 ssthresh 设为当前 cwnd 的一半，并将 cwnd 直接设为新 ssthresh，直接进入拥塞避免（而非从 1 慢开始）。\n• “乘法减小”：检测到拥塞时（超时或 3 个重复确认），将 ssthresh 设为当前 cwnd 的一半（超时还会把 cwnd 置 1 进入慢开始）。\n• “加法增大”：在拥塞避免阶段，每经过一个 RTT 将 cwnd 加 1，线性缓慢试探网络。",
      pastRef: "upload-dadca60f.docx 拍图红笔圈出习题 5-37、5-38、5-39。",
      correction: "",
      helper: "感知拥塞的两大信号：超时重传（重度拥塞→回 1 慢开始）与 3 个重复确认（轻度丢包→减半快恢复）。",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》） & upload-b69388ec.docx（同学资料，Ch5）；upload.docx（同学资料，Ch5-6/7 & 5-37）"
    },
    {
      id: "ch5-c7",
      tags: ["focus", "prin"],
      front: "流量控制与拥塞控制的主要区别是什么？",
      back: "• 目的：流量控制解决发送方与接收方速率不匹配，防止接收方缓冲区溢出；拥塞控制解决全网资源过载，防止过多数据注入网络导致路由器和链路瘫痪。\n• 控制变量：流量控制受接收方通告的接收窗口 rwnd 限制；拥塞控制受发送方维护的拥塞窗口 cwnd 限制（实际发送窗口 = min(rwnd, cwnd)）。\n• 关注范围：流量控制是点到点（端到端）的局部问题；拥塞控制是涉及全网所有主机与路由器的全局性过程。\n• 触发条件：流量控制由接收方缓存不足（rwnd 变小）触发；拥塞控制由网络丢包、超时或 3 个重复确认触发。",
      pastRef: "",
      correction: "",
      helper: "",
      source: "upload-b69388ec.docx（同学资料，Ch5）；upload.docx（同学资料，Ch5-8）"
    },
    {
      id: "ch5-c8",
      tags: ["focus", "prin"],
      front: "写出 TCP 连接建立（三次握手）与连接释放（四次挥手）的完整报文交互与状态变化。",
      back: "【三次握手（建立连接）】\n1. 客户 → 服务器：SYN=1, seq=x（客户端进入 SYN-SENT）。\n2. 服务器 → 客户：SYN=1, ACK=1, seq=y, ack=x+1（服务器进入 SYN-RCVD）。\n3. 客户 → 服务器：ACK=1, seq=x+1, ack=y+1（双方进入 ESTABLISHED，连接建立）。\n【四次挥手（释放连接）】\n1. 客户 → 服务器：FIN=1, seq=u（客户进入 FIN-WAIT-1）。\n2. 服务器 → 客户：ACK=1, seq=v, ack=u+1（服务器进入 CLOSE-WAIT，客户进入 FIN-WAIT-2，此时半关闭，服务器仍可发完剩余数据）。\n3. 服务器 → 客户：FIN=1, ACK=1, seq=w, ack=u+1（服务器进入 LAST-ACK）。\n4. 客户 → 服务器：ACK=1, seq=u+1, ack=w+1（客户进入 TIME-WAIT，等待 2MSL 后进入 CLOSED；服务器收到后即进入 CLOSED）。",
      pastRef: "往届参考（同学资料 upload.docx 备注）：“（课本上的图片很重要）TCP 连接管理（三次握手和四次握手）”。",
      correction: "",
      helper: "记忆要点：SYN 和 FIN 虽然不携带应用数据，但各消耗 1 个序号（所以对方 ack 都要 +1）；纯 ACK 不消耗序号。",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》） & upload-b69388ec.docx（同学资料，Ch5）；upload.docx（同学资料，Ch5-9）"
    }
  ],

  demo: {
    mode: "sequence",
    title: "教材 P236 图 5-21：TCP 利用可变滑动窗口实现流量控制（含丢包重传与持续计时器）",
    source: "28feacd8c95bdf95e6787cd61b8c888c.jpg（本次补传材料：教材 P236 5.7.1 节图 5-21）；upload.doc（同学资料，P1）",
    actors: ["发送方 A（每段 100 B，初始 seq=1）", "TCP 报文段交互（单位：字节）", "接收方 B（初始 rwnd = 400）"],
    events: [
      {
        left: "可发 1~400，发完 1~100 剩 300 B",
        arrow: "seq = 1, DATA ──▶",
        right: "按序收到字节 1~100",
        lost: false
      },
      {
        left: "发完 101~200 剩 200 B",
        arrow: "seq = 101, DATA ──▶",
        right: "按序收到字节 101~200",
        lost: false
      },
      {
        left: "发送 201~300（网络中丢失！）",
        arrow: "seq = 201, DATA ─✕ 丢失",
        right: "未收到 201~300",
        lost: true
      },
      {
        left: "窗口调为允许发 201~500（300 B）",
        arrow: "◀── ACK=1, ack=201, rwnd=300",
        right: "第 1 次降窗：rwnd 400→300",
        lost: false
      },
      {
        left: "发 301~400、401~500 后窗口满；超时重传 201~300",
        arrow: "seq=301 / 401 → 超时重传 seq=201 ──▶",
        right: "补齐 201~300，1~500 全部收齐",
        lost: false
      },
      {
        left: "仅允许再发 501~600，发完停等",
        arrow: "◀── ACK=1, ack=501, rwnd=100  /  seq=501 ──▶",
        right: "第 2 次降窗：rwnd=100；收齐 501~600",
        lost: false
      },
      {
        left: "停止发送；启动持续计时器防死锁",
        arrow: "◀── ACK=1, ack=601, rwnd=0",
        right: "第 3 次降窗：rwnd=0（1~600 全收到）",
        lost: false
      }
    ],
    steps: [
      {
        explain: "Step 0（连接建立后发第 1 段）：建链时 B 告知 A 接收窗口 rwnd = 400（单位为字节）。A 发送第 1 个 100 字节报文段 seq = 1（字节 1~100），此时 A 还能继续发送 300 字节。",
        activeRow: 0
      },
      {
        explain: "Step 1（发第 2 段）：A 连续发送 seq = 101（字节 101~200），未超窗口上限，此时 A 还能发送 200 字节。",
        activeRow: 1
      },
      {
        explain: "Step 2（第 3 段丢失）：A 发送 seq = 201（字节 201~300），但在传输途中丢失，接收方 B 未能收到该报文段。",
        activeRow: 2
      },
      {
        explain: "Step 3（B 第 1 次流量控制）：B 发送确认报文 ACK = 1, ack = 201, rwnd = 300。注意：大写 ACK=1 表示确认位有效，小写 ack=201 表示 1~200 已收齐、期望 201；新 rwnd=300 允许 A 发送 201~500 共 300 字节。",
        activeRow: 3
      },
      {
        explain: "Step 4（发完 301~500 并超时重传 201）：A 依次发出 seq=301（301~400）和 seq=401（401~500），此时发送窗口已满不能再发新数据。随后 201 超时，A 重传 seq=201（201~300），B 借此将 1~500 全部收齐。",
        activeRow: 4
      },
      {
        explain: "Step 5（B 第 2 次流量控制）：B 确认 1~500 均已收齐，发回 ACK=1, ack=501, rwnd=100（仅允许 A 再发 501~600 共 100 字节）。A 发送 seq=501（501~600）后再次达到窗口上限，停止发送。",
        activeRow: 5
      },
      {
        explain: "Step 6（B 第 3 次流量控制与持续计时器）：B 发回 ACK=1, ack=601, rwnd=0，暂停 A 发送。若之后 B 缓存腾空发出的 rwnd=400 通知丢失会造成死锁，TCP 用【持续计时器（persistence timer）】定期发零窗口探测报文打破僵局。",
        activeRow: 6
      }
    ]
  },

  calcExercise: {
    title: "第五章计算 6 步实训：TCP 序号确认号（5-23）与拥塞控制演进（5-38 / 5-39）",
    prompt: "整合习题 5-23（实例 8）、习题 5-38 与习题 5-39（实例 7）中的高频计算关键点，逐步校验字节计数、累积确认与拥塞窗口拐点。",
    source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，实例7 5-39 & 实例8 5-23）；upload-b69388ec.docx（同学资料，5-38/5-39）；upload.docx（同学资料，5-38 & 5-39）",
    steps: [
      {
        id: "ch5-calc-1",
        label: "步骤 1 · 习题 5-23(1) 由序号差求报文段长度",
        question: "主机 A 向 B 连续发送两个 TCP 报文段，序号分别为 70 和 100。第一个报文段携带了多少字节数据？",
        inputType: "number",
        unit: "字节",
        expected: 30,
        tolerance: 0.01,
        explanation: "第一段包含字节序号 70~99，共 100 - 70 = 30 字节；B 收到第一段后发回的确认号应当是 100。"
      },
      {
        id: "ch5-calc-2",
        label: "步骤 2 · 习题 5-23(3) 由确认号反推第二段字节数",
        question: "若 B 收到第二个报文段（起始序号 100）后发回的确认号是 180，则第二个报文段携带了多少字节数据？",
        inputType: "number",
        unit: "字节",
        expected: 80,
        tolerance: 0.01,
        explanation: "确认号 180 表示字节 100~179 已全部按序收到，故第二段数据量 = 180 - 100 = 80 字节。"
      },
      {
        id: "ch5-calc-3",
        label: "步骤 3 · 习题 5-23(4) 第一段丢失时的累积确认号",
        question: "若 A 发送的第一个报文段（70~99）丢失，但第二个报文段（100~179）到达了 B，B 发回的确认号应为多少？",
        inputType: "number",
        unit: "（确认号）",
        expected: 70,
        tolerance: 0.01,
        explanation: "TCP 采用累积确认，确认号永远是“期望收到的下一个按序字节序号”。因 70~99 未到，B 仍期望 70，故确认号为 70。"
      },
      {
        id: "ch5-calc-4",
        label: "步骤 4 · 习题 5-38 超时后拥塞窗口拐点（高频易错）",
        question: "ssthresh 初始 8，cwnd 在 RTT=8 升至 12 时超时（此时 ssthresh 改为 6，RTT=9 cwnd=1，RTT=10 cwnd=2，RTT=11 cwnd=4）。求 RTT=12 时的 cwnd：",
        inputType: "number",
        unit: "个报文段",
        expected: 6,
        tolerance: 0.01,
        explanation: "RTT=11 时 cwnd=4，下一步若直接翻倍会变成 8 超过门限 ssthresh=6，因此到达门限即止于 6（并转入拥塞避免，后续 7, 8, 9）。"
      },
      {
        id: "ch5-calc-5",
        label: "步骤 5 · 习题 5-39(4) 判定丢包检测方式",
        question: "5-39 表格中：RTT=16 时 cwnd=42，下一轮 RTT=17 变为 21；RTT=22 时 cwnd=26，下一轮 RTT=23 变为 1。两次丢包分别如何检测到？",
        inputType: "select",
        options: [
          "RTT=16 收到 3 个重复确认，RTT=22 发生超时",
          "RTT=16 发生超时，RTT=22 收到 3 个重复确认",
          "两次均为超时检测到",
          "两次均为收到 3 个重复确认检测到"
        ],
        unit: "",
        expected: "RTT=16 收到 3 个重复确认，RTT=22 发生超时",
        explanation: "cwnd 减半（42→21）并线性增长说明执行了快重传/快恢复（收到 3 个重复确认）；cwnd 骤降为 1（26→1）说明发生了超时重传。"
      },
      {
        id: "ch5-calc-6",
        label: "步骤 6 · 习题 5-39(6) 累计报文段定位 RTT",
        question: "5-39 中 RTT=1~7 的 cwnd 依次为 1, 2, 4, 8, 16, 32, 33。请问第 70 个报文段是在 RTT 等于多少时发送出的？",
        inputType: "number",
        unit: "（RTT 轮次）",
        expected: 7,
        tolerance: 0.01,
        explanation: "前 6 轮累计发送 1+2+4+8+16+32 = 63 个报文段（1~63 号）；第 7 轮 cwnd=33，发送 64~96 号报文段，故第 70 个报文段在 RTT=7 发出。"
      }
    ]
  },

  homeworks: [
    {
      id: "ch5-hw-1",
      title: "习题 5-21（连续 ARQ 滑动窗口组合与滞留确认分析）",
      question: "假定使用连续 ARQ 协议，发送窗口大小是 3，序号范围 [0, 15]，传输媒体保证按序到达。某一时刻接收方下一个期望收到的序号是 5，试问：(1) 发送方发送窗口中可能出现的序号组合有哪些？(2) 接收方已发出但仍滞留在网络中的确认分组可能有哪些？用来确认哪些分组？",
      textbookAnswerStatus: "同学资料 upload.docx 附有印刷解答截图；教材官方课后答案原件：待补。",
      originalMaterialAnswer: "upload.docx 解答：(1) 发送窗口可以是 [2,4]、[3,5]、[4,6]、[5,7] 中的任何一个；(2) 对序号为 2、3、4 的分组的确认有可能仍滞留在网络中。",
      derivedSteps: [
        "【第(1)问推导：先求两个极端边界】接收方期望 5，说明序号 ≤ 4 的分组都已按序收到，但 5 号尚未到达。\n• 最靠前边界（所有发出的确认都已到达发送方）：发送方已知 4 号已确认，窗口前沿滑至 5，窗口为 [5, 7]（含 5, 6, 7）。\n• 最靠后边界（对当前窗口发出的确认全部滞留/未到）：发送方已经把 4 号发了出去，而窗口大小仅 3，要包含 4 号最靠后只能是 [2, 4]（若还在 [1, 3] 就不可能发出 4 号）。\n• 因此中间所有可能状态均合法，发送窗口可能是 [2,4]、[3,5]、[4,6]、[5,7]（即 {2,3,4}、{3,4,5}、{4,5,6}、{5,6,7}）。",
        "【第(2)问推导：反推必已到达与可能滞留的确认】既然发送方已发出 4 号分组，窗口左沿至少已越过 1（最靠后为 2），故【对 1 号分组的确认肯定已被发送方收到】；而对 2、3、4 号分组的确认发送方可能尚未收到，因此仍滞留在网络中的确认分组可能是用来确认序号 2、3、4 的分组的。"
      ],
      pastRef: "",
      helperNote: "速算公式：窗口大小 W、接收期望 N → 发送窗口左沿范围为 [N - W, N]，可能滞留的确认序号为 N-W 至 N-1。",
      source: "upload-b69388ec.docx（同学资料，5-21）；upload.docx（同学资料，5-21）"
    },
    {
      id: "ch5-hw-2",
      title: "习题 5-23 / 实例 8（TCP 序号、数据长度与累积确认号）",
      question: "主机 A 向主机 B 连续发送了两个 TCP 报文段，序号分别是 70 和 100。试问：(1) 第一个报文段携带多少字节数据？(2) B 收到第一个报文段后发回的确认号应是多少？(3) 若 B 收到第二个报文段后发回确认号 180，第二段携带多少字节？(4) 若第一段丢失而第二段到达 B，B 收到第二段后发回的确认号应为多少？",
      textbookAnswerStatus: "原文件答案 / 教材课后答案原文：待补（upload-dadca60f.docx 实例 8 仅列题干未附答案；以下为严格推导补全）。",
      originalMaterialAnswer: "",
      derivedSteps: [
        "【(1) 求第一段字节数】TCP 报文段序号是其数据部分第一个字节的编号。第一段从 70 开始、第二段从 100 开始，故第一段包含字节 70~99，长度 = 100 - 70 = 30 字节。",
        "【(2) 求第一段确认号】确认号表示“期望收到的下一个字节序号”。B 收到 70~99 后期望下一个字节 100，故确认号 = 100。",
        "【(3) 求第二段字节数】第二段起始字节为 100，收到后确认号为 180，说明字节 100~179 均已收到，故第二段数据量 = 180 - 100 = 80 字节。",
        "【(4) 第一段丢失时的确认号】虽然 100~179 已到达 B，但 70~99 缺失，TCP 采用累积确认（只能确认按序到达的字节），B 下一个期望收到的按序字节依然是 70，故确认号 = 70。"
      ],
      pastRef: "",
      helperNote: "",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，实例 8，P254 5-23）"
    },
    {
      id: "ch5-hw-3",
      title: "习题 5-37（拥塞控制四种算法作用与乘法减小/加法增大）",
      question: "在 TCP 的拥塞控制中，什么是慢开始、拥塞避免、快重传和快恢复算法？这里每一种算法各起什么作用？“乘法减小”和“加法增大”各用在什么情况下？",
      textbookAnswerStatus: "同学资料 upload.docx 附完整文字解答；upload-dadca60f.docx 拍图红圈 5-37；教材课后答案原件：待补。",
      originalMaterialAnswer: "upload.docx 解答覆盖 6 点：慢开始（初始 1、指数增长探测）、拥塞避免（达 ssthresh 后线性 +1/RTT）、快重传（3 重复确认立即重传）、快恢复（ssthresh=cwnd/2 且 cwnd=ssthresh 转拥塞避免）、乘法减小（拥塞时 ssthresh 减半）、加法增大（拥塞避免每 RTT 加 1）。",
      derivedSteps: [
        "【考场简答结构化踩分点】\n1. 慢开始：初始 cwnd=1，每 RTT 加倍（指数增长），避免一开始向网络注入过多数据造成拥塞，快速试探可用带宽。\n2. 拥塞避免：当 cwnd ≥ ssthresh 时每 RTT 增加 1（加法增大），让拥塞窗口缓慢线性增长，降低触发拥塞的概率。\n3. 快重传：接收方每收到失序报文段立即发重复确认，发送方连收 3 个重复确认即判定丢包并立即重传，免去等待超时计时器。\n4. 快恢复：配合快重传，将 ssthresh 设为当前 cwnd 一半（乘法减小），同时 cwnd 置为新 ssthresh 并直接进入拥塞避免，加快恢复传输速率。\n5. 乘法减小：网络出现拥塞（超时或 3 个重复确认）时将门限 ssthresh 减半（超时还令 cwnd=1）。\n6. 加法增大：处于拥塞避免阶段时每经过一个 RTT 令 cwnd 加 1。"
      ],
      pastRef: "upload-dadca60f.docx 教材拍图红笔圈出 5-37、5-38、5-39。",
      helperNote: "",
      source: "upload-b69388ec.docx（同学资料，5-37）；upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，拍图红圈）；upload.docx（同学资料，5-37）"
    },
    {
      id: "ch5-hw-4",
      title: "习题 5-38（ssthresh=8、cwnd=12 超时，求 RTT=1~15 的 cwnd 与原因）",
      question: "设 TCP 的 ssthresh 初始值为 8（单位为报文段）。当拥塞窗口上升到 12 时网络发生了超时，TCP 使用慢开始和拥塞避免。试分别求出 RTT=1 到 RTT=15 时的各拥塞窗口大小，并说明每次变化的原因。",
      textbookAnswerStatus: "同学资料 upload.docx 附手写表格（含拐点备注），缺逐轮完整文字说明；教材课后答案原件：待补。",
      originalMaterialAnswer: "upload.docx 手写表格：RTT 1~15 对应的 cwnd 依次为 1, 2, 4, 8, 9, 10, 11, 12, 1, 2, 4, 6, 7, 8, 9。",
      derivedSteps: [
        "【RTT=1~4（慢开始阶段，ssthresh=8）】\n• RTT=1：cwnd=1（初始慢开始）；\n• RTT=2：cwnd=2（未达门限，指数翻倍）；\n• RTT=3：cwnd=4（指数翻倍）；\n• RTT=4：cwnd=8（达到门限 ssthresh=8，下一轮起转入拥塞避免）。",
        "【RTT=5~8（拥塞避免阶段，ssthresh=8）】\n• RTT=5：cwnd=9；RTT=6：cwnd=10；RTT=7：cwnd=11；RTT=8：cwnd=12（每轮线性 +1）。",
        "【RTT=8 末发生超时 → RTT=9~12（新一轮慢开始，新 ssthresh=12/2=6）】\n• RTT=9：cwnd=1（超时触发乘法减小 ssthresh=6，cwnd 重置为 1 重新慢开始）；\n• RTT=10：cwnd=2（指数翻倍）；\n• RTT=11：cwnd=4（指数翻倍）；\n• RTT=12：cwnd=6（注意关键点：4×2=8 会超过新门限 6，故到达门限 6 即止，并转入拥塞避免！）。",
        "【RTT=13~15（新一轮拥塞避免，ssthresh=6）】\n• RTT=13：cwnd=7；RTT=14：cwnd=8；RTT=15：cwnd=9（每轮线性 +1）。"
      ],
      pastRef: "upload-dadca60f.docx 教材拍图红笔圈出 5-38。",
      helperNote: "全题最大陷阱在 RTT=11→12：切记慢开始不能直接越过 ssthresh=6 跳成 8，必须卡在 6。",
      source: "upload-b69388ec.docx（同学资料，5-38）；upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，拍图红圈）；upload.docx（同学资料，5-38）"
    },
    {
      id: "ch5-hw-5",
      title: "习题 5-39 / 实例 7（26 轮 cwnd-RTT 曲线综合分析 + 两版本第 5 问核对）",
      question: "给定 RTT=1~26 的 cwnd 表（1,2,4,8,16,32,33,…,42,21,22,…,26,1,2,4,8）。求：(1) 关系曲线；(2) 慢开始时间间隔；(3) 拥塞避免时间间隔；(4) RTT=16 与 22 后的丢包检测方式；(5) 不同 RTT 时的 ssthresh；(6) 第 70 个报文段所在 RTT；(7) RTT=26 后收 3 重复确认时的 cwnd 与 ssthresh。",
      textbookAnswerStatus: "同学资料 upload.docx 附印刷解答与手写解答；upload-dadca60f.docx 实例 7 无答案；教材官方原件：待补。",
      originalMaterialAnswer: "upload.docx 印刷解答：(2) [1,6] 和 [23,26]；(3) [6,16] 和 [17,22]；(4) RTT=16 为 3 重复确认，RTT=22 为超时；(5) 32, 21, 13；(6) RTT=7；(7) cwnd=4, ssthresh=4。",
      derivedSteps: [
        "【(2)(3) 阶段划分】RTT 1→6 按 1,2,4,8,16,32 翻倍为慢开始；RTT 6→16 每次 +1（32→42）为拥塞避免；RTT 17→22 每次 +1（21→26）为拥塞避免；RTT 23→26 按 1,2,4,8 翻倍为慢开始。",
        "【(4) 丢包方式判据】RTT=16(42)→RTT=17(21) 窗口减半后线性增，属快重传/快恢复（收到 3 个重复确认）；RTT=22(26)→RTT=23(1) 骤降为 1，属超时重传。",
        "【(5) 版本差异核对与 ssthresh】upload.docx 印刷题问 RTT=1, 17, 23；upload-dadca60f.docx 实例 7 问 RTT=1, 18, 24。因 ssthresh 在每次拥塞更新后保持不变：\n• RTT=1 时 ssthresh = 32（因 RTT=6 达 32 后转线性）；\n• RTT=17（以及 RTT=18）时 ssthresh = 42 / 2 = 21；\n• RTT=23（以及 RTT=24）时 ssthresh = 26 / 2 = 13。两版本数值结果均为 32、21、13。",
        "【(6) 第 70 个报文段（含同学印刷图笔误勘误）】逐轮累计发送报文段编号：RTT1(1)、RTT2(2~3)、RTT3(4~7)、RTT4(8~15)、RTT5(16~31)、RTT6(32~63，累计 63 个)；RTT=7 时 cwnd=33，发送第 64~96 个报文段（注：upload.docx 印刷图误印为 64~94，实际 63+33=96），故第 70 个报文段在 RTT = 7 发出。",
        "【(7) RTT=26 后收 3 重复确认】当前 cwnd = 8 → ssthresh = 8 / 2 = 4，执行快恢复令 cwnd = ssthresh = 4。"
      ],
      pastRef: "upload-dadca60f.docx 教材拍图红笔圈出 5-39。",
      helperNote: "",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，实例 7 P256 5-39）；upload-b69388ec.docx（同学资料，5-39）；upload.docx（同学资料，5-39）"
    }
  ],

  quiz: [
    {
      id: "ch5-q1",
      question: "1. 依据教材 P219（5.3.1 节），下列关于 TCP“面向字节流”特性的表述正确的是？",
      options: [
        "TCP 保证接收方应用进程收到的数据块大小与发送方发出的完全一一对应",
        "TCP 连接支持一对多广播通信",
        "TCP 不保证收发数据块大小一一对应，但保证接收方收到的字节序列与发送方发出的完全一致",
        "TCP 报文段首部固定为 8 字节"
      ],
      answer: 2,
      explanation: "TCP 是点对点、面向字节流的：收发双方应用程序交互的数据块大小不必一一对应，但交付的字节流内容与顺序必须完全一致。",
      source: "aa22509ebc483bda88cb31b347e314af.jpg（本次补传材料：教材 P219 拍图）",
      jump: { chapter: 5, tab: "cards", cardIndex: 0 }
    },
    {
      id: "ch5-q2",
      question: "2. 依据教材 P236（5.7.1 节图 5-21），TCP 流量控制中为防止“非零窗口通知丢失”造成双方互相等待死锁，设置了什么机制？",
      options: ["拥塞窗口 cwnd", "持续计时器（persistence timer）", "二进制指数退避", "2MSL 等待计时器"],
      answer: 1,
      explanation: "当收到 rwnd=0 暂停发送时，发送方启动持续计时器，超时后发送零窗口探测报文段以打破死锁。",
      source: "28feacd8c95bdf95e6787cd61b8c888c.jpg（本次补传材料：教材 P236 拍图）",
      jump: { chapter: 5, tab: "demo" }
    },
    {
      id: "ch5-q3",
      question: "3. 主机 A 向 B 连续发送序号为 70 和 100 的两个 TCP 报文段，若第一段丢失而第二段到达 B，B 回复的确认号应为？",
      options: ["70", "99", "100", "101"],
      answer: 0,
      explanation: "TCP 采用累积确认，第一段（70~99）未到达，B 期望收到的下一个按序字节仍是 70。",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，实例 8 5-23）",
      jump: { chapter: 5, tab: "calc" }
    },
    {
      id: "ch5-q4",
      question: "4. 在 TCP 拥塞控制中，当发送方连续收到 3 个重复确认时，应执行以下哪种调整？",
      options: [
        "ssthresh 减半，cwnd 重置为 1，进入慢开始",
        "ssthresh 不变，cwnd 线性加 1",
        "执行快重传与快恢复：ssthresh 设为当前 cwnd 一半，cwnd 设为新 ssthresh，进入拥塞避免",
        "直接断开 TCP 连接"
      ],
      answer: 2,
      explanation: "3 个重复确认触发快重传与快恢复（ssthresh=cwnd/2, cwnd=ssthresh 转拥塞避免）；只有超时才将 cwnd 重置为 1。",
      source: "upload.docx（同学资料，Ch5-6 & 5-37）；upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，Ch5）",
      jump: { chapter: 5, tab: "cards", cardIndex: 5 }
    },
    {
      id: "ch5-q5",
      question: "5. TCP 释放连接执行四次挥手时，客户端发出最后一个 ACK 后会进入什么状态并等待多长时间？",
      options: ["CLOSE-WAIT，等待 1MSL", "FIN-WAIT-2，等待 2RTT", "TIME-WAIT，等待 2MSL", "LAST-ACK，立即进入 CLOSED"],
      answer: 2,
      explanation: "客户端发出最后一个 ACK 后进入 TIME-WAIT 状态，等待 2MSL 后才进入 CLOSED。",
      source: "upload.docx（同学资料，Ch5-9）；upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》） & upload-b69388ec.docx（同学资料，Ch5）",
      jump: { chapter: 5, tab: "cards", cardIndex: 7 }
    }
  ]
};
