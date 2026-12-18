window.NET_REVIEW = window.NET_REVIEW || {};
window.NET_REVIEW.chapters = window.NET_REVIEW.chapters || {};

window.NET_REVIEW.chapters[1] = {
  id: 1,
  title: "第一章 计算机网络概述",
  desc: "取两份提纲并集并融入课堂练习 PDF 第 1 页内容；统一单位口径：存储 2²⁰、速率 10⁶、结果保留两位小数。",
  mapItems: [
    {
      id: "m1-1",
      title: "1.1 互联网的两个基本特点",
      tags: ["focus"],
      sourceTags: ["dadca60f", "b69388ec", "student"],
      desc: "连通性（使互联网上任意两台主机都能交换信息）与共享性（资源共享：硬件共享、软件共享和数据共享，标 P3）。",
      pastRef: "",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，Ch1 第1条 P3）；upload-b69388ec.docx（同学资料，Ch1）；upload.docx（同学资料，Ch1-1）"
    },
    {
      id: "m1-2",
      title: "1.2 互联网的组成",
      tags: ["prin"],
      sourceTags: ["b69388ec", "student"],
      desc: "从工作方式分为边缘部分（连接在互联网上的所有主机，用户直接使用，用于通信和资源共享）和核心部分（大量网络及路由器，提供连通性与数据交换服务）。",
      pastRef: "",
      source: "upload-b69388ec.docx（同学资料，Ch1）；upload.docx（同学资料，Ch1-2）"
    },
    {
      id: "m1-3",
      title: "1.3 三种交换技术及其特点",
      tags: ["focus", "prin"],
      sourceTags: ["dadca60f", "b69388ec", "student"],
      desc: "电路交换（建立连接-数据传输-释放连接，通话全程独占端到端资源）、报文交换（整份报文存储转发）、分组交换（拆分为短分组加首部存储转发，因特网采用）。",
      pastRef: "",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，Ch1）；upload-b69388ec.docx（同学资料，Ch1）；upload.docx（同学资料，Ch1-3 含4张示意图）"
    },
    {
      id: "m1-4",
      title: "1.4 计算机网络的分类",
      tags: [],
      sourceTags: ["dadca60f", "b69388ec", "student"],
      desc: "主要按覆盖范围划分：局域网(LAN)、城域网(MAN)、广域网(WAN)、个人区域网(PAN)；同学资料与 b69388ec 另列拓扑结构、传输技术、使用者分类。",
      pastRef: "",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，Ch1）；upload-b69388ec.docx（同学资料，Ch1）；upload.docx（同学资料，Ch1-4）"
    },
    {
      id: "m1-5",
      title: "1.5 网络性能指标与时延计算",
      tags: ["focus", "calc", "hw"],
      sourceTags: ["dadca60f", "b69388ec", "student"],
      desc: "速率、带宽、吞吐量、4 种时延（发送/传播/处理/排队）、时延带宽积、往返时间 RTT、利用率（同学资料插图另含丢包率）；重点掌握单位换算与时延计算。",
      pastRef: "同学资料 upload.docx 备注：“看看课本，可能会出计算题，计算时延，简单，注意单位换算”。",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，Ch1 & 实例1）；upload-b69388ec.docx（同学资料，Ch1）；______________0_3yt1.pdf（同学资料，P1）；upload.docx（同学资料，Ch1-5）"
    },
    {
      id: "m1-6",
      title: "1.6 网络协议与协议三要素",
      tags: ["focus"],
      sourceTags: ["dadca60f", "b69388ec", "student"],
      desc: "语法（数据与控制信息的结构或格式）、语义（发出何种控制信息、完成何种动作及做出何种响应）、同步（事件实现顺序的详细说明）。",
      pastRef: "",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，Ch1）；upload-b69388ec.docx（同学资料，Ch1）；upload.docx（同学资料，Ch1-6）"
    },
    {
      id: "m1-7",
      title: "1.7 五层体系结构与 TCP/IP 体系结构",
      tags: ["focus", "prin"],
      sourceTags: ["dadca60f", "b69388ec", "student"],
      desc: "五层原理体系结构（应用层、运输层、网络层、数据链路层、物理层）各层功能、TCP/IP 四层对应关系（底两层合并为网络接口层）及逐层封装/解封流程。",
      pastRef: "同学资料 upload.docx 备注：“（可能会出简答）”。",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，Ch1）；upload-b69388ec.docx（同学资料，Ch1）；upload.docx（同学资料，Ch1-7）"
    }
  ],

  cards: [
    {
      id: "ch1-c1",
      tags: ["focus"],
      front: "互联网的两个基本特点是什么？“资源共享”具体包含哪三方面？",
      back: "① 连通性：使互联网上的任意两台主机都能交换信息。\n② 共享性（资源共享）：包括硬件共享、软件共享和数据共享。",
      pastRef: "",
      correction: "",
      helper: "",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，Ch1 P3）；upload-b69388ec.docx（同学资料，Ch1）；upload.docx（同学资料，Ch1-1）"
    },
    {
      id: "ch1-c2",
      tags: ["prin"],
      front: "互联网从工作方式上分为哪两部分？各自组成和作用是什么？",
      back: "① 边缘部分：由所有连接在互联网上的主机组成，用户直接使用，用于进行通信（传送数据、音频和视频）和资源共享。\n② 核心部分：由大量网络和连接这些网络的路由器组成，用于为边缘部分提供连通性和数据交换服务。",
      pastRef: "",
      correction: "",
      helper: "边缘部分是端系统主机，核心部分的核心设备是路由器，二者分工决定分组交换由路由器完成转发。",
      source: "upload-b69388ec.docx（同学资料，Ch1）；upload.docx（同学资料，Ch1-2）"
    },
    {
      id: "ch1-c3",
      tags: ["focus", "prin"],
      front: "比较电路交换、报文交换与分组交换的工作过程、特点与优缺点。",
      back: "① 电路交换：经“建立连接→数据传输→释放连接”三步；在通话全部时间内始终占用端到端通信资源。优点：传输时延小、有序；缺点：线路利用率低，不适应突发流量。\n② 报文交换：整份报文采用存储-转发，无需建链。优点：线路利用率高；缺点：报文长度不确定、转发时延大、节点缓存需求大。\n③ 分组交换（因特网采用）：将报文拆为短分组加首部进行存储-转发。优点：线路利用率高、转发时延小、适应突发流量、利于差错控制；缺点：有分组首部开销，可能乱序或丢失。",
      pastRef: "",
      correction: "",
      helper: "答题抓手：计算机数据具有“突发式”特征，分组交换不预先独占资源且可流水线并行转发，因此成为因特网核心交换方式。",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，Ch1）；upload-b69388ec.docx（同学资料，Ch1）；upload.docx（同学资料，Ch1-3）"
    },
    {
      id: "ch1-c4",
      tags: ["focus", "calc"],
      front: "网络速率单位（kb/s, Mb/s, Gb/s）与数据存储单位（KB, MB, GB）如何换算？全站统一口径是什么？",
      back: "① 速率/带宽单位采用十进制：k = 10³，M = 10⁶，G = 10⁹，T = 10¹²。\n② 存储数据量单位采用二进制：K = 2¹⁰，M = 2²⁰，G = 2³⁰，T = 2⁴⁰。\n③ 字节与比特换算：1 Byte (B) = 8 bit (b)。\n④ 计算除不尽时按课堂批注保留两位小数。",
      pastRef: "同学资料 upload.docx 备注：“可能会出计算题，计算时延，简单，注意单位换算”。",
      correction: "材料勘误：同学资料 upload.docx 第一章正文误写“1Mbps = 1024Kbps = 1024×1024bps”，与同文档性能指标插图及 ______________0_3yt1.pdf 第 1 页课堂 PPT 矛盾，请严格按十进制 10³ 换算速率。",
      helper: "口诀：网速（b/s）用 10 的幂，文件大小（B）用 2 的幂；求时延先把分子分母都换算到 bit 与 b/s。",
      source: "______________0_3yt1.pdf（同学资料，P1 带宽单位 PPT 与手写批注）；upload.docx（同学资料，Ch1-5 汇总图）"
    },
    {
      id: "ch1-c5",
      tags: ["focus", "calc"],
      front: "写出总时延组成、发送时延、传播时延、时延带宽积、RTT 与利用率公式。",
      back: "① 总时延 = 发送时延 + 传播时延 + 处理时延 + 排队时延。\n② 发送时延 = 分组长度(bit) / 发送速率(b/s)。\n③ 传播时延 = 信道长度(m) / 电磁波传播速率(m/s)（自由空间 3.0×10⁸、铜线 2.3×10⁸、光纤 2.0×10⁸ m/s）。\n④ 时延带宽积 = 传播时延 × 带宽（单位 bit，表示某一时刻链路中可容纳的最大比特数）。\n⑤ 往返时间 RTT：通信双方双向交互一次的时间（简化分析近似 2×传播时延；同步卫星约 240 ms）。\n⑥ 利用率与时延关系：D = D₀ / (1 - U)，利用率越高时延急剧增大（通常不追求接近 100%）。",
      pastRef: "",
      correction: "",
      helper: "吞吐量受带宽限制（吞吐量 ≤ 带宽），存在木桶短板效应；丢包率反映网络拥塞程度。",
      source: "upload.docx（同学资料，Ch1-5 正文与2张汇总图）；______________0_3yt1.pdf（同学资料，P1）"
    },
    {
      id: "ch1-c6",
      tags: ["focus", "prin"],
      front: "网络协议三要素是什么？五层体系结构与 TCP/IP 体系结构各层核心功能及对应关系？",
      back: "协议三要素：① 语法（数据与控制信息的结构或格式）；② 语义（需要发出何种控制信息、完成何种动作及做出何种响应）；③ 同步（事件实现顺序的详细说明）。\n五层体系结构：\n• 应用层：通过应用进程间交互完成特定网络应用（HTTP、FTP、DNS）。\n• 运输层：向两台主机进程间通信提供通用数据传输服务（TCP、UDP）。\n• 网络层：为分组选择最佳路径，实现跨网络转发（IP）。\n• 数据链路层：将网络层分组封装成帧，在相邻节点链路上传输与差错检测。\n• 物理层：在物理介质上传输二进制比特流，定义信号如何表示 0 和 1。\nTCP/IP 四层：应用层、运输层、网际层、网络接口层（对应数据链路层 + 物理层）。",
      pastRef: "同学资料 upload.docx 在“五层体系结构以及 TCP/IP 体系结构、各层的功能”标题前标注“（可能会出简答）”。",
      correction: "",
      helper: "OSI 7层（法律标准）→ 合并会话/表示层得 5层原理模型（适于教学）→ 再合并链路/物理层得 TCP/IP 4层（事实标准）。",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，Ch1）；upload-b69388ec.docx（同学资料，Ch1）；upload.docx（同学资料，Ch1-6 & Ch1-7）"
    }
  ],

  demo: {
    mode: "lanes",
    title: "电路交换 vs 报文交换 vs 分组交换（分步时序机制）",
    source: "upload.docx（同学资料，Ch1-3 四张交换原理图）；upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》） & upload-b69388ec.docx（同学资料，Ch1）",
    steps: [
      {
        explain: "Step 0（初始状态）：源主机 H1 有一份报文需经中间节点 R1、R2 发往目的主机 H2。分组交换已预先将报文拆分为 3 个带首部的短分组 P1、P2、P3。",
        lanes: {
          circuit: [{ t: "链路空闲", c: "seg-idle" }, { t: "链路空闲", c: "seg-idle" }, { t: "链路空闲", c: "seg-idle" }],
          message: [{ t: "链路空闲", c: "seg-idle" }, { t: "链路空闲", c: "seg-idle" }, { t: "链路空闲", c: "seg-idle" }],
          packet: [{ t: "链路空闲", c: "seg-idle" }, { t: "链路空闲", c: "seg-idle" }, { t: "链路空闲", c: "seg-idle" }]
        }
      },
      {
        explain: "Step 1（T1 时刻）：电路交换必须先沿途“建立连接”分配专用物理资源（此时不传用户数据）；报文交换与分组交换无需建链，直接开始发往 R1（报文发整包，分组发 P1）。",
        lanes: {
          circuit: [{ t: "01 建立连接", c: "seg-conn" }, { t: "01 建立连接", c: "seg-conn" }, { t: "01 建立连接", c: "seg-conn" }],
          message: [{ t: "发送整报文 →", c: "seg-data" }, { t: "空闲", c: "seg-idle" }, { t: "空闲", c: "seg-idle" }],
          packet: [{ t: "发送 P1 →", c: "seg-p1" }, { t: "空闲", c: "seg-idle" }, { t: "空闲", c: "seg-idle" }]
        }
      },
      {
        explain: "Step 2（T2 时刻）：电路交换连通后像管道一样连续直通；报文交换因整包较长，R1 必须完整接收整份报文才能查表转发；分组交换 R1 已向 R2 转发 P1，同时 H1 向 R1 发送 P2，形成流水线并行。",
        lanes: {
          circuit: [{ t: "02 比特流直通 →", c: "seg-data" }, { t: "02 比特流直通 →", c: "seg-data" }, { t: "02 比特流直通 →", c: "seg-data" }],
          message: [{ t: "整报文继续发送", c: "seg-data" }, { t: "R1 缓存等待收完", c: "seg-idle" }, { t: "空闲", c: "seg-idle" }],
          packet: [{ t: "发送 P2 →", c: "seg-p2" }, { t: "存储转发 P1 →", c: "seg-p1" }, { t: "空闲", c: "seg-idle" }]
        }
      },
      {
        explain: "Step 3（T3 时刻）：分组交换三条链路并行传输（P1 抵达 H2、P2 在 R1→R2、P3 在 H1→R1）；报文交换此时才把整份报文从 R1 发往 R2，转发时延显著大于分组交换。",
        lanes: {
          circuit: [{ t: "03 释放连接", c: "seg-rel" }, { t: "03 释放连接", c: "seg-rel" }, { t: "03 释放连接", c: "seg-rel" }],
          message: [{ t: "空闲", c: "seg-idle" }, { t: "整报文转发 →", c: "seg-data" }, { t: "空闲", c: "seg-idle" }],
          packet: [{ t: "发送 P3 →", c: "seg-p3" }, { t: "存储转发 P2 →", c: "seg-p2" }, { t: "P1 抵达 H2", c: "seg-p1" }]
        }
      },
      {
        explain: "Step 4（对比总结）：分组交换最快完成 P1~P3 还原，不独占链路且节点缓存开销远小于报文交换，最适合计算机的突发流量；电路交换在连续大流量时效率高，但突发流量下信道利用率极低。",
        lanes: {
          circuit: [{ t: "归还资源", c: "seg-idle" }, { t: "归还资源", c: "seg-idle" }, { t: "归还资源", c: "seg-idle" }],
          message: [{ t: "空闲", c: "seg-idle" }, { t: "空闲", c: "seg-idle" }, { t: "整报文到达 H2", c: "seg-data" }],
          packet: [{ t: "完成", c: "seg-idle" }, { t: "完成", c: "seg-idle" }, { t: "H2 还原报文", c: "seg-p1" }]
        }
      }
    ]
  },

  calcExercise: {
    title: "课堂练习 1 + 3MB 课堂批注变式：发送时延与传播时延分步实训",
    prompt: "收发两端传输距离为 1000 km，信号在媒体上传播速率为 2×10⁸ m/s。（1）数据长度 10⁷ bit，发送速率 100 kb/s；（2）数据长度 10³ bit，发送速率 1 Gb/s；（变式）数据长度 3 MB（字节），发送速率 100 kb/s。统一口径：存储 2²⁰、速率 10⁶、结果保留两位小数。",
    source: "______________0_3yt1.pdf（同学资料，P1 练习 1 原题与绿色手写批注）",
    steps: [
      {
        id: "ch1-calc-1",
        label: "步骤 1 · 速率十进制换算",
        question: "将第(1)问发送速率 100 kb/s 换算为 b/s（输入纯数字）：",
        inputType: "number",
        unit: "b/s",
        expected: 100000,
        tolerance: 0.1,
        explanation: "速率采用 10³ 进制：100 kb/s = 100 × 10³ b/s = 100000 b/s。"
      },
      {
        id: "ch1-calc-2",
        label: "步骤 2 · 第(1)问发送时延",
        question: "发送时延 = 数据长度(bit) / 发送速率(b/s) = 10⁷ / 10⁵ = ？",
        inputType: "number",
        unit: "s",
        expected: 100,
        tolerance: 0.01,
        explanation: "发送时延 = 10⁷ bit / (100 × 10³ b/s) = 100 s。"
      },
      {
        id: "ch1-calc-3",
        label: "步骤 3 · 传播时延（两问共用）",
        question: "传播时延 = 信道长度(m) / 传播速率(m/s) = (1000×10³) / (2×10⁸)，换算为毫秒(ms)：",
        inputType: "number",
        unit: "ms",
        expected: 5,
        tolerance: 0.01,
        explanation: "传播时延 = 10⁶ m / (2×10⁸ m/s) = 0.005 s = 5 ms，与数据长度和带宽无关。"
      },
      {
        id: "ch1-calc-4",
        label: "步骤 4 · 第(2)问发送时延",
        question: "数据长度 10³ bit，发送速率 1 Gb/s（10⁹ b/s），求发送时延并换算为微秒(μs)：",
        inputType: "number",
        unit: "μs",
        expected: 1,
        tolerance: 0.01,
        explanation: "发送时延 = 10³ / 10⁹ s = 10⁻⁶ s = 1 μs（远小于 5 ms 的传播时延）。"
      },
      {
        id: "ch1-calc-5",
        label: "步骤 5 · 课堂 3MB 变式（易错单位换算）",
        question: "数据长度 3 MB（字节），发送速率 100 kb/s。按 M = 2²⁰、1 B = 8 bit 换算并保留两位小数，求发送时延：",
        inputType: "number",
        unit: "s",
        expected: 251.66,
        tolerance: 0.02,
        explanation: "L = 3 × 2²⁰ × 8 = 25,165,824 bit；R = 100 × 10³ = 100,000 b/s；t_发送 = 25,165,824 / 100,000 = 251.65824 s ≈ 251.66 s。"
      }
    ]
  },

  homeworks: [
    {
      id: "ch1-hw-1",
      title: "第一章实例 1（2.5 MB 文件总时延计算）",
      question: "在一条带宽为 5 Mb/s 点对点链路上，主机 A 向主机 B 发送一个长度为 2.5 MB 的文件。已知两地相距 1000 km，数据在此链路上的传播速率为 2×10⁸ m/s。不考虑处理时延和排队时延的情况下，求总时延。",
      textbookAnswerStatus: "原文件答案 / 课后答案原文：待补（upload-dadca60f.docx 实例 1 仅给题干未附答案；已上传材料中第一章无 1-xx 课后习题）。",
      originalMaterialAnswer: "",
      derivedSteps: [
        "【步骤 1：统一单位换算】（按全站统一与课堂批注口径：存储 M = 2²⁰，速率 M = 10⁶，1 B = 8 bit）\n• 文件长度 L = 2.5 MB = 2.5 × 2²⁰ B = 2.5 × 1,048,576 × 8 bit = 20,971,520 bit\n• 发送速率 R = 5 Mb/s = 5 × 10⁶ b/s\n• 信道长度 d = 1000 km = 10⁶ m；传播速率 v = 2 × 10⁸ m/s",
        "【步骤 2：求发送时延】\nt_发送 = L / R = 20,971,520 bit / (5 × 10⁶ b/s) = 4.194304 s",
        "【步骤 3：求传播时延】\nt_传播 = d / v = 10⁶ m / (2 × 10⁸ m/s) = 0.005 s（即 5 ms）",
        "【步骤 4：求总时延】\n因忽略处理时延与排队时延：\nt_总 = t_发送 + t_传播 = 4.194304 s + 0.005 s = 4.199304 s ≈ 4.20 s（保留两位小数）。"
      ],
      pastRef: "",
      helperNote: "辅助理解：中间步骤保留完整小数，最后一步再按两位小数四舍五入得 4.20 s，可避免中间提前截断带来的 0.01 s 误差。",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，实例 1）；换算口径依据 ______________0_3yt1.pdf（同学资料，P1）"
    },
    {
      id: "ch1-hw-2",
      title: "课堂练习 1 第(3)问：发送时延与传播时延占比结论",
      question: "结合练习 1 计算结果——(1) 发送时延 100 s、传播时延 5 ms；(2) 发送时延 1 μs、传播时延 5 ms，从计算中可以得到什么结论？",
      textbookAnswerStatus: "同学课堂手写已有结论（教材课后答案原文：待补）。",
      originalMaterialAnswer: "______________0_3yt1.pdf 第 1 页手写结论：如果数据长度大、发送速率低，发送时延较长，在总时延中占比大；若数据长度小且发送速率高，传播时延在总时延中占比大。",
      derivedSteps: [
        "【情况(1) 数值对比】100 s vs 0.005 s → 发送时延占总时延 99.99% 以上，瓶颈在接口发送速率与数据量。",
        "【情况(2) 数值对比】0.000001 s vs 0.005 s → 传播时延占总时延 99.98% 以上，瓶颈在物理距离与电磁波传播速率。",
        "【归纳要点】提高链路带宽只能缩短发送时延，无法缩短传播时延；针对短分组高速远距链路，传播时延占主导。"
      ],
      pastRef: "",
      helperNote: "",
      source: "______________0_3yt1.pdf（同学资料，P1 练习 1 手写稿）"
    }
  ],

  quiz: [
    {
      id: "ch1-q1",
      question: "1. 互联网的两个基本特点是？",
      options: ["高速性与安全性", "连通性与共享性", "可靠性与无连接性", "分布性与透明性"],
      answer: 1,
      explanation: "互联网的两个基本特点是连通性和共享性（含硬件共享、软件共享和数据共享）。",
      source: "upload-dadca60f.docx（老师权威《计算机网络章节重要知识点》，Ch1 P3）；upload.docx（同学资料，Ch1-1）",
      jump: { chapter: 1, tab: "cards", cardIndex: 0 }
    },
    {
      id: "ch1-q2",
      question: "2. 下列哪种交换方式在通话全部时间内始终占用端到端通信资源，面对突发流量线路利用率低？",
      options: ["分组交换", "报文交换", "电路交换", "统计时分交换"],
      answer: 2,
      explanation: "电路交换需经“建立连接→数据传输→释放连接”，整个通信过程独占端到端物理资源。",
      source: "upload.docx（同学资料，Ch1-3）；upload-b69388ec.docx（同学资料，Ch1）",
      jump: { chapter: 1, tab: "demo" }
    },
    {
      id: "ch1-q3",
      question: "3. 按课堂统一单位口径，下列换算完全正确的是？",
      options: ["1 Mb/s = 2²⁰ b/s", "1 kb/s = 1024 b/s", "1 MB = 2²⁰ B = 2²⁰ × 8 bit", "1 Byte = 10 bit"],
      answer: 2,
      explanation: "速率单位采用十进制 10³（1 Mb/s = 10⁶ b/s），存储数据量采用二进制 2¹⁰（1 MB = 2²⁰ B），1 B = 8 bit。",
      source: "______________0_3yt1.pdf（同学资料，P1）；upload.docx（同学资料，Ch1-5 汇总图）",
      jump: { chapter: 1, tab: "cards", cardIndex: 3 }
    },
    {
      id: "ch1-q4",
      question: "4. 某信道传播时延为 2 ms，带宽为 100 Mb/s，该链路的时延带宽积为？",
      options: ["2 × 10⁵ bit", "2 × 10⁸ bit", "5 × 10⁴ bit", "2 × 10⁵ Byte"],
      answer: 0,
      explanation: "时延带宽积 = 传播时延 × 带宽 = 2×10⁻³ s × 100×10⁶ b/s = 2×10⁵ bit。",
      source: "upload.docx（同学资料，Ch1-5）",
      jump: { chapter: 1, tab: "cards", cardIndex: 4 }
    },
    {
      id: "ch1-q5",
      question: "5. 在 TCP/IP 体系结构中，将五层原理体系结构的“数据链路层 + 物理层”合并为哪一层？",
      options: ["网际层", "传输层", "网络接口层", "物理接入层"],
      answer: 2,
      explanation: "TCP/IP 四层体系结构为：应用层、运输层、网际层、网络接口层。",
      source: "upload.docx（同学资料，Ch1-7）；upload-b69388ec.docx（同学资料，Ch1）",
      jump: { chapter: 1, tab: "cards", cardIndex: 5 }
    }
  ]
};
