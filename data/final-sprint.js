// 最后冲刺模块独立数据文件：雨课堂「计算机网络」选择题库 139 题（12-25）
// 与第 1~6 章及补充模块完全独立，不混入旧模块数据。
window.FINAL_SPRINT_DATA = [
  {
    "id": 2,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "与线路交换相比，分组交换最大的缺点是( )。",
    "options": {
      "A": "不能实现链路共享",
      "B": "不能实现速率转换",
      "C": "增大延迟",
      "D": "不能实现速率转换"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "分组要存储转发、排队，时延增大；共享链路和速率转换恰是分组交换的优点。（B=D 重复选项，题库缺陷）"
  },
  {
    "id": 6,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "按照地理范围大小递增的顺序，给计算机网络排名( )。",
    "options": {
      "A": "WAN, MAN, LAN, PAN",
      "B": "PAN, LAN, MAN, WAN",
      "C": "PAN, LAN, WAN, MAN",
      "D": "LAN, PAN, WAN, MAN"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "个人区域网 PAN（约 10m）< 局域网 LAN（约 1km）< 城域网 MAN（5~50km）< 广域网 WAN（几十到几千 km）。"
  },
  {
    "id": 12,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "组建计算机网络的目的是实现联网计算机系统的( )共享。",
    "options": {
      "A": "地址",
      "B": "硬件资源",
      "C": "软件资源",
      "D": "硬件资源和软件资源"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "连通性与资源共享是网络两大功能，资源包括硬件、软件和信息。"
  },
  {
    "id": 14,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "网络协议的主要要素为( )。",
    "options": {
      "A": "语法、语义和同步",
      "B": "数据格式、编码、信号电平",
      "C": "数据格式、控制信息、速度匹配",
      "D": "编码、控制信息、同步"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "语法（数据格式）、语义（控制信息含义）、同步（事件顺序）。"
  },
  {
    "id": 17,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "虚电路服务中分组的顺序是( )。",
    "options": {
      "A": "总是与发送顺序相反到达目的站",
      "B": "到达顺序是任意的",
      "C": "总是按发送顺序到达目的站",
      "D": "到达目的站时可能不按发送顺序"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "虚电路所有分组走同一逻辑路径，按序到达；数据报方式才可能乱序。"
  },
  {
    "id": 23,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "在TCP/IP体系结构中，解决计算机到计算机间通信问题的层次是",
    "options": {
      "A": "网络接口层",
      "B": "网际层",
      "C": "传输层",
      "D": "应用层"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "网际层（IP）负责主机到主机；传输层负责进程到进程（端到端）。"
  },
  {
    "id": 33,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "从一个工作站发出一个数据包的第一个比特开始到该比特到达接收方为止的时延称为_______，它取决于_________。",
    "options": {
      "A": "传输时延，网卡的传输速率",
      "B": "传播时延，信道的传播速率",
      "C": "传输时延，信道的传播速率",
      "D": "传播时延，网卡的传输速率"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "第一个比特在链路上\"跑\"的时间是传播时延 = 距离 ÷ 传播速率；发送时延（传输时延）是把整个分组推上链路的时间 = 数据量 ÷ 速率。"
  },
  {
    "id": 39,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "世界上很多国家都相继组建了自己国家的公用数据网，现有的公用数据网大多采用（ ）。",
    "options": {
      "A": "分组交换方式",
      "B": "报文交换方式",
      "C": "电路交换方式",
      "D": "以上都不是"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "公用数据网（如 X.25、帧中继及后来的 IP 网）以分组交换为基础。"
  },
  {
    "id": 42,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "在TCP/IP中，解决计算机到计算机之间通信问题的层次是（ ）。",
    "options": {
      "A": "应用层",
      "B": "传输层",
      "C": "网际层",
      "D": "网络接口层"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "与 23 题重复，网际层。"
  },
  {
    "id": 44,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "分组交换相比报文交换的主要改进是（ ）",
    "options": {
      "A": "差错控制更加完善",
      "B": "路由算法更加简单",
      "C": "传输单位更小且有固定的最大长度",
      "D": "传输单位更大且有固定的最大长度"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "报文切成分组（限制最大长度），存储转发时延小、便于差错控制与流水。"
  },
  {
    "id": 45,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "计算机网络分为广域网、城域网和局域网，其划分的主要依据是（ ）",
    "options": {
      "A": "网络的作用范围",
      "B": "网络的拓扑结构",
      "C": "网络的通信方式",
      "D": "网络的传输介质"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "按覆盖范围（作用范围）分类。"
  },
  {
    "id": 46,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "描述网络协议三要素的是（ ）",
    "options": {
      "A": "数据格式、编码、信号电平",
      "B": "数据格式、控制信息、速度匹配",
      "C": "语法、语义、同步",
      "D": "编码、控制信息、同步"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "与 14 题重复。"
  },
  {
    "id": 48,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "当数据由端系统A传送至端系统B时，不参与数据封装工作的是（ ）",
    "options": {
      "A": "物理层",
      "B": "数据链路层",
      "C": "网络层",
      "D": "表示层"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": true,
    "explanation": "经典口径：物理层只传比特、不加首部，不参与封装；表示层在 OSI 中参与封装。若按 TCP/IP 体系理解（无表示层），题库也可能想选 D。考试遇原题优先 A。"
  },
  {
    "id": 49,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "在OSI参考模型中，路由器、交换机、集线器实现的最高功能层分别是（ ）",
    "options": {
      "A": "2、2、1",
      "B": "2、2、2",
      "C": "3、2、1",
      "D": "3、2、2"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "路由器网络层（3）、交换机数据链路层（2）、集线器物理层（1）。"
  },
  {
    "id": 50,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "在TCP/IP参考模型中，由传输层相邻的下一层实现的主要功能是（ ）",
    "options": {
      "A": "对话管理",
      "B": "路由选择",
      "C": "端到端报文段传输",
      "D": "结点到结点间流量控制"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "传输层下一层是网际层，核心功能路由选择。"
  },
  {
    "id": 51,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "有一个点对点链路的长度为50km，若数据在此链路上的传播速率为2×10⁸m/s，要使发送512B分组的发送时延和传播时延相等，则该链路的带宽是（ ）",
    "options": {
      "A": "2.05Mb/s",
      "B": "4.1Mb/s",
      "C": "16.38Mb/s",
      "D": "32.76Mb/s"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "传播时延 = 50×10³ ÷ 2×10⁸ = 250μs；发送时延 = 512×8 bit ÷ 带宽，令其 = 250μs，得带宽 = 4096 ÷ 250×10⁻⁶ ≈ 16.38Mb/s。（已验算）"
  },
  {
    "id": 74,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "下列（ ）是分组交换网络的缺点。",
    "options": {
      "A": "信道利用率低",
      "B": "附加信息开销大",
      "C": "传播时延大",
      "D": "不同规格的终端很难相互通信"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "每个分组都要带首部，附加开销大；信道利用率高恰是其优点。"
  },
  {
    "id": 118,
    "chapter": 1,
    "chapterName": "第 1 章 概述",
    "question": "下列有关数据报和虚电路的叙述中，错误的是（ ）。",
    "options": {
      "A": "数据报方式中，某个结点若因故障而丢失分组，则其他分组仍可正常传输",
      "B": "数据报方式中，每个分组独立地进行路由选择和转发，不同分组之间没有必然联系",
      "C": "虚电路方式中，属于同一虚电路的分组按照同一路由转发",
      "D": "尽管虚电路方式是面向连接的，但它并不保证分组的有序到达"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "虚电路同路转发，保证按序到达，D 说反了。"
  },
  {
    "id": 7,
    "chapter": 2,
    "chapterName": "第 2 章 物理层",
    "question": "在同一时刻，通信双方可以同时发送数据的信道通信方式为( )。",
    "options": {
      "A": "半双工通信",
      "B": "单工通信",
      "C": "双向交替通信",
      "D": "全双工通信"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "全双工 = 双向同时；半双工 = 双向交替；单工 = 单向。"
  },
  {
    "id": 18,
    "chapter": 2,
    "chapterName": "第 2 章 物理层",
    "question": "在以下传输介质中，带宽最宽，抗干扰能力最强的是( )。",
    "options": {
      "A": "双绞线",
      "B": "无线信道",
      "C": "同轴电缆",
      "D": "光纤"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "光纤带宽最大、不受电磁干扰。"
  },
  {
    "id": 27,
    "chapter": 2,
    "chapterName": "第 2 章 物理层",
    "question": "香农定理描述了有限带宽、有随机热噪声信道的最大传输率与信道带宽、信号噪声功率比之间的关系。按照香农定理，如果信号与噪声功率比S/N=1000，带宽B=3000 Hz，则数据传输最大速率约为______",
    "options": {
      "A": "1000bps",
      "B": "3000bps",
      "C": "10 Kbps",
      "D": "30 Kbps"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "C = B·log₂(1+S/N) = 3000×log₂(1001) ≈ 3000×9.97 ≈ 30Kbps。（已验算）"
  },
  {
    "id": 28,
    "chapter": 2,
    "chapterName": "第 2 章 物理层",
    "question": "以下关于物理层的描述中，错误的是________。",
    "options": {
      "A": "物理层处于网络参考模型中的最低层，直接与传输介质相连",
      "B": "物理层设计时主要考虑如何在连接开放系统的传输介质上传输各种的比特流",
      "C": "设置物理层的目的是为数据链路层屏蔽传输介质与设备的差异性",
      "D": "物理层的传输可靠性靠自己解决"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "物理层不保证可靠传输，可靠性由上层（链路层差错检测、运输层确认重传）负责。"
  },
  {
    "id": 29,
    "chapter": 2,
    "chapterName": "第 2 章 物理层",
    "question": "以下关于曼彻斯特编码技术的描述中，错误的是________。",
    "options": {
      "A": "曼彻斯特的编码规则是：每比特的周期T分为前T/2与后T/2两部分；通过前T/2传送该比特的反码，通过后T/2传送该比特的原码",
      "B": "利用电平跳变可以产生收发双方的同步信号",
      "C": "差分曼彻斯特编码与曼彻斯特编码不同点是：一个比特开始处发生电平跳变表示传输二进制“0”，不发生跳变表示传输二进制“1”",
      "D": "曼彻斯特编码传输速率是100Mbps，则发送时钟信号频率是125MHz"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": true,
    "explanation": "曼彻斯特每比特中间必跳变，100Mbps 需要 200MHz 时钟，D 的 125MHz 明确错误。A 项的电平约定（前反码后原码）依教材约定不同可能反过来，但题库意图选 D。"
  },
  {
    "id": 38,
    "chapter": 2,
    "chapterName": "第 2 章 物理层",
    "question": "下列哪种连接方式采用上、下行不对称的高速数据调制技术（ ）",
    "options": {
      "A": "ADSL",
      "B": "ISDN",
      "C": "HFC",
      "D": "Cable Modem"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": true,
    "explanation": "ADSL 的 A 就是 Asymmetric（不对称），教材标准答案。严格说 HFC/Cable Modem 上下行也不对称，但题库按 ADSL 出题。"
  },
  {
    "id": 41,
    "chapter": 2,
    "chapterName": "第 2 章 物理层",
    "question": "用户要连接到互联网，必须先连接到某个ISP，以获得上网所需要的IP地址。目前使用比较普遍的宽带接入方式是（ ）",
    "options": {
      "A": "ADSL",
      "B": "HFC",
      "C": "FTTX",
      "D": "以上都不是"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": true,
    "explanation": "按现行教材（光纤到户 FTTx 已普及）选 C；此题源于旧题库，十年前标准答案是 ADSL。若老师按旧答案判，A 也有可能——记住这个分歧。"
  },
  {
    "id": 43,
    "chapter": 2,
    "chapterName": "第 2 章 物理层",
    "question": "双绞线分（ ）两种。",
    "options": {
      "A": "基带和窄带",
      "B": "基带和宽带",
      "C": "粗和细",
      "D": "屏蔽和非屏蔽"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "STP（屏蔽）与 UTP（非屏蔽）；粗/细是同轴电缆的分类。"
  },
  {
    "id": 47,
    "chapter": 2,
    "chapterName": "第 2 章 物理层",
    "question": "负责将比特转换成电信号进行传输的层是（ ）",
    "options": {
      "A": "应用层",
      "B": "网络层",
      "C": "数据链路层",
      "D": "物理层"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "物理层管比特在介质上的信号表示。"
  },
  {
    "id": 52,
    "chapter": 2,
    "chapterName": "第 2 章 物理层",
    "question": "影响信道最大传输速率的因素主要由（ ）",
    "options": {
      "A": "信道带宽和信噪比",
      "B": "码元传输速率和噪声功率",
      "C": "频率特性和带宽",
      "D": "发送功率和噪声功率"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "香农公式 C = B·log₂(1+S/N)，就看带宽和信噪比。"
  },
  {
    "id": 53,
    "chapter": 2,
    "chapterName": "第 2 章 物理层",
    "question": "不含同步信息的编码是（ ）。I.非归零编码 II.曼彻斯特编码 III.差分曼彻斯特编码",
    "options": {
      "A": "仅I",
      "B": "仅II",
      "C": "仅I和II",
      "D": "I、II、III"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "非归零编码长串相同比特无跳变，收发无法同步；两种曼彻斯特每比特都有跳变，自带同步。"
  },
  {
    "id": 54,
    "chapter": 2,
    "chapterName": "第 2 章 物理层",
    "question": "在下列因素中，不影响信道数据传输速率的是（ ）。",
    "options": {
      "A": "信噪比",
      "B": "频带宽度",
      "C": "调制速率",
      "D": "信号传播速度"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "传播速度影响时延，不影响速率上限。"
  },
  {
    "id": 65,
    "chapter": 2,
    "chapterName": "第 2 章 物理层",
    "question": "10BASE-T以太网采用的传输介质是（ ）。",
    "options": {
      "A": "双绞线",
      "B": "同轴电缆",
      "C": "光纤",
      "D": "微波"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "T = Twisted pair 双绞线（星形拓扑、集线器/交换机）。"
  },
  {
    "id": 96,
    "chapter": 2,
    "chapterName": "第 2 章 物理层",
    "question": "下列选项中不属于网络设备的是（ )。",
    "options": {
      "A": "交换机和路由器",
      "B": "网关和网桥",
      "C": "光缆和微波",
      "D": "中继器和集线器"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "光缆、微波是传输介质，不是设备。"
  },
  {
    "id": 1,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "数据链路层在物理层提供比特流传输服务的基础上，在通信的实体之间建立数据链路连接，传送的数据单元是( )。",
    "options": {
      "A": "比特",
      "B": "分组",
      "C": "帧",
      "D": "报文"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "链路层 PDU 是帧；物理层比特、网络层分组、应用层报文。"
  },
  {
    "id": 3,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "用交换机连接的工作站集合",
    "options": {
      "A": "同属一个冲突域，也同属一个广播域",
      "B": "不属一个冲突域，但同属一个广播域",
      "C": "不属一个冲突域，也不属一个广播域",
      "D": "不属一个冲突域，也不属一个广播域"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "交换机每个端口一个冲突域，但广播帧仍全网洪泛，同属一个广播域（无 VLAN 时）。（C=D 重复选项）"
  },
  {
    "id": 5,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "二层交换机作为局域网上的互连设备，主要作用于( )。",
    "options": {
      "A": "物理层",
      "B": "高层",
      "C": "网络层",
      "D": "数据链路层"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "二层 = 数据链路层，按 MAC 地址转发。"
  },
  {
    "id": 13,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "MAC地址一共有48比特，它们( )。",
    "options": {
      "A": "从出厂时就被固化在网卡中",
      "B": "可以随时设置，改变地址",
      "C": "特定机构可以改变其地址",
      "D": "不可以设置伪MAC地址"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": true,
    "explanation": "教材口径：MAC 固化在网卡 ROM 中，出厂即定。现实中操作系统可软件改 MAC（D 实际为假），但题库按教材选 A。"
  },
  {
    "id": 19,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "具有5个10M端口的集线器的总带宽可以达到( )。",
    "options": {
      "A": "50M",
      "B": "10M",
      "C": "2M",
      "D": "5M"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "集线器是共享总线，总带宽就是 10M，5 台平分；交换机才是每端口独享。"
  },
  {
    "id": 21,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "要发送到数据为101110。采用CRC的生成多项式是P(X)=X³+X+1，试求应添加在数据后面的余数",
    "options": {
      "A": "1110",
      "B": "110",
      "C": "100",
      "D": "101"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "P = 1011（4 位，余数 3 位）；101110 后补 3 个 0 除以 1011，余数 110。（已验算）"
  },
  {
    "id": 24,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "使用CSMA/CD协议，若检测到信道忙，则",
    "options": {
      "A": "不停的检测，一直到信道转为空闲",
      "B": "执行指数退避算法",
      "C": "随机等待一段时间再检测",
      "D": "直接发送"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "先听后发：忙就持续监听等空闲；指数退避是检测到冲突之后才做的。"
  },
  {
    "id": 26,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "（图片题，原图在雨课堂）如图1所示两个局域网LAN1和LAN2通过网桥1和网桥2互联后形成的网络结构。设站A发送一个帧，但其目的地址均不在这两个网桥的地址转发表中，这样结果会是该帧______。[图意：上方总线型 LAN1 挂有站 B，下方总线型 LAN2 挂有站 A，网桥 1 与网桥 2 各自同时连接 LAN1 和 LAN2，两桥与两网构成环路]",
    "options": {
      "A": "经桥1（或桥2）后被站B接收",
      "B": "被桥1（或桥2）丢弃",
      "C": "在整个网络中无限次地循环下去",
      "D": "经桥1（或桥2）到达LAN2，再经桥2（或桥1）返回LAN1后被站A接收"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "目的地址未知 → 两桥都洪泛；帧在环路里被反复转发、不断复制，形成广播风暴，无限循环。这正是生成树协议（STP）要解决的问题。"
  },
  {
    "id": 30,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "按照0比特插入/删除方法规定，在两个标志字段为F之间的比特序列中，如果检查出连续的________1，不管后面的比特位是0或1，都需要增加1个0。",
    "options": {
      "A": "4",
      "B": "5",
      "C": "6",
      "D": "8"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "连续 5 个 1 后插 0，避免与标志字段 01111110（6 个 1）混淆。"
  },
  {
    "id": 31,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "下列设备中，可隔绝广播风暴的是______。",
    "options": {
      "A": "交换器",
      "B": "网桥",
      "C": "MODEM",
      "D": "路由器"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "路由器不转发广播，天然隔绝广播域；交换机/网桥都洪泛广播。"
  },
  {
    "id": 34,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "一台主机正在检测所收到的帧的校验和，这个动作发生在OSI模型的哪一层？（ ）",
    "options": {
      "A": "物理层",
      "B": "数据链路层",
      "C": "网络层",
      "D": "运输层"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "帧的 FCS 校验在数据链路层。"
  },
  {
    "id": 35,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "交换机收到一个帧，但该帧的目标地址在其MAC地址表中找不到对应，交换机将（ ）",
    "options": {
      "A": "洪泛",
      "B": "丢弃",
      "C": "退回",
      "D": "转发给网关"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "未知单播帧向除入端口外所有端口洪泛。"
  },
  {
    "id": 40,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "数据链路层的三个基本问题不包括（ ）",
    "options": {
      "A": "封装成帧",
      "B": "透明传输",
      "C": "差错检测",
      "D": "差错纠错"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "三个基本问题：封装成帧、透明传输、差错检测（只检错不纠错，纠错靠重传）。"
  },
  {
    "id": 55,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "用集线器连接的工作站集合（ ）。",
    "options": {
      "A": "同属一个冲突域，也同属一个广播域",
      "B": "不同属一个冲突域，但同属一个广播域",
      "C": "不同属一个冲突域，也不同属一个广播域",
      "D": "同属一个冲突域，但不同属一个广播域"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "集线器是多端口中继器，全体共享一条总线：一个冲突域、一个广播域。与 3 题对照记。"
  },
  {
    "id": 56,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "若有5台计算机连接到10Mb/s的集线器上，则每台计算机分得的平均带宽至多为（ ）。",
    "options": {
      "A": "2Mb/s",
      "B": "5Mb/s",
      "C": "10Mb/s",
      "D": "50Mb/s"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "共享 10M ÷ 5 台 = 2M。"
  },
  {
    "id": 57,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "下列关于中继器和集线器的说法中，不正确的是（ ）。",
    "options": {
      "A": "二者都可以工作在OSI参考模型的物理层",
      "B": "二者都可以对信号进行整形和放大",
      "C": "通过中继器或集线器互连的网段数量不受限制",
      "D": "中继器通常只有两个接口，而集线器通常由4个或更多端口"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "受时延与信号衰减限制，互连网段数有限制（如 5-4-3 规则）。"
  },
  {
    "id": 58,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "下列不属于数据链路层功能的是（ ）。",
    "options": {
      "A": "帧定界",
      "B": "电路管理",
      "C": "差错控制",
      "D": "流量控制"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "电路管理是物理层（电路交换）的事。"
  },
  {
    "id": 59,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "HDLC协议对01111100 01111110组帧后，对应的比特串为（ ）。",
    "options": {
      "A": "01111100 00111110 10",
      "B": "01111100 01111101 01111110",
      "C": "01111100 01111101 0",
      "D": "01111100 01111110 01111101"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "原串 0111110001111110，凡连续 5 个 1 后插 0：得 01111100 00111110 10。（已验算）"
  },
  {
    "id": 60,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "要发送的数据是1101 0110 11，采用CRC校验，生成多项式是10011，那么最终发送的数据应是（ ）。",
    "options": {
      "A": "1101 0110 1110 10",
      "B": "1101 0110 1101 10",
      "C": "1101 0110 1111 10",
      "D": "1111 0011 0111 00"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "生成多项式 5 位 → 余数 4 位；1101011011 补 4 个 0 除以 10011 余 1110，发送串 = 数据 + 1110 = 1101 0110 1111 10。（已验算）"
  },
  {
    "id": 61,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "在CSMA的1坚持协议中，当站点监听到总线忙时，则（ ）直到介质空闲。",
    "options": {
      "A": "延迟一个固定的时间单位再监听",
      "B": "继续监听",
      "C": "延迟一个随机的时间单位再监听",
      "D": "放弃监听"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "1-坚持 = 一直听、空闲立刻发（概率 1 发送）。"
  },
  {
    "id": 62,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "在CSMA/CD协议的定义中，“争用期”指的是（ ）。",
    "options": {
      "A": "信道在最远两个站点之间往返传输的",
      "B": "信号从一端传输到另一端的时间",
      "C": "从发送开始到收到应答的时间",
      "D": "从发送完毕到收到应答的时间"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "争用期 = 最远两站往返传播时延 2τ（A 项文字截断，缺\"时间\"）。最小帧长由此定：64 字节。"
  },
  {
    "id": 63,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "在以太网的二进制指数退避算法中，在11次冲突之后，站点会在0~（ ）之间选择一个随机数。",
    "options": {
      "A": "255",
      "B": "511",
      "C": "1023",
      "D": "2047"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "k = min(冲突次数, 10) = 10，随机数取 0 ~ 2¹⁰−1 = 1023。（已验算）"
  },
  {
    "id": 64,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "下列关于CSMA/CD协议的叙述中，错误的是（ ）。",
    "options": {
      "A": "边发送数据帧，边检测是否发生冲突",
      "B": "适用于无线网络，以实现无线连路共享",
      "C": "需要根据网络跨距和数据传输速率限定最小帧长",
      "D": "当信号传播时延趋近0时，信道利用率趋近100%"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "无线网无法边发边检测冲突，用的是 CSMA/CA。"
  },
  {
    "id": 66,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "网卡实现的主要功能在（ ）。",
    "options": {
      "A": "物理层和数据链路层",
      "B": "数据链路层和网络层",
      "C": "物理层和网络层",
      "D": "数据链路层和应用层"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "网卡 = 物理层（信号）+ 数据链路层（帧、MAC）。"
  },
  {
    "id": 67,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "下列关于虚拟局域网（VLAN）的说法中，不正确的是（ ）。",
    "options": {
      "A": "虚拟局域网建立在交换技术的基础上",
      "B": "虚拟局域网通过硬件方式实现逻辑分组与管理",
      "C": "虚拟局域网的划分与计算机的时机物理位置无关",
      "D": "虚拟局域网中的计算机可以处于不同的局域网中"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "VLAN 靠软件配置实现逻辑分组，不靠硬件接线。"
  },
  {
    "id": 68,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "下列选项中，（ ）不是虚拟局域网（VLAN）的优点。",
    "options": {
      "A": "有效共享网络资源",
      "B": "简化网络管理",
      "C": "链路聚合",
      "D": "提高网络安全性"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "链路聚合是另一项交换技术，与 VLAN 无关。"
  },
  {
    "id": 69,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "以太网交换机的自学习功能是指（ ）。",
    "options": {
      "A": "记录帧的源MAC地址与该帧进入交换机的接口号",
      "B": "记录帧的目的MAC地址与该帧进入交换机的接口号",
      "C": "记录分组的源IP地址与该分组进入交换机的接口号",
      "D": "记录分组目的IP地址与该分组进入交换机的接口号"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "学的是\"源 MAC 在哪个口\"，以后发往该 MAC 就走这个口。"
  },
  {
    "id": 70,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "当以太网交换机某接口收到帧时，若在交换机表中未找到目的MAC地址，则（ ）。",
    "options": {
      "A": "将帧发送到特定接口进行ARP查询",
      "B": "丢弃该帧",
      "C": "将帧发送到除本接口以外的所有接口",
      "D": "将帧发送给DHCP服务器"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "与 35 题重复：洪泛。"
  },
  {
    "id": 71,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "下列关于交换机的叙述中，正确的是（ ）。",
    "options": {
      "A": "以太网交换机本质上是一种多端口网桥",
      "B": "通过交换机连接的一组工作站构成一个冲突域",
      "C": "交换机每个接口所连接的网络构成一个独立的广播域",
      "D": "以太网交换机可实现采用不同网络层协议的网络互连"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "交换机 = 多端口网桥；每端口一个冲突域，但全体一个广播域（无 VLAN 时）。"
  },
  {
    "id": 72,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "对应交换机连接的10Mb/s的共享式以太网，若共有10个用户，则每个用户能够占有的带宽为（ ）。",
    "options": {
      "A": "1Mb/s",
      "B": "2Mb/s",
      "C": "10Mb/s",
      "D": "100Mb/s"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": true,
    "explanation": "交换机每端口独享带宽，10 个用户各 10Mb/s。题干\"共享式\"表述有误——若真是共享式（集线器）则每人 1Mb/s 选 A；出题意图明显是考\"交换机独享\"，选 C。"
  },
  {
    "id": 78,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "以太网交换机中的MAC地址映射表是（ ）。",
    "options": {
      "A": "是由交换机的生产厂商建立的",
      "B": "是交换机在数据转发过程中通过学习动态建立的",
      "C": "是由网络管理员建立的",
      "D": "此是由网络用户利用特殊的命令建立的。"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "自学习动态建立，老化更新。"
  },
  {
    "id": 105,
    "chapter": 3,
    "chapterName": "第 3 章 数据链路层",
    "question": "下面对虚拟局域网的说法中，错误的是（ ）。",
    "options": {
      "A": "虚拟局域网是一种全新局域网，其基础是虚拟技术",
      "B": "虚拟局域网是一个逻辑子网",
      "C": "每个虚拟局域网是一个独立的广播域",
      "D": "虚拟局域网通过软件实现虚拟成员的增加、移动和改变"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "VLAN 不是全新局域网，是在现有以太网上逻辑划分；每个 VLAN 一个广播域。"
  },
  {
    "id": 4,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "如果想让ping命令实现不间断向目标IP发送数据包，直到我们强迫其停止这个功能，需要在ping命令后加参数( )",
    "options": {
      "A": "-t",
      "B": "-l",
      "C": "-n",
      "D": "-m"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "Windows ping -t 持续发送；-n 指定次数，-l 指定包大小。"
  },
  {
    "id": 8,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "ARP协议的主要功能是( )。",
    "options": {
      "A": "将IP地址解析为物理地址",
      "B": "将物理地址解析为IP地址",
      "C": "将主机域名解析为IP地址",
      "D": "将IP地址解析为主机域名"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "ARP：IP → MAC；域名 → IP 是 DNS。"
  },
  {
    "id": 9,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "下面哪个IP地址是有效的？",
    "options": {
      "A": "202.280.130.45",
      "B": "130.192.33.45",
      "C": "192.256.130.45",
      "D": "280.192.33.456"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "每段 0~255，A/C/D 都有超 255 的段。"
  },
  {
    "id": 10,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "路由器是一种常用的网络互联设备，工作在OSI的( )上。",
    "options": {
      "A": "物理层",
      "B": "数据链路层",
      "C": "网络层",
      "D": "传输层"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "路由器按 IP 转发，网络层。"
  },
  {
    "id": 11,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "通常，小规模网络可以使用( )。",
    "options": {
      "A": "A类IP地址",
      "B": "B类IP地址",
      "C": "C类IP地址",
      "D": "D类IP地址"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "C 类每网 254 台主机，适合小网；D 类是组播。"
  },
  {
    "id": 15,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "检查网络连通性的是( )。",
    "options": {
      "A": "arp",
      "B": "ping",
      "C": "bind",
      "D": "tracert"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "ping 用 ICMP 回送请求/回答测连通性；tracert 是跟踪路由。"
  },
  {
    "id": 16,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "一个4000byte的数据报(包含20byte的首部)到达一台路由器,必须转发到一条MTU为1500byte的链路上。分片后第二片的偏移为（ ）。",
    "options": {
      "A": "1500",
      "B": "1480",
      "C": "175",
      "D": "185"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "每片数据最多 1500−20 = 1480 字节；片偏移以 8 字节为单位：1480 ÷ 8 = 185。（已验算）"
  },
  {
    "id": 20,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "某公司申请到一个C类IP地址，但要连接6个的子公司，最大的一个子公司有27台计算机，每个子公司在一个网段中，则子网掩码应设为( )。",
    "options": {
      "A": "255.255.255.224",
      "B": "255.255.255.192",
      "C": "255.255.255.128",
      "D": "255.255.255.0"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "6 个子网需借 3 位（2³=8），主机位剩 5 位可容 30 台 ≥ 27；掩码末段 11100000 = 224。（已验算）"
  },
  {
    "id": 22,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "某路由器建立了如下路由表：目的网络/子网掩码/下一跳——128.96.39.0/255.255.255.128/接口m0；128.96.39.128/255.255.255.128/接口m1；128.96.40.0/255.255.255.128/R2；192.4.153.0/255.255.255.192/R3；*(默认)/-/R4。现收到目的地址为192.4.153.17的分组，其下一跳应该是（ ）",
    "options": {
      "A": "接口m0",
      "B": "R2",
      "C": "R3",
      "D": "R4"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "192.4.153.17 与掩码 255.255.255.192 相与得 192.4.153.0，命中 R3 那行。（已验算）"
  },
  {
    "id": 25,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "当一个IP分组进行直接交付时，要求发送站和目的站具有相同的______。",
    "options": {
      "A": "IP地址",
      "B": "主机号",
      "C": "网络号",
      "D": "子网地址"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "同网络号（同一子网）才能直接交付，否则交给路由器间接交付。"
  },
  {
    "id": 32,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "对于IP地址192.168.168.0、192.168.169.0、192.168.170.0、192.168.171.0，将这四个C类地址合并成一个超网，应使用的子网掩码为_________。",
    "options": {
      "A": "255.255.0.0",
      "B": "255.255.252.0",
      "C": "255.255.248.0",
      "D": "255.255.240.0"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "4 个 /24 合并借回 2 位 → /22，掩码 255.255.252.0；168~171 第三字节前 6 位相同（101010）。（已验算）"
  },
  {
    "id": 36,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "当路由器接收的IP报文中的目标网络不在路由表中时，将采取的策略是（ ）",
    "options": {
      "A": "向某个特定的路由器请求路由",
      "B": "将报文退还给上级设备",
      "C": "将该报文以广播的形式从该路由器的所有端口发出",
      "D": "丢掉该报文"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "无匹配路由又无默认路由时丢弃（并回 ICMP 不可达）；路由器从不广播转发 IP 报文。"
  },
  {
    "id": 37,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "对IP数据报分片的重组通常发生在（ ）上。",
    "options": {
      "A": "源主机",
      "B": "目的主机或路由器",
      "C": "目的主机",
      "D": "IP数据报经过的路由器"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "只在目的主机重组，中间路由器只分片不重组。"
  },
  {
    "id": 73,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "Internet的网络层含有4个重要协议，分别是（ ）。",
    "options": {
      "A": "IP、ICMP、ARP、UDP",
      "B": "TCP、ICMP、ARP、UDP",
      "C": "IP、ICMP、ARP、RARP",
      "D": "UDP、IP、ICMP、RARP"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "IP、ICMP、ARP、RARP；TCP/UDP 是运输层。"
  },
  {
    "id": 80,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "NAT是一种( )的技术。",
    "options": {
      "A": "将IP地址解析为物理地址",
      "B": "将物理地址解析为IP地址",
      "C": "将私有IP地址转换为全球IP共有地址",
      "D": "将全球IP共有地址转换为私有IP地址"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "NAT 把内网私有地址换成公网地址出网。"
  },
  {
    "id": 87,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "下面列出的前缀中，哪一个是匹配136.127.4.1的最长前缀？( )",
    "options": {
      "A": "136.0.0.0/8",
      "B": "136.127.6.128/25",
      "C": "136.127.0.0/16",
      "D": "136.127.4.0/24"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "A、C、D 都匹配（B 的范围是 136.127.6.128 起，不含 4.1），最长是 /24。（已验算）"
  },
  {
    "id": 92,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "下列属于外部网关协议的是( )",
    "options": {
      "A": "RIP",
      "B": "ICMP",
      "C": "BGP",
      "D": "OSPF"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "BGP 是自治系统之间的外部网关协议；RIP/OSPF 是内部的。"
  },
  {
    "id": 93,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "127.0.0.1属于哪一类特殊地址（ ）",
    "options": {
      "A": "广播地址",
      "B": "回环地址",
      "C": "本地链路地址",
      "D": "网络地址"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "127 网段回环，测本机协议栈。"
  },
  {
    "id": 97,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "路由选择是（ ）层的功能。",
    "options": {
      "A": "网络层",
      "B": "传输层",
      "C": "数据链路层",
      "D": "应用层"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "路由选择在网络层。"
  },
  {
    "id": 100,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "个人计算机申请了帐号并采用PPP拨号接入Internet网后，该机（ ）",
    "options": {
      "A": "拥有固定的IP地址",
      "B": "拥用独立的IP地址",
      "C": "没有自己的IP地址",
      "D": "可以有多个IP地址"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "拨号时动态分配一个独立 IP（不固定，但属于该机）。"
  },
  {
    "id": 101,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "下面关于因特网的路由选择协议叙述错误的是（ ）。",
    "options": {
      "A": "因特网采用静态的，分层次的路由选择协议。",
      "B": "RIP是基于距离向量的路由选择协议，RIP选择一个到目的网络具有最少路由器的路由（最短路由）。",
      "C": "OSPF最主要特征是使用分布式链路状态协议，所有的路由器最终都能建立一个链路状态数据库（全网的拓扑结构图）。",
      "D": "BGP-4采用路径向量路由选择协议.BGP所交换的网络可达性信息是要到达某个网络所要经过的自治系统序列。"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "因特网用动态、分层次的路由选择协议，\"静态\"说错。"
  },
  {
    "id": 102,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "路由器结构可以划分为两大部分：路由选择部分和( )。",
    "options": {
      "A": "算法运行部分",
      "B": "分组转发部分",
      "C": "报文替换部分",
      "D": "路由交换部分"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "控制面（路由选择）+ 数据面（分组转发）。"
  },
  {
    "id": 103,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "（ ）是一种域内部路由选择协议。",
    "options": {
      "A": "RIP",
      "B": "ARP",
      "C": "BGP",
      "D": "ICMP"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "RIP 是自治系统内部协议；BGP 是域间。"
  },
  {
    "id": 107,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "在IPv4环境中，路由器根据（ ）在不同的路由器接口之间转发数据包。",
    "options": {
      "A": "源网络地址",
      "B": "目的网络地址",
      "C": "源MAC地址",
      "D": "公认端口目的地址"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "按目的 IP 的网络部分查路由表。"
  },
  {
    "id": 108,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "关于无分类编址CIDR，下列说法错误的是( )。",
    "options": {
      "A": "CIDR使用各种长度的“网络前缀”来代替分类地址中的网络号和子网号。",
      "B": "CIDR将网络前缀都相同的连续的IP地址组成“CIDR”地址块。",
      "C": "网络前缀越短，其地址块所包含的地址数就越少。",
      "D": "使用CIDR，查找路由表时可能会得到多个匹配结果，应当从匹配结果中选择具有最长网络前缀"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "前缀越短，主机位越多，地址块越大，C 说反。（D 项文字截断，缺\"匹配\"）"
  },
  {
    "id": 114,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "RIP允许的最大跳数是________。",
    "options": {
      "A": "16",
      "B": "15",
      "C": "30",
      "D": "25"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "最大有效跳数 15，16 表示不可达。"
  },
  {
    "id": 115,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "以下路由协议中_________不属于自治系统内部的路由选择协议。",
    "options": {
      "A": "RIP",
      "B": "BGP",
      "C": "IGP",
      "D": "OSPF"
    },
    "answer": "B",
    "altAnswer": "C",
    "doubt": true,
    "explanation": "字面口径：BGP 是外部网关协议，不属于内部 → 选 B。题库意图口径：IGP 是\"内部网关协议\"的统称、不是具体协议 → 选 C。两种讲法都有题库采用；考试若原题出现，优先按字面选 B，但要知道老师题库答案可能是 C。"
  },
  {
    "id": 116,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "网络层的主要目的是（ ）。",
    "options": {
      "A": "在邻接结点间进行数据报传输",
      "B": "在邻接结点间进行数据报可靠传输",
      "C": "在任意结点间进行数据报传输",
      "D": "在任意结点间进行数据报可靠传输"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "网络层管主机到主机（任意结点间），且是尽最大努力、不可靠的。"
  },
  {
    "id": 117,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "路由器转发分组的根据是报文的（ ）。",
    "options": {
      "A": "端口号",
      "B": "MAC地址",
      "C": "IP地址",
      "D": "域名"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "看目的 IP 地址查表转发。"
  },
  {
    "id": 119,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "下列地址中，属于本地回路地址的是（ ）。",
    "options": {
      "A": "10.10.10.1",
      "B": "255.255.255.0",
      "C": "192.0.0.1",
      "D": "127.0.0.1"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "与 93 题重复。"
  },
  {
    "id": 120,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "把IP网络划分成子网，这样做的好处是（ ）。",
    "options": {
      "A": "增加冲突域的大小",
      "B": "增加主机的数量",
      "C": "减少广播域的大小",
      "D": "增加网络的数量"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": true,
    "explanation": "划分子网缩小广播域是教材强调的好处；D\"增加网络（子网）数量\"字面也成立，题库意图选 C。"
  },
  {
    "id": 121,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "在TCP/IP体系结构中，直接为ICMP提供服务的协议是（ ）。",
    "options": {
      "A": "PPP",
      "B": "IP",
      "C": "UDP",
      "D": "TCP"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "ICMP 报文封装在 IP 数据报里传送。"
  },
  {
    "id": 122,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "若某主机的IP地址是183.80.72.48，子网掩码是255.255.192.0，则该主机所在网络的网络地址是（ ）。",
    "options": {
      "A": "183.80.0.0",
      "B": "183.80.64.0",
      "C": "183.80.72.0",
      "D": "183.80.192.0"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "72 与 192 相与：01001000 & 11000000 = 01000000 = 64，网络地址 183.80.64.0。（已验算）"
  },
  {
    "id": 123,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "主机168.16.84.24/20所在子网的最小可分配IP地址和最大可分配IP地址分别是（ ）。",
    "options": {
      "A": "168.16.80.1,168.16.84.254",
      "B": "168.16.80.1,168.16.95.254",
      "C": "168.16.84.1,168.16.84.254",
      "D": "168.16.84.1，168.16.95.254"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "/20 子网范围 168.16.80.0 ~ 168.16.95.255，去掉网络地址与广播地址，可分配 80.1 ~ 95.254。（已验算）"
  },
  {
    "id": 124,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "动态路由选择和静态路由选择的主要区别是（ ）。",
    "options": {
      "A": "动态路由选择需要维护整个网络的拓扑结构信息，而静态路由选择只需要维护部分拓扑结构信息",
      "B": "动态路由选择可随网络的通信量或拓扑变化而自适应地调整，而静态路由选择则需要手工去调整先关的路由信息",
      "C": "动态路由选择简单且开销小，静态路由选择复杂且开销大",
      "D": "动态路由选择使用路由表，静态路由选择不适用路由表"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "动态自动适应变化，静态靠人工配置。"
  },
  {
    "id": 125,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "RIP、OSPF、BGP的路由选择过程分别使用（ ）。",
    "options": {
      "A": "距离向量协议、链路状态协议、距离向量协议",
      "B": "距离向量协议、路径向量协议、链路状态协议",
      "C": "路径向量协议、距离向量协议、链路状态协议",
      "D": "距离向量协议、链路状态协议、路径向量协议"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "RIP 距离向量、OSPF 链路状态、BGP 路径向量。"
  },
  {
    "id": 126,
    "chapter": 4,
    "chapterName": "第 4 章 网络层",
    "question": "路由器的路由选择部分包括（ ）。",
    "options": {
      "A": "路由选择处理机",
      "B": "路由选择协议",
      "C": "路由表",
      "D": "以上都是"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "三者都是路由选择部分的组成。"
  },
  {
    "id": 75,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "在OSI参考模型中，（ ）利用通信子网提供的服务实现两个进程之间的端到端通信。",
    "options": {
      "A": "网络层",
      "B": "传输层",
      "C": "会话层",
      "D": "表示层"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "进程到进程 = 端到端 = 运输层；网络层只到主机。"
  },
  {
    "id": 76,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "对UDP数据报描述不正确的是( )。",
    "options": {
      "A": "是无连接的",
      "B": "是不可靠的",
      "C": "提供消息反馈",
      "D": "不提供确认"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "UDP 无连接、不可靠、不确认、不反馈，出错直接丢。"
  },
  {
    "id": 77,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "TCP协议中，连接管理的方法为( )。",
    "options": {
      "A": "重传机制",
      "B": "三次握手机制",
      "C": "慢速启动",
      "D": "Nagle算法"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "连接建立靠三次握手（释放四次挥手）。"
  },
  {
    "id": 82,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "TCP/IP的传输层协议使用哪一种地址形式将数据传送给上层应用程序？( )。",
    "options": {
      "A": "IP地址",
      "B": "MAC地址",
      "C": "端口号",
      "D": "套接字地址"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "端口号标识进程；IP 标识主机，MAC 标识网卡。"
  },
  {
    "id": 83,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "如果用户应用程序使用UDP协议进行数据传输，那么( )层协议必须承担可靠性方面的工作？",
    "options": {
      "A": "数据链层",
      "B": "互连网络层",
      "C": "传输层",
      "D": "应用层"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "UDP 不管可靠，要可靠只能应用层自己做（如自己确认重传）。"
  },
  {
    "id": 84,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "假定使用连续ARQ协议，发送窗口大小是3，而序号范围是[0,15]，而传输媒体保证在接收方能按序收到分组。在某一时刻，在接收方，下一个期望收到的序号是7。则在接收方的发送窗口中，不可能出现的序号组合是",
    "options": {
      "A": "[7,9]",
      "B": "[5,7]",
      "C": "[6,8]",
      "D": "[2,4]"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "接收方期望 7 说明 6 及以前已确认，发送窗口下界只能是 5、6、7（确认可能还在路上），窗口 [2,4] 早已滑过，不可能。（题干\"接收方的发送窗口\"应为\"发送方的发送窗口\"，已验算）"
  },
  {
    "id": 86,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "运输层协议包括( )。",
    "options": {
      "A": "TCP、UDP",
      "B": "ICMP、IGMP",
      "C": "RIP、OSPF",
      "D": "TCP、IP"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "运输层就 TCP、UDP 两个。"
  },
  {
    "id": 88,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "滑动窗口协议主要用于进行( )",
    "options": {
      "A": "差错控制",
      "B": "安全控制",
      "C": "流量控制",
      "D": "拥塞控制"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "窗口大小限制发送速率，防接收方溢出 = 流量控制。"
  },
  {
    "id": 89,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "TCP和UDP协议的相似之处是( )。",
    "options": {
      "A": "面向连接的协议",
      "B": "面向非连接的协议",
      "C": "传输层协议",
      "D": "以上均不对"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "同为运输层协议，其余特性正好相反。"
  },
  {
    "id": 90,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "UDP协议实现分用时所依据的头部字段为（ ）",
    "options": {
      "A": "源端口号",
      "B": "目的端口号",
      "C": "长度",
      "D": "校验和"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "按目的端口号交给对应进程（分用）。"
  },
  {
    "id": 95,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "TCP/IP模型的传输层有两个协议，第一个协议TCP是一种可靠的面向连接的协议，第二个协议UDP是( )",
    "options": {
      "A": "一种可靠的面向连接的协议",
      "B": "一种不可靠的面向连接的协议",
      "C": "一种可靠的无连接协议",
      "D": "一种不可靠的无连接协议"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "UDP 不可靠、无连接。"
  },
  {
    "id": 99,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "为应用程序之间的数据传送提供可靠连接的TCP/IP协议是（ ）",
    "options": {
      "A": "ICMP协议",
      "B": "TCP协议",
      "C": "UDP协议",
      "D": "IP协议"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "可靠连接 = TCP。"
  },
  {
    "id": 109,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "TCP的主要功能是（ ）",
    "options": {
      "A": "进行数据分组",
      "B": "保证可靠传输",
      "C": "确定数据传输路径",
      "D": "提高传输速度"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "TCP 的核心卖点是可靠传输；选路是 IP 的事。"
  },
  {
    "id": 111,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "三次握手方法用于（ ）",
    "options": {
      "A": "传输层连接的建立",
      "B": "数据链路层的流量控制",
      "C": "传输层的重复检测",
      "D": "传输层的流量控制"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "TCP 连接建立。"
  },
  {
    "id": 112,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "若发送方一连收到3个对同一个报文段的重复确认，需要执行（ ）算法",
    "options": {
      "A": "慢开始",
      "B": "拥塞避免",
      "C": "快恢复",
      "D": "加法增大"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "3 个重复确认触发快重传 + 快恢复（选项无快重传，选快恢复）；超时才回慢开始。"
  },
  {
    "id": 113,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "设TCP的ssthresh的初始值为8（单位为报文段）。当拥塞窗口上升到12时网络发生了超时，TCP开始慢开始和拥塞避免。则RTT=13时拥塞窗口的大小为（ ）",
    "options": {
      "A": "4",
      "B": "6",
      "C": "7",
      "D": "8"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "从连接开始数 RTT：cwnd 依次 1、2、4、8（达门限）、9、10、11、12（第 8 个 RTT 超时）→ 新 ssthresh = 12÷2 = 6，cwnd 回 1 慢开始：1、2、4、6（达门限转拥塞避免）、7，即第 13 个 RTT 时 cwnd = 7。（已验算；注意 RTT 从连接开始计）"
  },
  {
    "id": 127,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "可靠传输协议中的“可靠”指的是（ ）。",
    "options": {
      "A": "使用面向连接的会话",
      "B": "使用尽力而为的传输",
      "C": "使用滑动窗口来维持可靠性",
      "D": "使用确认机制来确保传输的数据不丢失"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "可靠 = 确认 + 重传保证不丢、不重、不乱序。"
  },
  {
    "id": 128,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "在TCP/IP参考模型中，若用户程序使用UDP进行数据传输，则（ ）层协议必须承担可靠性方面的全部工作。",
    "options": {
      "A": "数据链路层",
      "B": "网际层",
      "C": "传输层",
      "D": "应用层"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "与 83 题重复。"
  },
  {
    "id": 129,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "UDP数据报比IP数据报多提供了（ ）功能。",
    "options": {
      "A": "流量控制",
      "B": "拥塞控制",
      "C": "端口功能",
      "D": "路由转发"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "UDP 在 IP 之上只多了端口（复用分用）和校验和。"
  },
  {
    "id": 130,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "UDP协议实现分用时所依据的首部字段是（ ）。",
    "options": {
      "A": "源端口号",
      "B": "目的端口号",
      "C": "长度",
      "D": "校验和"
    },
    "answer": "B",
    "altAnswer": null,
    "doubt": false,
    "explanation": "与 90 题重复。"
  },
  {
    "id": 132,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "在TCP协议中，发送方窗口的大小取决于（ ）。",
    "options": {
      "A": "仅接收方允许的窗口",
      "B": "接收方允许的窗口和发送方允许的窗口",
      "C": "接收方允许的窗口和拥塞窗口",
      "D": "发送方允许的窗口和拥塞窗口"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "发送窗口 = min(接收窗口 rwnd, 拥塞窗口 cwnd)。"
  },
  {
    "id": 133,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "TCP协议中滑动窗口的作用是（ ）。",
    "options": {
      "A": "流量控制",
      "B": "拥塞控制",
      "C": "路由控制",
      "D": "差错控制"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "滑动窗口做流量控制；拥塞控制靠 cwnd 增减算法。"
  },
  {
    "id": 134,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "甲发起与乙的TCP连接，甲选择的初始序号为200，若甲和乙建立连接过程中最后一个报文段不携带数据，则TCP连接建立后，甲给乙发送的数据报文段的序号为（ ）。",
    "options": {
      "A": "203",
      "B": "202",
      "C": "201",
      "D": "200"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "SYN 占一个序号（200），第一个数据字节序号 201。（已验算）"
  },
  {
    "id": 135,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "下列关于TCP的拥塞控制机制，描述错误的是（ ）。",
    "options": {
      "A": "TCP刚建立连接进入慢开始阶段",
      "B": "慢开始阶段拥塞窗口指数级增加",
      "C": "超时发生时，新门限值（慢开始和拥塞避免阶段的分界点）等于旧门限值的一半",
      "D": "拥塞避免阶段拥塞窗口线性增加"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "新 ssthresh = 超时时 cwnd 的一半，不是旧门限的一半。"
  },
  {
    "id": 136,
    "chapter": 5,
    "chapterName": "第 5 章 运输层",
    "question": "假设主机甲和主机乙已建立一个TCP连接，最大报文段MSS=1KB，甲一直向乙发送数据，当甲的拥塞窗口为16KB时，计时器发生了超时，则甲的拥塞窗口再次增长到16KB所需要的时间至少是（ ）。",
    "options": {
      "A": "4RTT",
      "B": "5RTT",
      "C": "11RTT",
      "D": "16RTT"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "超时后 ssthresh = 8KB、cwnd = 1KB：慢开始 1→2→4→8（3 RTT），拥塞避免每 RTT +1KB，8→16 需 8 RTT，合计 11 RTT。（已验算）"
  },
  {
    "id": 79,
    "chapter": 6,
    "chapterName": "第 6 章 应用层",
    "question": "POP3协议工作在( )层",
    "options": {
      "A": "应用层",
      "B": "数据链路",
      "C": "网络层",
      "D": "运输层"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "POP3 收邮件，应用层。"
  },
  {
    "id": 81,
    "chapter": 6,
    "chapterName": "第 6 章 应用层",
    "question": "DNS协议主要用于实现下列哪种网络服务功能？( )。",
    "options": {
      "A": "域名到IP地址的映射",
      "B": "物理地址到IP地址的映射",
      "C": "IP地址到域名的映射",
      "D": "IP地址到物理地址的映射"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "DNS：域名 → IP（正向解析）。"
  },
  {
    "id": 85,
    "chapter": 6,
    "chapterName": "第 6 章 应用层",
    "question": "在Internet，中用于文件传送的协议是（ ）",
    "options": {
      "A": "HTTP",
      "B": "HTML",
      "C": "FTP",
      "D": "TELNET"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "FTP 文件传送；HTTP 传网页，TELNET 远程登录。"
  },
  {
    "id": 91,
    "chapter": 6,
    "chapterName": "第 6 章 应用层",
    "question": "某工作站无法访问域名为www.test.com的服务器，此时使用ping命令按照该服务器的IP地址进行测试，发现响应正常。但是按照服务器域名进行测试，发现超时。此时可能出现的问题是( )。",
    "options": {
      "A": "线路故障",
      "B": "路由故障",
      "C": "域名解析故障",
      "D": "服务器网卡故障"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "IP 通、域名不通 = DNS 解析故障。"
  },
  {
    "id": 94,
    "chapter": 6,
    "chapterName": "第 6 章 应用层",
    "question": "Web浏览器向侦听标准端口的Web服务器发出请求之后，在服务器响应的TCP报头中，源端口号是多少（ ）。",
    "options": {
      "A": "21",
      "B": "53",
      "C": "80",
      "D": "1024"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "服务器用熟知端口 80 回应，源端口 = 80。"
  },
  {
    "id": 98,
    "chapter": 6,
    "chapterName": "第 6 章 应用层",
    "question": "关于DNS下列叙述错误的是（ ）",
    "options": {
      "A": "子节点能识别父节点的IP地址",
      "B": "DNS采用客户服务器工作模式",
      "C": "域名的命名原则是采用层次结构的命名树",
      "D": "域名不能反映计算机所在的物理地址"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "DNS 层次树中子节点并不自动知道父节点 IP，解析靠逐级查询/迭代。"
  },
  {
    "id": 104,
    "chapter": 6,
    "chapterName": "第 6 章 应用层",
    "question": "TCP／IP参考模型中，应用层协议常用的有（ ）。",
    "options": {
      "A": "TELNET，FTP，SMTP和HTTP",
      "B": "TELNET，FTP，SMTP和TCP",
      "C": "IP，FTP，SMTP和HTTP",
      "D": "IP，FTP，DNS和HTTP"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "TCP、IP 不是应用层，先排除 B、C、D。"
  },
  {
    "id": 106,
    "chapter": 6,
    "chapterName": "第 6 章 应用层",
    "question": "下列（ ）是合法的E-mail地址。",
    "options": {
      "A": "mnetwoek@ecjtu.jx.cn",
      "B": "online.jx.cn@mnetwork",
      "C": "mnetwork.ecjtu.jx@online",
      "D": "mnetwork.ecjtu.s.cn"
    },
    "answer": "A",
    "altAnswer": null,
    "doubt": false,
    "explanation": "格式须为 用户名@域名，A 唯一符合（拼写怪不影响格式）。"
  },
  {
    "id": 110,
    "chapter": 6,
    "chapterName": "第 6 章 应用层",
    "question": "WWW网页文件的编写语言及相应的支持协议分别为（ ）",
    "options": {
      "A": "HTML，HTPT",
      "B": "HTTL，HTTP",
      "C": "HTML，HTTP",
      "D": "以上均不对"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "HTML 写网页，HTTP 传网页。"
  },
  {
    "id": 131,
    "chapter": 6,
    "chapterName": "第 6 章 应用层",
    "question": "TCP协议规定HTTP（ ）进程的端口号是80.",
    "options": {
      "A": "客户机",
      "B": "解析",
      "C": "服务器",
      "D": "主机"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "HTTP 服务器进程监听 80 端口。"
  },
  {
    "id": 137,
    "chapter": 6,
    "chapterName": "第 6 章 应用层",
    "question": "控制信息是带外传送的协议是（ ）。",
    "options": {
      "A": "HTTP",
      "B": "SMTP",
      "C": "FTP",
      "D": "POP"
    },
    "answer": "C",
    "altAnswer": null,
    "doubt": false,
    "explanation": "FTP 双连接：21 端口控制（带外）、20 端口数据。"
  },
  {
    "id": 138,
    "chapter": 6,
    "chapterName": "第 6 章 应用层",
    "question": "使用浏览器访问某大学的Web网站主页时，不可能使用到的协议是（ ）。",
    "options": {
      "A": "PPP",
      "B": "ARP",
      "C": "UDP",
      "D": "SMTP"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "SMTP 发邮件，与浏览网页无关；DNS 查询用 UDP、解析 MAC 用 ARP、拨号链路用 PPP 都可能用到。"
  },
  {
    "id": 139,
    "chapter": 6,
    "chapterName": "第 6 章 应用层",
    "question": "域名与（ ）具有一一对应的关系。",
    "options": {
      "A": "IP地址",
      "B": "MAC地址",
      "C": "主机",
      "D": "以上都不是"
    },
    "answer": "D",
    "altAnswer": null,
    "doubt": false,
    "explanation": "一个域名可对应多个 IP（负载均衡），一个 IP 也可对应多个域名（虚拟主机），非一一对应。"
  }
];
