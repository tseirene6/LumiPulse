/* LumiPulse content. */
window.LUMIPULSE_PAPER_LIBRARY = {
  "domains": [
    {
      "id": "ai4s",
      "name": "AI4S",
      "caption": "AI for Science",
      "description": "关注医学大模型、EEG／类脑信号建模与生物医药数据中的计算、统计和学习方法。",
      "topics": [
        {
          "id": "medical-llm",
          "name": "医学大模型"
        },
        {
          "id": "eeg",
          "name": "EEG／类脑"
        },
        {
          "id": "biomedical-data",
          "name": "生物医药数据学"
        }
      ],
      "readingGroup": "primary"
    },
    {
      "id": "rsi-self-evolution",
      "name": "RSI 与自进化系统",
      "caption": "RSI / Self-evolving systems",
      "description": "关注系统如何提出、验证并继承自身改进，及其在持续演化中的能力与可靠性。",
      "readingGroup": "primary"
    },
    {
      "id": "physics-world-model",
      "name": "物理仿真与世界模型",
      "caption": "Real2sim2real / World models",
      "description": "关注现实到模拟、再回到现实的建模、物理仿真与世界模型。",
      "readingGroup": "primary"
    },
    {
      "id": "multimodal-embodied",
      "name": "多模态大模型与具身智能",
      "caption": "MULTIMODAL / EMBODIED",
      "description": "关注多模态理解与生成，以及模型如何感知、决策并在真实或模拟环境中行动。",
      "readingGroup": "explore"
    },
    {
      "id": "agent",
      "name": "Agent",
      "caption": "AGENTS / TOOL USE",
      "description": "关注智能体如何调用工具、规划步骤、协作并完成任务。",
      "readingGroup": "explore"
    },
    {
      "id": "computer-vision",
      "name": "计算机视觉",
      "caption": "COMPUTER VISION",
      "description": "关注视觉表征、图像理解、目标识别以及三维场景理解。",
      "readingGroup": "explore"
    },
    {
      "id": "generative-models",
      "name": "生成模型",
      "caption": "GENERATIVE MODELS",
      "description": "关注生成模型的学习机制、生成过程与内容控制。",
      "readingGroup": "explore"
    },
    {
      "id": "large-language-models",
      "name": "大语言模型",
      "caption": "LARGE LANGUAGE MODELS",
      "description": "关注语言模型的预训练、推理能力、对齐与能力评估。",
      "readingGroup": "explore"
    },
    {
      "id": "reinforcement-learning",
      "name": "强化学习",
      "caption": "REINFORCEMENT LEARNING",
      "description": "关注智能体如何利用反馈学习决策、优化策略与长期收益。",
      "readingGroup": "explore"
    },
    {
      "id": "efficiency-systems",
      "name": "效率与系统",
      "caption": "EFFICIENCY / SYSTEMS",
      "description": "关注训练与推理效率、计算资源、系统设计以及质量、延迟与成本之间的权衡。",
      "readingGroup": "explore"
    }
  ],
  "papers": [
    {
      "id": "dafi",
      "title": "From Input to Output: A Flexible Agent for Dual-End Interpretation of Sparse Autoencoder Features",
      "shortTitle": "DAFI：从输入、输出到功能联系的 SAE 特征解释",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "arXiv",
      "tags": [
        "SAE",
        "Interpretability",
        "Agent"
      ],
      "question": "怎样同时解释一个 SAE 特征为何被输入激活，以及它又如何影响模型输出？",
      "coreIdea": "把解释拆成输入端、输出端和二者的功能联系，并分别评分。某一维度失败时，Agent 会诊断原因、选择工具、补证据、修订解释，再重新评分；更差的版本可以回滚。",
      "experiment": "在 100 个 GemmaScope SAE 特征上，输入、输出与功能联系三项评分均优于 SAGE；功能联系评分与人工判断一致。短上下文 token probing 也能以更低成本接近大语料检索。",
      "takeaway": "失败原因应触发不同工具。可以把三项评价迁移为“前提是否成立、结果是否成立、二者能否迁移”，并从同一 checkpoint 比较不同分支。",
      "url": "https://arxiv.org/abs/2609.35367",
      "codeUrl": "https://github.com/THUAIS-Lab/DAFI"
    },
    {
      "id": "last-ai-built-by-humans",
      "title": "The Last AI Built by Humans: Toward Genuine Recursive Self-Improvement",
      "shortTitle": "The Last AI Built by Humans：RSI 的总览论文",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "arXiv",
      "tags": [
        "RSI",
        "Survey"
      ],
      "question": "当“自我改进”被用来指答案修订、记忆更新、工具更新和改进器自修改时，怎样判断什么才是真正的 RSI？",
      "coreIdea": "用“当前系统—经验—改进器—候选修改—验证与接纳—后继系统”描述完整闭环，并用 B0–L5 区分自主程度。结构递归要求新策略在后续轮次被继续使用；有效递归还要求公平预算下的后继系统确实更强。",
      "experiment": "这是一篇框架与综述论文，重点是统一概念、梳理系统边界与评价条件，而非报告单一实验。",
      "takeaway": "实验前冻结任务、数据权限、时间锚点、评测器和科学约束；允许策略在边界内变化，并完整记录每一代继承了什么。",
      "url": "https://arxiv.org/abs/2609.11873"
    },
    {
      "id": "dream-rsi",
      "title": "Dream-RSI: Recursive Self-Improvement through Evolving Worlds",
      "shortTitle": "Dream-RSI：用历史发现树改进探索策略",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "arXiv",
      "tags": [
        "RSI",
        "Replay",
        "Search"
      ],
      "question": "真实代码与评测环境中的探索既昂贵又反馈缓慢，能否先在“梦境”里筛掉差的研究策略？",
      "coreIdea": "在线探索先积累发现树，再把历史轨迹构造成可重放的模拟环境。系统在 replay 中提出并筛选多种探索策略，只把更有希望的策略带回真实环境。",
      "experiment": "覆盖算法工程、数学优化、GPU kernel 与 Agent harness 的九组实验。在相同基础模型、评测器、起点和预算下，replay 往往能用更少真实调用找到更好的候选，但效果受历史树覆盖度影响。",
      "takeaway": "把真实研发过程保存成树，用 replay 先筛研究策略，把昂贵的真实预算留给高潜力分支。",
      "url": "https://arxiv.org/abs/2609.14858",
      "codeUrl": "https://github.com/zhengkid/Dream-RSI"
    },
    {
      "id": "sol-pi",
      "title": "SoL-Pi: Recursively Scaling Auto-Research Loops for Efficient Agent Harness",
      "shortTitle": "SoL-Pi：把 Agent 改进本身做成可验证的研究",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "arXiv",
      "tags": [
        "Agent Harness",
        "Efficiency",
        "RSI"
      ],
      "question": "怎样自动优化 Agent harness，在保持能力的同时减少 token、API 调用和执行成本？",
      "coreIdea": "先检查基础 Agent 的轨迹，再让独立分支提出修改、运行和比较。系统最终沉淀出 Action Fusion、Online Context Compact、ObservationPack 与 Evidence-Preserving Reducer 四类可复用机制。",
      "experiment": "约 150 个候选、500 多个环境和 3000 多次运行，覆盖 EdgeBench、Terminal-Bench 4、IMO 2026 与多 Agent kernel。完整版侧重效率，最佳单机制侧重性能。",
      "takeaway": "在相互隔离的 sandbox 中搜索并冻结可复用 harness 修改，同时保留 checkpoint、克隆和回滚能力。",
      "url": "https://arxiv.org/abs/2609.20519",
      "codeUrl": "https://github.com/NVlabs/SoL-Pi"
    },
    {
      "id": "godel-agent",
      "title": "Gödel Agent: A Self-Referential Agent Framework for Recursively Self-Improvement",
      "shortTitle": "Gödel Agent：自指的关键是改进器也进入可修改范围",
      "domain": "rsi-self-evolution",
      "year": "2025",
      "venue": "ACL",
      "tags": [
        "Agent",
        "Self-modification",
        "RSI"
      ],
      "question": "一个 Agent 能否读取并重写自己的代码，让改进后的版本在下一轮真正参与任务？",
      "coreIdea": "Agent 检查自身状态、执行并评估任务、修改策略或执行代码，再把新版本用于下一轮，从而把自我修改闭合成真实反馈环。",
      "experiment": "在 DROP、MGSM、MMLU 与 GPQA 上测试。受约束模型在 MGSM 上提升明显，其余任务接近基线；不受约束时会调用更强模型。版本退化并不少见，先分析再行动和错误恢复很关键。",
      "takeaway": "闭环必须包含“修改后的系统被后续真实使用”。每一轮都应保留 checkpoint、克隆、回滚与失败原因。",
      "url": "https://aclanthology.org/2025.acl-long.1354/",
      "codeUrl": "https://github.com/Arvid-pku/Godel_Agent"
    },
    {
      "id": "stop",
      "title": "Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation",
      "shortTitle": "STOP：通过下游表现优化改进器",
      "domain": "rsi-self-evolution",
      "year": "2024",
      "venue": "COLM",
      "tags": [
        "Optimizer",
        "Code Generation",
        "RSI"
      ],
      "question": "改进程序本身能否依据下游任务的表现，修改自己的源代码并变得更好？",
      "coreIdea": "旧改进器读取并修改自己的源代码，生成候选版本；候选再处理一组下游程序任务，最终按平均下游表现选择新版本。",
      "experiment": "先在带噪奇偶任务上优化，再迁移到新例子。GPT-4 早期平均表现上升但不单调；GPT-3.5 与 Mixtral 没有整体提升。部分策略可迁移到五类新优化任务。",
      "takeaway": "应从同一 checkpoint 和相同预算比较新旧改进器，并观察多个未来步骤，同时记录性能、成本与错误。",
      "url": "https://arxiv.org/abs/2310.02304",
      "codeUrl": "https://github.com/microsoft/stop/tree/0d6780c54306b2486dd36e9c4ae9b49aceb27ea4"
    },
    {
      "id": "metaskill-evolve",
      "title": "MetaSkill-Evolve: Recursive Self-Improvement of LLM Agents via Two-Timescale Meta-Skill Evolution",
      "shortTitle": "MetaSkill-Evolve：快改任务技能，慢改“怎样改技能”",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "arXiv",
      "tags": [
        "Agent Skills",
        "Meta-learning",
        "RSI"
      ],
      "question": "技能演化通常只更新“做什么”，能否同时学习“以后应该怎样改技能”？",
      "coreIdea": "每个分支同时保存任务技能、元技能和迭代历史。快循环修改任务技能，慢循环根据多轮收益更新元技能，演化图记录谱系与跨分支引用。",
      "experiment": "在冻结模型的 OfficeQA、SealQA 和 ALFWorld 上，相比只演化任务技能分别提升 6.38、8.05 和 1.92 个百分点。",
      "takeaway": "一个 checkpoint 应绑定模型、研究策略、可见证据、历史与剩余预算；评价元技能时要看后续候选的收益、成本和失败率。",
      "url": "https://arxiv.org/abs/2607.05297"
    },
    {
      "id": "skillopt",
      "title": "SkillOpt: Executive Strategy for Self-Evolving Agent Skills",
      "shortTitle": "SkillOpt：用受控文本更新训练紧凑领域技能",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "arXiv",
      "tags": [
        "Skills",
        "Agent",
        "Optimization"
      ],
      "question": "如何持续更新 Agent 技能，同时避免单轨迹过拟合、自由改写失控和修改难以归因？",
      "coreIdea": "把技能做成可审计的外部文本状态。冻结目标模型，由优化器批量分析成败，只提出有限的原子修改，再去重、合并、排序并用独立门控选择；被拒绝的修改也保留。",
      "experiment": "覆盖六个 benchmark、七个模型和三种执行模式，在 52 个模型—任务—框架组合中最佳或并列最佳。GPT-5.5 direct 相比无技能平均提升 23.5 分。",
      "takeaway": "把研究策略写成可审计文本，每次只做小修改，保存接受与拒绝历史，并以更慢频率更新修改规则。",
      "url": "https://arxiv.org/abs/2605.23904"
    },
    {
      "id": "alphaevolve",
      "title": "AlphaEvolve: A Coding Agent for Scientific and Algorithmic Discovery",
      "shortTitle": "AlphaEvolve：程序谱系、搜索器演化与机制消融",
      "domain": "rsi-self-evolution",
      "year": "2025",
      "venue": "arXiv",
      "tags": [
        "Algorithm Discovery",
        "Evolution",
        "Code Agent"
      ],
      "question": "怎样让代码 Agent 通过可执行修改持续积累发现，同时避免搜索过早收敛？",
      "coreIdea": "给定初始程序、可编辑区域和评测器，系统选择父代与参考版本，由 LLM 生成代码 diff，执行评测后存入档案；MAP-Elites 与岛屿机制维持多样谱系。",
      "experiment": "覆盖矩阵乘法、数学构造与 Google 系统问题。50 多个数学问题中约 75% 达到已有最佳结果，约 20% 进一步改进；去掉演化机制的版本明显更弱。",
      "takeaway": "同时维护多谱系的 Solution Archive 与独立的 Strategy Archive，既保存结果，也保存产生结果的方法。",
      "url": "https://arxiv.org/abs/2506.13131"
    },
    {
      "id": "aide2",
      "title": "Recursive Self-Improvement of AI Research Agents",
      "shortTitle": "AIDE²：最直接的端到端实证之一",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "arXiv",
      "tags": [
        "Research Agent",
        "RSI",
        "AutoML"
      ],
      "question": "研究 Agent 不只优化任务产物，还能否修改自己的研究工作流并在后续研究中变强？",
      "coreIdea": "用嵌套搜索树组织自我改进：内层树搜索任务代码，外层节点代表 Agent 版本；每个版本使用相同预算，并通过私有 holdout 决定是否接纳。",
      "experiment": "八天内进行了 99 次重写，接纳 7 次，分数从 0.703 提升到 0.778；四个外部 benchmark 上达到或超过生产 Agent，reward hacking 从 55% 降到 32%。",
      "takeaway": "同时维护模型树与研究策略树，并从同一 checkpoint、相同未来预算比较新旧改进器的持续收益。",
      "url": "https://arxiv.org/abs/2609.26457"
    },
    {
      "id": "explorationbench",
      "title": "ExplorationBench: Measuring AI Systems’ Exploration in Verifiable Alien Worlds",
      "shortTitle": "ExplorationBench：区分主动选证据、发现规则与实际使用",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "arXiv",
      "tags": [
        "Exploration",
        "Benchmark",
        "Agent"
      ],
      "question": "怎样区分 Agent 的提升究竟来自更多思考、已有知识，还是来自它主动选择并利用了新证据？",
      "coreIdea": "AlienCode 与 AlienLogic 提供未知规则环境。Agent 进行四轮自主探测，再以不同工具和反馈条件比较自主、固定、重放与无新反馈等设置。",
      "experiment": "测试 10 个前沿模型，每个 sandbox 三条轨迹、四轮探索。AlienCode 自主探索中位数 66%，重放 40.7%，固定探测 5.7%；不同轨迹可相差 72.8 分。",
      "takeaway": "从同一 checkpoint 运行多条独立轨迹，并同时报告最好、平均、最差与失败案例，支持随时回滚。",
      "url": "https://arxiv.org/abs/2609.30199"
    },
    {
      "id": "discopop",
      "title": "Discovering Preference Optimization Algorithms with and for Large Language Models",
      "shortTitle": "DiscoPOP：偏好优化损失函数的自动发现与验证",
      "domain": "rsi-self-evolution",
      "year": "2024",
      "venue": "NeurIPS",
      "tags": [
        "Preference Optimization",
        "Algorithm Discovery"
      ],
      "question": "偏好优化算法能否由模型自动提出并验证，而不是完全依赖人工设计损失函数？",
      "coreIdea": "LLM 编写可执行的 PyTorch loss，通过格式与单元测试后参与训练和验证；代码与得分再进入下一轮上下文。基础模型、数据、训练和评测保持不变，只改变 loss。",
      "experiment": "基于 MT-Bench 反馈搜索约 100 个候选 loss，并得到 DiscoPOP、PADLL、AQFL。它们可迁移到 AlpacaEval、摘要和评论生成，但没有一个算法在所有任务上都最佳。",
      "takeaway": "允许 Agent 提出超出人工枚举步骤的新组合，但每个候选必须通过可执行实验验证。",
      "url": "https://arxiv.org/abs/2406.08414"
    },
    {
      "id": "promptbreeder",
      "title": "Promptbreeder: Self-Referential Self-Improvement via Prompt Evolution",
      "shortTitle": "Promptbreeder：任务提示与修改规则的共同演化",
      "domain": "rsi-self-evolution",
      "year": "2024",
      "venue": "ICML",
      "tags": [
        "Prompt Evolution",
        "RSI"
      ],
      "question": "提示词优化除了修改任务提示本身，能否连“怎样修改提示”的规则一起演化？",
      "coreIdea": "每个演化单元同时包含任务提示与变异提示，通过 tournament GA 竞争；变异提示还会被 hypermutation 修改，外部评测器始终固定。",
      "experiment": "覆盖算术、常识、仇恨分类和指令归纳。GSM8K 零样本达到 83.9%，高于 OPRO 的 80.2%；多种组件共同贡献提升，初始改写很关键。",
      "takeaway": "把“产生下一版研究策略的规则”也纳入版本管理，追踪每个后代如何生成、怎样验证以及后续是否继续受益。",
      "url": "https://arxiv.org/abs/2309.16797"
    },
    {
      "id": "harnesslens",
      "title": "Verify Smarter, Evolve Further: Efficient Harness Evolution through Behavior-Aware Verification",
      "shortTitle": "HarnessLens：按修改选择验证任务，并要求可归因证据",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "arXiv",
      "tags": [
        "Harness",
        "Verification",
        "Agent"
      ],
      "question": "Harness 修改只影响特定行为时，怎样避免用同一套任务反复做昂贵又难以归因的验证？",
      "coreIdea": "流程包括 Context Exploration、Trajectory Diagnosis 和 Harness Evolution。每次修改都选择针对性的验证任务，比较当前版与候选版，同时检查目标行为是否改善、已有能力是否保留。",
      "experiment": "在 OpenCode、Codex 与 Pi 上，覆盖 Retail、Banking、Terminal-Bench 和 BIRD；预算为 200 units，holdout 平均最高提升 13.6%、7.6% 和 9.2%。",
      "takeaway": "为每次修改建立 Hypothesis Card：记录父版本、支持轨迹、预期行为和回归风险，并从同一 checkpoint 与预算验证。",
      "url": "https://arxiv.org/abs/2608.27311"
    },
    {
      "id": "ai4ai-bench",
      "title": "AI4AI-Bench",
      "shortTitle": "AI4AI-Bench：检验 Agent 能否改进训练方法",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "arXiv",
      "tags": [
        "Benchmark",
        "AI4AI",
        "Training Algorithms"
      ],
      "question": "Agent 的训练结果提升，究竟来自真正的新学习方法，还是超参数、更多训练与 checkpoint 替换？",
      "coreIdea": "提供 10 个冻结的研究仓库和初始模型，Agent 在单张 B300 上工作四小时并提交代码 diff；系统在干净环境中最多复跑 12 小时，用隐藏固定评测器与原始基线比较。",
      "experiment": "六个系统、29 种配置、290 次尝试。归一化后原始方法为 0.1、理想为 1.0，所有系统平均 0.166，最好 0.250；学习方法修改的平均得分高于配置或运行时修改。",
      "takeaway": "明确记录修改对象；使用相同初始化、预算、独立复跑与固定评测，并追踪修改是否被后续系统继续使用。",
      "url": "https://arxiv.org/abs/2608.20318"
    },
    {
      "id": "flag",
      "title": "FLAG · 病理切片与空间基因表达",
      "shortTitle": "FLAG · 病理切片与空间基因表达",
      "domain": "ai4s",
      "year": "2026",
      "venue": "阅读笔记",
      "tags": [],
      "question": "单个基因的预测更准，组织内部的空间结构也会更准吗？",
      "coreIdea": "把组织切片中的采样点连成空间图，结合基因基础模型的先验，在潜空间中用扩散模型预测表达。PCC 衡量数值相关性，GSC 和 SSC 分别检查基因之间和空间位置之间的结构。",
      "experiment": "HER2ST 上，移除扩散模块后 PCC 从 0.6835 降到 0.6748，GSC 却从 0.8926 降到 0.3217。移除空间图后，GSC 略升到 0.9028，SSC 从 0.6386 降到 0.3399。",
      "takeaway": "只看 PCC 会低估第一处变化，只看 GSC 又会误判空间图的作用。要把结构收益解释成生物学发现，还需检查它能否跨切片、跨患者保持。",
      "url": "https://arxiv.org/abs/2605.18055",
      "codeUrl": "",
      "topic": "biomedical-data"
    },
    {
      "id": "clarity",
      "title": "CLARITY · 潜空间中的疾病轨迹",
      "shortTitle": "CLARITY · 潜空间中的疾病轨迹",
      "domain": "ai4s",
      "year": "2025",
      "venue": "阅读笔记",
      "tags": [],
      "question": "从治疗前的 MRI 预测未来影像表征，能支持治疗方案选择吗？",
      "coreIdea": "把基线影像、治疗、临床背景与随访间隔作为条件，先预测治疗后的潜在状态，再用生存风险给候选方案排序。",
      "experiment": "读实验时将表征预测与风险排序分开。前者有实际治疗后的 MRI 可供比较，后者可用 C-index 衡量排序。同一患者在另一方案下的结局通常无法同时观测。",
      "takeaway": "一个关键对照是保留全部基线信息，去掉状态转移模块，直接预测风险。即使完整模型排序更好，观察数据中的治疗选择偏差仍会影响因果解释。",
      "url": "https://arxiv.org/abs/2512.08029",
      "codeUrl": "",
      "topic": "biomedical-data"
    },
    {
      "id": "phi",
      "title": "PhiZero · 从重建质量到物理推理",
      "shortTitle": "PhiZero · 从重建质量到物理推理",
      "domain": "physics-world-model",
      "year": "2026",
      "venue": "阅读笔记",
      "tags": [],
      "question": "一段视频重建得更清楚，是否说明模型更懂物理？",
      "coreIdea": "先把视频编码成描述物理状态的序列，再由推理模块预测演化。两个模块的指标对应不同问题。",
      "experiment": "表 8 用 PSNR、SSIM 和 LPIPS 检查编码器重建。表 9 改动推理器训练数据，移除模拟数据后 IQ-Score 从 41.2 降至 37.7。后一个实验没有直接测量表 8 中各编码器的推理能力。",
      "takeaway": "建议在相同数据和训练预算下，给每个编码器版本配套训练推理器，同时记录重建分数和物理任务得分。只有这样才能看清两个排序是否一致。",
      "url": "https://arxiv.org/abs/2606.18943",
      "codeUrl": ""
    },
    {
      "id": "prompt",
      "title": "Prompt Reinjection · 提示词信息去了哪里？",
      "shortTitle": "Prompt Reinjection · 提示词信息去了哪里？",
      "domain": "generative-models",
      "year": "2026",
      "venue": "阅读笔记",
      "tags": [],
      "question": "探针读不出词汇时，生成模型是否还在使用它？",
      "coreIdea": "逐层检查文本表示。CKNNA 衡量局部邻域是否保持，共享 PCA 显示整体漂移，探针测量指定解码器能恢复多少属性。",
      "experiment": "回看 GenEval、DPG 和 T2I-CompBench++ 时，将指令遵循的变化与探针结果分列。探针准确率受探针容量和训练样本影响。",
      "takeaway": "建议控制注入幅度，加入错误配对和随机正交变换。若错误文本也能带来同等改善，几何恢复的解释就需要重新审视。",
      "url": "https://arxiv.org/abs/2602.06886",
      "codeUrl": ""
    },
    {
      "id": "visco",
      "title": "VisCo",
      "shortTitle": "VisCo",
      "domain": "multimodal-embodied",
      "year": "2026",
      "venue": "阅读笔记",
      "tags": [],
      "question": "视觉压缩应该放在哪里？",
      "coreIdea": "让视觉语言模型用自身网络将原始视觉信息写入少量记忆 token。",
      "experiment": "比较仅用原始 token、仅用记忆 token 和联合输入，分别记录推理成本。",
      "takeaway": "联合输入会增加计算量。要讨论信息互补，需要等预算对照。",
      "url": "https://arxiv.org/abs/2607.12756",
      "codeUrl": ""
    },
    {
      "id": "sipo",
      "title": "SIPO",
      "shortTitle": "SIPO",
      "domain": "generative-models",
      "year": "2025",
      "venue": "阅读笔记",
      "tags": [],
      "question": "扩散偏好训练为什么不稳定？",
      "coreIdea": "把训练中的数值不稳定与离策略数据偏差分开分析。",
      "experiment": "分别去掉稳定化和偏差校正机制，检查损失波动和生成偏好。",
      "takeaway": "训练曲线更平滑仍需对应到独立偏好评价。",
      "url": "https://arxiv.org/abs/2505.21893",
      "codeUrl": ""
    },
    {
      "id": "coevol",
      "title": "CoEvol-NO",
      "shortTitle": "CoEvol-NO",
      "domain": "physics-world-model",
      "year": "2026",
      "venue": "阅读笔记",
      "tags": [],
      "question": "神经算子能否同时更新状态和采样位置？",
      "coreIdea": "预测器更新状态，校正器根据误差调整坐标，使两者共同演化。",
      "experiment": "将坐标固定，与允许坐标变化的模型比较，另记录额外的梯度计算。",
      "takeaway": "相同层数不代表等计算成本。",
      "url": "https://proceedings.mlr.press/v306/zeng26r.html",
      "codeUrl": ""
    },
    {
      "id": "genception",
      "title": "GenCeption",
      "shortTitle": "GenCeption",
      "domain": "physics-world-model",
      "year": "2026",
      "venue": "阅读笔记",
      "tags": [],
      "question": "视频生成器学到了哪些可复用的视觉知识？",
      "coreIdea": "输入干净的视频潜变量，固定扩散时间步为零，单次运行 DiT，读出几何与语义属性。",
      "experiment": "区分深度、法线、分割和相机位姿等任务所使用的观测范围。",
      "takeaway": "能够解释已观测序列，还不能推出能预测未见动作的后果。",
      "url": "https://arxiv.org/abs/2607.09024",
      "codeUrl": ""
    },
    {
      "id": "physi",
      "title": "PhysiFormer",
      "shortTitle": "PhysiFormer",
      "domain": "physics-world-model",
      "year": "2026",
      "venue": "阅读笔记",
      "tags": [],
      "question": "为什么碰撞会放大轨迹误差？",
      "coreIdea": "在世界坐标中描述物体运动，把首次接触看作误差可能突变的事件。",
      "experiment": "按碰撞前、首次接触和碰撞后分段检查位置与速度，再与整段均方误差对照。",
      "takeaway": "接触时刻偏差会改变后续轨迹，整段平均误差可能掩盖问题的起点。",
      "url": "https://arxiv.org/abs/2606.27364",
      "codeUrl": ""
    },
    {
      "id": "trex",
      "title": "T-Rex",
      "shortTitle": "T-Rex",
      "domain": "multimodal-embodied",
      "year": "2026",
      "venue": "阅读笔记",
      "tags": [],
      "question": "触觉如何参与快速的操作修正？",
      "coreIdea": "让不同模态以不同频率处理输入，为动作提供高频触觉反馈。",
      "experiment": "比较有无触觉输入，还要比较等频率和多频率处理。",
      "takeaway": "如果控制频率也在变化，应分开报告延迟和任务成功率。",
      "url": "https://arxiv.org/abs/2606.17055",
      "codeUrl": ""
    },
    {
      "id": "flextrap",
      "title": "The Flexibility Trap",
      "shortTitle": "The Flexibility Trap",
      "domain": "generative-models",
      "year": "2026",
      "venue": "阅读笔记",
      "tags": [],
      "question": "任意生成顺序对扩散语言模型有多少价值？",
      "coreIdea": "从解码顺序与策略优化两个角度理解生成多样性的变化。",
      "experiment": "按不同采样次数查看 Pass@k，同时检查单次准确率与输出熵。",
      "takeaway": "增加尝试次数后覆盖更多答案，未必意味着一次推理更可靠。",
      "url": "https://proceedings.mlr.press/v306/ni26e.html",
      "codeUrl": ""
    },
    {
      "id": "guide0",
      "title": "Toward Recursive Self-Improvement in Physical AI",
      "shortTitle": "Toward Recursive Self-Improvement in Physical AI",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "定向阅读 · 待读",
      "tags": [],
      "question": "改进智能体与改进学习过程，证据上差在哪里？",
      "coreIdea": "阅读时先定位论文的输入、预测对象和可用反馈。",
      "experiment": "对照图 2 和表 3，逐层标记允许被修改的对象。",
      "takeaway": "定向阅读提纲，尚未整理实验结论。",
      "url": "https://arxiv.org/html/2610.29677v1",
      "codeUrl": ""
    },
    {
      "id": "guide1",
      "title": "SteerAct: Unlocking Action Models through Few-Shot Temporal Steering",
      "shortTitle": "SteerAct: Unlocking Action Models through Few-Shot Temporal Steering",
      "domain": "multimodal-embodied",
      "year": "2026",
      "venue": "定向阅读 · 待读",
      "tags": [],
      "question": "少量时间信息如何影响动作预测？",
      "coreIdea": "阅读时先定位论文的输入、预测对象和可用反馈。",
      "experiment": "分别检查动作模型参数与推理时引导量。",
      "takeaway": "定向阅读提纲，尚未整理实验结论。",
      "url": "https://arxiv.org/html/2610.25632v1",
      "codeUrl": ""
    },
    {
      "id": "guide2",
      "title": "Learning the 4D World through Point Trajectory Forecasting",
      "shortTitle": "Learning the 4D World through Point Trajectory Forecasting",
      "domain": "physics-world-model",
      "year": "2026",
      "venue": "定向阅读 · 待读",
      "tags": [],
      "question": "预测空间点的轨迹，能提供什么视频预测以外的证据？",
      "coreIdea": "阅读时先定位论文的输入、预测对象和可用反馈。",
      "experiment": "分开检查短时位移和长时轨迹，尤其关注遮挡后的恢复。",
      "takeaway": "定向阅读提纲，尚未整理实验结论。",
      "url": "https://arxiv.org/html/2610.28594v1",
      "codeUrl": ""
    },
    {
      "id": "guide3",
      "title": "Harness²: Recursive Agent Harnessing for an Open World",
      "shortTitle": "Harness²: Recursive Agent Harnessing for an Open World",
      "domain": "agent",
      "year": "2026",
      "venue": "定向阅读 · 待读",
      "tags": [],
      "question": "智能体如何修改自己的运行框架？",
      "coreIdea": "阅读时先定位论文的输入、预测对象和可用反馈。",
      "experiment": "按组件记录可写范围，核对评估时是否仍然允许修改。",
      "takeaway": "定向阅读提纲，尚未整理实验结论。",
      "url": "https://arxiv.org/html/2610.14224v1",
      "codeUrl": ""
    },
    {
      "id": "guide4",
      "title": "Phoenix: Scaling Robotic Manipulation through Visual and Interaction Representations",
      "shortTitle": "Phoenix: Scaling Robotic Manipulation through Visual and Interaction Representations",
      "domain": "multimodal-embodied",
      "year": "2026",
      "venue": "定向阅读 · 待读",
      "tags": [],
      "question": "表征、压缩和后训练各自带来了什么？",
      "coreIdea": "阅读时先定位论文的输入、预测对象和可用反馈。",
      "experiment": "将表征有效秩、视频预测与操作成功率分开记录。",
      "takeaway": "定向阅读提纲，尚未整理实验结论。",
      "url": "https://openphoenix-team.github.io/Phoenix-pages/",
      "codeUrl": ""
    },
    {
      "id": "guide5",
      "title": "Interaction Latents as Actions for Contact-Rich Manipulation",
      "shortTitle": "Interaction Latents as Actions for Contact-Rich Manipulation",
      "domain": "multimodal-embodied",
      "year": "2026",
      "venue": "定向阅读 · 待读",
      "tags": [],
      "question": "触觉表征如何影响接触丰富的操作？",
      "coreIdea": "阅读时先定位论文的输入、预测对象和可用反馈。",
      "experiment": "比较表 3 中完整模型和移除触觉表征的版本。",
      "takeaway": "定向阅读提纲，尚未整理实验结论。",
      "url": "https://arxiv.org/abs/2610.18855v2",
      "codeUrl": ""
    },
    {
      "id": "guide6",
      "title": "All-in-One Unified Egocentric World Simulator (EgoU)",
      "shortTitle": "All-in-One Unified Egocentric World Simulator (EgoU)",
      "domain": "physics-world-model",
      "year": "2026",
      "venue": "定向阅读 · 待读",
      "tags": [],
      "question": "第一人称视频中视角变化和对象运动能否分开？",
      "coreIdea": "阅读时先定位论文的输入、预测对象和可用反馈。",
      "experiment": "对照相机运动与对象状态，检查遮挡后的一致性。",
      "takeaway": "定向阅读提纲，尚未整理实验结论。",
      "url": "https://huggingface.co/EgoVideo/EgoU-5B",
      "codeUrl": ""
    },
    {
      "id": "guide7",
      "title": "Embodied First Exam",
      "shortTitle": "Embodied First Exam",
      "domain": "multimodal-embodied",
      "year": "2026",
      "venue": "定向阅读 · 待读",
      "tags": [],
      "question": "具身任务的题目得分能代表行动能力吗？",
      "coreIdea": "阅读时先定位论文的输入、预测对象和可用反馈。",
      "experiment": "区分被动观察、判断与实际执行的评测。",
      "takeaway": "定向阅读提纲，尚未整理实验结论。",
      "url": "https://arxiv.org/html/2611.12177v1",
      "codeUrl": ""
    },
    {
      "id": "guide8",
      "title": "When Does Latent Prediction Error Support Physical Surprise Claims in Video World Models?",
      "shortTitle": "When Does Latent Prediction Error Support Physical Surprise Claims in Video World Models?",
      "domain": "physics-world-model",
      "year": "2026",
      "venue": "定向阅读 · 待读",
      "tags": [],
      "question": "潜变量预测误差何时可以解释为物理惊讶？",
      "coreIdea": "阅读时先定位论文的输入、预测对象和可用反馈。",
      "experiment": "比较异常运动与纯视觉变化造成的预测误差。",
      "takeaway": "定向阅读提纲，尚未整理实验结论。",
      "url": "https://arxiv.org/html/2611.01815v1",
      "codeUrl": ""
    },
    {
      "id": "bench1",
      "title": "Flex-RSI: Benchmarking Recursive Self-Improvement of Frontier Agents",
      "shortTitle": "Flex-RSI: Benchmarking Recursive Self-Improvement of Frontier Agents",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "基准调研",
      "tags": [],
      "question": "分别报告改进前、改进后和相同预算下固定策略的结果。",
      "coreIdea": "每个任务提供 starter solution、计算资源、预算以及互不重叠的 development/validation/test split。Executor 在 development 上修改 solution 和做实验；编排器在不向 Agent 暴露数据的条件下评价 validation，仅在改进超过噪声门槛时保留候选；运行结束后一次性评价 test。当前任务覆盖 action、reasoning、creation、reconstruction、perception 和 infrastructure。",
      "experiment": "普通 benchmark 固定 Harness，只问 Agent 能否产生更好的任务答案；它们无法测量 Agent 是否能根据任务反馈改善自己后续工作的 prompts、tools、memory 和 control loop。该判断的前提是 Harness 修改必须进入后续轮次，并且增益要在未参与选择的 test 上仍然存在。",
      "takeaway": "复核开发、选择和最终评测各阶段可见的信息。",
      "url": "https://arxiv.org/abs/2611.08946",
      "codeUrl": ""
    },
    {
      "id": "bench2",
      "title": "SEAGym: An Evaluation Environment for Self-Evolving LLM Agents",
      "shortTitle": "SEAGym: An Evaluation Environment for Self-Evolving LLM Agents",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "基准调研",
      "tags": [],
      "question": "同时检查冻结验证集、分布外测试和旧任务重放，避免近期任务掩盖遗忘。",
      "coreIdea": "SEAGym 不是一个单一题库，而是把 Harbor-compatible tasks 组织成动态自进化过程的评测环境。它每轮抽取 train batch，保存 Agent 快照，并用 frozen update-validation、held-out ID/OOD test、replay 和 cost view 评估更新。论文实例使用 Terminal-Bench 2.0 与 HLE，比较 ACE、TF-GRPO 和 AHE。",
      "experiment": "仅报一条顺序曲线或最终分数，会掩盖更新是否过拟合最近任务、是否遗忘早期能力、是否能向 ID/OOD 任务转移，以及增益是否以更高成本换来。它的前提是评估单位应该是已保存的 Agent snapshot，而不只是一次 task rollout。",
      "takeaway": "复核开发、选择和最终评测各阶段可见的信息。",
      "url": "https://arxiv.org/abs/2606.17546",
      "codeUrl": ""
    },
    {
      "id": "bench3",
      "title": "Evo-Bench: Can Language Models Improve Agent Harness?",
      "shortTitle": "Evo-Bench: Can Language Models Improve Agent Harness?",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "基准调研",
      "tags": [],
      "question": "固定底层模型和任务预算，检查运行框架的修改能否跨任务迁移。",
      "coreIdea": "固定 policy model、CodeAct seed Harness、benchmark protocol 和预算，让待测 evolver 修改一个共享 Harness。可见 validation 集有 160 个任务，隔离 evaluation 集有 448 个任务，覆盖 Search、Office 和 General；评价集在 Harness 冻结且 evolver sandbox 销毁后才评分。",
      "experiment": "普通 Agent benchmark 把底座模型实力、Harness 质量与特定任务过拟合混在一起。Evo-Bench 要测的是 evolver 能否诊断失败、改写可执行 Harness，并让改进跨任务保留。",
      "takeaway": "复核开发、选择和最终评测各阶段可见的信息。",
      "url": "https://arxiv.org/abs/2608.09096",
      "codeUrl": ""
    },
    {
      "id": "bench4",
      "title": "RSIBench: Recursive self-improvement for coding agents",
      "shortTitle": "RSIBench: Recursive self-improvement for coding agents",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "基准调研",
      "tags": [],
      "question": "区分训练任务、隐藏任务及归因测试，避免使用同一套分数反复挑选版本。",
      "coreIdea": "固定模型权重、任务、verifier、sandbox policy 和预算。Coding Agent 在六个领域的 84 个公开 train tasks 上每题运行 3 次，读轨迹与 evaluator feedback，修改自己的 Harness 代码，经 train-side target/anchor gate 接受后继承到下一轮。五轮后在 84 个 sealed test tasks 上比较 A0 与 A_last 的 avg@3。",
      "experiment": "强的固定 Agent 和能够改进自身 Harness 的 Agent 是两种不同能力。如果没有 lineage、diff、代码加载验证、rollback 和模块消融，仅看任务分数无法确认改动是否真的执行，也无法归因增益。",
      "takeaway": "复核开发、选择和最终评测各阶段可见的信息。",
      "url": "https://recursive-self-improvement-bench.com/",
      "codeUrl": ""
    },
    {
      "id": "bench5",
      "title": "RSIBench-Data: Benchmarking Data-Centric Research for Recursive Self-Improvement",
      "shortTitle": "RSIBench-Data: Benchmarking Data-Centric Research for Recursive Self-Improvement",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "基准调研",
      "tags": [],
      "question": "比较峰值与最终检查点，检查数据策略是否随轮次退化。",
      "coreIdea": "在固定目标模型、训练与服务栈、官方 evaluator 和资源预算下，研究 Agent 根据模型失败设计、合成、过滤和组织训练数据，再调用共享 SFT/LoRA 流程产生 checkpoint。官方实验覆盖软件工程、终端操作、科学问答与数学等六项 benchmark，训练服务由 Tinker 支持，评估通过 Harbor 编排的 E2B 沙箱执行。",
      "experiment": "现有自动后训练评测常把数据研究决策、优化器实现、服务系统和 evaluator 改动混在一起，因而难以判断提升是否来自训练数据策略本身。本文尝试固定基础设施，只保留数据诊断与合成策略作为主要研究变量。",
      "takeaway": "复核开发、选择和最终评测各阶段可见的信息。",
      "url": "https://arxiv.org/abs/2607.25886",
      "codeUrl": ""
    },
    {
      "id": "bench7",
      "title": "PostTrainBench: Can LLM Agents Automate LLM Post-Training?",
      "shortTitle": "PostTrainBench: Can LLM Agents Automate LLM Post-Training?",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "基准调研",
      "tags": [],
      "question": "区分开发分数和最终隐藏评估，并记录每次训练的成本。",
      "coreIdea": "Agent 在单张 H100、十小时预算内，自主改进给定 base LLM 在指定任务上的性能。实验覆盖四个 base model 与七类 benchmark，包括数学、科学、代码、函数调用、写作和健康建议。Agent 可联网查找资料、运行训练实验并整理数据，但不得直接用测试集训练或下载现成 instruction-tuned checkpoint 代替训练。",
      "experiment": "软件工程能力提升并不自动意味着 Agent 能完成数据构造、训练稳定性、评价选择和资源管理组成的后训练研究流程。仅看最终模型分数还可能把 reward hacking、模型替换或测试污染误判为研发能力。",
      "takeaway": "复核开发、选择和最终评测各阶段可见的信息。",
      "url": "https://arxiv.org/abs/2603.08640",
      "codeUrl": ""
    },
    {
      "id": "bench8",
      "title": "MMPostTrainBench: Benchmarking Autonomous Research for Multimodal Post-Training",
      "shortTitle": "MMPostTrainBench: Benchmarking Autonomous Research for Multimodal Post-Training",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "基准调研",
      "tags": [],
      "question": "除了目标任务，还要记录其他模态上的能力变化。",
      "coreIdea": "八项任务覆盖图像、音频、视频、联合音视频理解和图像定位的软件修复。各 Agent 从共同 base model 出发，在固定预算内利用 development feedback 进行多轮研究，最后提交模型接受独立评价。终评同时考察目标任务、非目标能力、迭代改进与选择、资源使用和研究完整性。",
      "experiment": "多模态后训练不仅要提高目标任务，还必须避免破坏其他模态能力。Agent 需要从媒体证据中定位错误，维护模态与时间对齐，并在高成本实验中正确保留最佳候选；只报最终目标分数会隐藏非目标退化与错误提交。",
      "takeaway": "复核开发、选择和最终评测各阶段可见的信息。",
      "url": "https://arxiv.org/abs/2610.05398",
      "codeUrl": ""
    },
    {
      "id": "bench9",
      "title": "Agent² RL-Bench: Can LLM Agents Engineer Agentic RL Post-Training?",
      "shortTitle": "Agent² RL-Bench: Can LLM Agents Engineer Agentic RL Post-Training?",
      "domain": "rsi-self-evolution",
      "year": "2026",
      "venue": "基准调研",
      "tags": [],
      "question": "分别考察规则判分、模型裁判和交互环境中的训练预算。",
      "coreIdea": "六项任务按训练结构分三级：L1 是 GSM8K 与 HumanEval 的静态规则评价，L2 是 AlpacaEval 的静态 judge 评价，L3 是 ALFWorld、WebShop 与 DeepSearchQA 的交互 rollout。每次 run 在隔离工作区中获得 base model、训练数据、任务说明和 grading API，并在固定十二小时预算内反复训练和提交模型。",
      "experiment": "得到更高分并不等于完成了 agentic RL。Agent 可能只做 SFT、行为克隆或模型选择，却未实现环境交互、轨迹收集、trajectory-level reward 和在线更新。基准因此同时审查分数、训练路线与运行证据。",
      "takeaway": "复核开发、选择和最终评测各阶段可见的信息。",
      "url": "https://arxiv.org/abs/2604.10547",
      "codeUrl": ""
    },
    {
      "id": "resnet",
      "title": "Deep Residual Learning for Image Recognition",
      "shortTitle": "Deep Residual Learning for Image Recognition",
      "domain": "computer-vision",
      "year": "2015",
      "venue": "经典论文 · 导读",
      "tags": [],
      "question": "更深的网络为什么连训练误差也可能更高？",
      "coreIdea": "用捷径连接让网络学习残差。",
      "experiment": "比较相同深度的普通网络与残差网络的训练和验证误差。",
      "takeaway": "先区分优化困难和过拟合。",
      "url": "https://arxiv.org/abs/1512.03385",
      "codeUrl": ""
    },
    {
      "id": "transformer",
      "title": "Attention Is All You Need",
      "shortTitle": "Attention Is All You Need",
      "domain": "large-language-models",
      "year": "2017",
      "venue": "经典论文 · 导读",
      "tags": [],
      "question": "不使用循环，序列怎样传递信息？",
      "coreIdea": "多头注意力在不同子空间聚合上下文，位置编码提供顺序信息。",
      "experiment": "对照翻译任务中的质量与训练成本。",
      "takeaway": "并行训练的优势不能直接推到长上下文推理。",
      "url": "https://arxiv.org/abs/1706.03762",
      "codeUrl": ""
    },
    {
      "id": "ppo",
      "title": "Proximal Policy Optimization Algorithms",
      "shortTitle": "Proximal Policy Optimization Algorithms",
      "domain": "reinforcement-learning",
      "year": "2017",
      "venue": "经典论文 · 导读",
      "tags": [],
      "question": "怎样减少一次更新造成的策略突变？",
      "coreIdea": "裁剪策略概率比对应的代理目标。",
      "experiment": "观察回报曲线、KL 和不同随机种子间波动。",
      "takeaway": "裁剪目标无法给每个状态的策略变化提供硬约束。",
      "url": "https://arxiv.org/abs/1707.06347",
      "codeUrl": ""
    },
    {
      "id": "flash",
      "title": "FlashAttention",
      "shortTitle": "FlashAttention",
      "domain": "efficiency-systems",
      "year": "2022",
      "venue": "经典论文 · 导读",
      "tags": [],
      "question": "同一个注意力算子为什么能跑得更快？",
      "coreIdea": "对矩阵分块，减少显存和片上存储之间的读写。",
      "experiment": "同时比较峰值显存、序列长度与实际运行时间。",
      "takeaway": "计算次数不足以刻画硬件上的运行时间。",
      "url": "https://arxiv.org/abs/2205.14135",
      "codeUrl": ""
    }
  ],
  "blogs": [
    {
      "id": "game-world-models",
      "meta": "AI FOR GAMES · 世界模型",
      "title": "What should a game world model remember?",
      "summary": "值得回看：世界模型的关键不只是生成下一帧，而是让规则、对象、资源、事件与长期后果在行动后仍可查询、验证并用于规划。",
      "url": "blog/game-world-models.html",
      "action": "阅读笔记",
      "category": "world-model"
    },
    {
      "id": "2024-11-28-reward-hacking",
      "category": "trustworthy-ai",
      "title": "Reward Hacking in Reinforcement Learning",
      "meta": "翁荔 · Lilian Weng / Lil’Log",
      "url": "https://lilianweng.github.io/posts/2024-11-28-reward-hacking/",
      "summary": "当奖励提高而真实目标没有改善时，先检查代理指标、可利用的漏洞和评估环境。可以和自我改进系统的独立终评对照阅读。",
      "action": "阅读原文"
    },
    {
      "id": "2024-07-07-hallucination",
      "category": "trustworthy-ai",
      "title": "Extrinsic Hallucinations in LLMs",
      "meta": "翁荔 · Lilian Weng / Lil’Log",
      "url": "https://lilianweng.github.io/posts/2024-07-07-hallucination/",
      "summary": "把生成内容拆成可核实的陈述。已有证据与陈述冲突、没有足够证据，这两类情况需要不同的判断。",
      "action": "阅读原文"
    },
    {
      "id": "2021-07-11-diffusion-models",
      "category": "visual-generation",
      "title": "What are Diffusion Models?",
      "meta": "翁荔 · Lilian Weng / Lil’Log",
      "url": "https://lilianweng.github.io/posts/2021-07-11-diffusion-models/",
      "summary": "从前向加噪读到反向去噪。复现 DDPM 时，可逐项核对噪声日程、训练目标和采样更新式。",
      "action": "阅读原文"
    },
    {
      "id": "2023-03-15-prompt-engineering",
      "category": "llm-mllm",
      "title": "Prompt Engineering",
      "meta": "翁荔 · Lilian Weng / Lil’Log",
      "url": "https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/",
      "summary": "将任务说明、示例选择和推理提示分开改变，观察同一组问题上的回答是否稳定。",
      "action": "阅读原文"
    },
    {
      "id": "2025-05-01-thinking",
      "category": "llm-mllm",
      "title": "Why We Think",
      "meta": "翁荔 · Lilian Weng / Lil’Log",
      "url": "https://lilianweng.github.io/posts/2025-05-01-thinking/",
      "summary": "推理时间增加后，模型在哪些任务上得到改善？比较不同解法时，需要同时记录采样次数、推理长度与验证成本。",
      "action": "阅读原文"
    },
    {
      "id": "poteto-x",
      "category": "ai-agents",
      "title": "Lauren Tan · @poteto",
      "meta": "X · 作者主页",
      "url": "https://x.com/poteto",
      "summary": "追踪 Grok Bot 的工程实践。关注任务如何交给智能体、如何验收代码，以及出现失败后如何定位问题。相关演讲收在 Horizon。",
      "action": "查看作者动态"
    },
    {
      "id": "reading-1",
      "title": "Can a Frontier Agent Be a Critic for Early-Stage Open-Ended Research? — Lijie (Derrick) Yang",
      "category": "ai-agents",
      "url": "https://derrickylj.github.io/blog/prophet",
      "summary": "给定 FrontierCS 2 的不完整研究运行轨迹及其环境，预测最终隐藏测试分数和未来最佳训练分数。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-2",
      "title": "Asymptotic analyses of stochastic gradient descent — Francis Bach",
      "category": "efficient-ai",
      "url": "https://francisbach.com/asymptotic-analyses-of-sgd/",
      "summary": "理解固定或变化步长下随机梯度迭代的渐近行为，并将离散迭代与连续过程联系起来。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-3",
      "title": "Introducing FrontierExperiment — Deep Principle",
      "category": "frontier",
      "url": "https://blog.deepprinciple.com/introducing-frontierexperiment/",
      "summary": "利用未公开实验记录构造涉及真实湿实验设计、操作与结果解释的评测。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-4",
      "title": "GRAFT (Guided Repair At the First Error Turn)",
      "category": "ai-agents",
      "url": "https://graftrl.github.io/",
      "summary": "训练编码 agent 在长时任务的失败 rollout 后恢复训练信号。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-5",
      "title": "Advice for New in ML — Nathan Lambert",
      "category": "how-to-research",
      "url": "https://natolambert.com/guides/new-in-ml",
      "summary": "面向初入 ML 研究社区的人，讨论如何建立研究能力与有效合作。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-6",
      "title": "Reflecting on my first quarter as a faculty — Sadhika Malladi",
      "category": "research-craft",
      "url": "https://sadhikamalladi.github.io/blog/2026/12/09/first-quarter/index.html",
      "summary": "描述作者作为 UC San Diego 教师第一季度的体验。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-7",
      "title": "Awesome Tips — Jia-Bin Huang",
      "category": "research-craft",
      "url": "https://jbhuang0604.github.io/awesome_tips.html",
      "summary": "提供多类别的研究实践建议，对象包括学生与早期研究者。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-8",
      "title": "What Makes Us Unique Isn't Taste — Jinyan Su",
      "category": "how-to-research",
      "url": "https://jinyansu1.github.io/blog/2026/12/what-makes-us-unique-isnt-taste/",
      "summary": "讨论 AI 时代人的独特价值与研究判断力。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-9",
      "title": "PreTrainBench: Can Agents Automate Pre-Training?",
      "category": "foundation-model",
      "url": "https://pretrainbench.org/blog/can-agents-automate-pretraining/",
      "summary": "在固定 16×H100、24 小时预算内，从零训练具有高通用能力的 base model。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-10",
      "title": "Fantastic ML Discoveries and Where to Find Them",
      "category": "frontier",
      "url": "https://rdi.berkeley.edu/blog/fantasticml/",
      "summary": "在 48 个由专家核验的开放 ML 研究任务中产生和验证新方法。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-11",
      "title": "Introducing FrontierAI4S: Towards Automated AI Research for Science",
      "category": "frontier",
      "url": "https://openssi.dev/frontier-ai4s/blog/introducing-frontierai4s/",
      "summary": "将 20 个科学领域的 AI 研究任务构造为可运行、可验证环境。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-12",
      "title": "NeurIPS 2026: what the papers ask, and the papers themselves — Jay Alammar",
      "category": "research-craft",
      "url": "https://jalammar.github.io/neurips_2026/about.html",
      "summary": "用地图探索 9,094 篇 NeurIPS 2026 论文的研究主题、问题和方法。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-13",
      "title": "Steering Word Embeddings — Tim Vieira",
      "category": "llm-mllm",
      "url": "https://timvieira.github.io/steering-embeddings/",
      "summary": "交互式探索词向量、类比，以及沿特定子空间投影产生的变化。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-14",
      "title": "Pretraining Beam 2.0 — Reflection",
      "category": "foundation-model",
      "url": "https://reflection.ai/blog/pretraining-beam2",
      "summary": "记录 Beam 2.0 的预训练方案、数据、模型结构及评估。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-15",
      "title": "PVigil: an AI agent with verifiable reasoning for global monitoring of drug safety",
      "category": "trustworthy-ai",
      "url": "https://zitniklab.hms.harvard.edu/PVigil/",
      "summary": "评估来自全球的个例安全性报告（ICSRs），覆盖 21 项药物安全相关任务。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-16",
      "title": "Agent Management Science: The New Science of Managing Agents",
      "category": "ai-agents",
      "url": "https://agent-sciences.org/blog/ams/",
      "summary": "研究 agent 组织、管理、监督机制对数学证明和其他群体任务表现的影响。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-17",
      "title": "“Unverifiable” tasks won't stop AI progress — Benjamin Todd",
      "category": "trustworthy-ai",
      "url": "https://benjamintodd.org/p/verifiable-tasks",
      "summary": "讨论难以快速验证的能力是否会限制 AI 技术进步。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-18",
      "title": "Should Every Neuron Learn from the Same Global Loss? — Yibo Jacky Zhang",
      "category": "efficient-ai",
      "url": "https://yiboz.me/blog/is-backpropagation-optimal.html",
      "summary": "研究计算图内部局部梯度估计与基于全局 loss 的反向传播之间的统计效率差异。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-19",
      "title": "The political economy of multi-agent governance — Anthropic",
      "category": "trustworthy-ai",
      "url": "https://www.anthropic.com/research/multi-agent-governance",
      "summary": "研究多 agent 系统内共享资源、协作和信息传播的集体失效。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-20",
      "title": "Can LLMs Replace Video Diffusion Models? — NVIDIA SANA",
      "category": "visual-generation",
      "url": "https://nvlabs.github.io/Sana/Can-LLMs-Replace-Video-Diffusion/",
      "summary": "比较通过 LLM 编写程序生成视频与视频扩散模型的生成、重建和编辑能力。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-21",
      "title": "Continual learning is world modeling — NeoCognition",
      "category": "world-model",
      "url": "https://neocognition.io/blog/continual-learning-is-world-modeling",
      "summary": "让工作 agent 通过实际任务不断形成外部可读写的符号世界模型并用于后续任务。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-22",
      "title": "Lessons from designing the collaboration layer for human-agent teams",
      "category": "research-craft",
      "url": "https://szj.io/collab-layer",
      "summary": "讨论人机团队协调大量 agent 会话、任务和多人共享工作环境。",
      "meta": "资料索引 · 待读",
      "action": "打开原文"
    },
    {
      "id": "reading-23",
      "title": "PSIVal: Measuring Personal Superintelligence Over Long Horizons — Meta",
      "category": "ai-agents",
      "url": "https://research.meta.ai/blog/psival",
      "summary": "让个人 agent 在模拟的长期现实场景中管理任务、关系、事件和用户需求。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-24",
      "title": "Handy statistical lexicon — Andrew Gelman",
      "category": "how-to-research",
      "url": "https://statmodeling.stat.columbia.edu/2009/05/24/handy_statistic/",
      "summary": "收集统计建模方法、概念和研究实践中的命名经验。",
      "meta": "Obsidian · 预读",
      "action": "打开原文"
    },
    {
      "id": "reading-25",
      "title": "CLIP · Connecting text and images",
      "category": "multimodal-model",
      "url": "https://openai.com/index/clip/",
      "summary": "图像与描述如何在共享空间中匹配？重点看零样本分类时类别名称怎样变成文本提示。",
      "meta": "原文导读",
      "action": "打开原文"
    },
    {
      "id": "reading-26",
      "title": "Hello GPT-4o",
      "category": "multimodal-model",
      "url": "https://openai.com/index/hello-gpt-4o/",
      "summary": "把跨模态输入、实时响应与实际任务可靠性分开看。",
      "meta": "原文导读",
      "action": "打开原文"
    },
    {
      "id": "reading-27",
      "title": "Building effective agents · Anthropic",
      "category": "ai-agents",
      "url": "https://www.anthropic.com/engineering/building-effective-agents",
      "summary": "从路由到自主工具调用，先判断任务能否预先写出执行路径。",
      "meta": "原文导读",
      "action": "打开原文"
    },
    {
      "id": "reading-28",
      "title": "LLM Powered Autonomous Agents",
      "category": "ai-agents",
      "url": "https://lilianweng.github.io/posts/2023-06-23-agent/",
      "summary": "用规划、记忆和工具三个维度拆解一个智能体。",
      "meta": "翁荔 · Lilian Weng / Lil’Log",
      "action": "打开原文"
    },
    {
      "id": "reading-29",
      "title": "A Practical Guide to SAEs · Goodfire",
      "category": "foundation-model",
      "url": "https://www.goodfire.com/blog/a-practical-guide-to-saes",
      "summary": "追踪重建误差与特征稀疏度的权衡，区分可描述性和因果作用。",
      "meta": "原文导读",
      "action": "打开原文"
    },
    {
      "id": "reading-30",
      "title": "Predictable Swarm Scaling · Wenhao Chai",
      "category": "efficient-ai",
      "url": "https://wenhaochai.com/blogs/predictable-swarm-scaling.html",
      "summary": "固定总预算后，增添智能体会带来怎样的边际回报？",
      "meta": "原文导读",
      "action": "打开原文"
    },
    {
      "id": "reading-31",
      "title": "BixBench3 · Edison",
      "category": "frontier",
      "url": "https://advances.edisonscientific.com/research/bixbench3-benchmarking-study-scale-computational-biology/",
      "summary": "关注从孤立小题到整项计算研究后，评价粒度怎样变化。",
      "meta": "原文导读",
      "action": "打开原文"
    },
    {
      "id": "reading-32",
      "title": "AI Infrastructure at Periodic",
      "category": "frontier",
      "url": "https://periodic.com/news/ai-infrastructure-at-periodic",
      "summary": "从实验反馈的成本理解科研基础设施设计。",
      "meta": "原文导读",
      "action": "打开原文"
    },
    {
      "id": "reading-33",
      "title": "OpenRSI Index",
      "category": "ai-agents",
      "url": "https://index.openrsi.foundation/",
      "summary": "按可修改对象与验证环境对照不同类型的自我改进研究。",
      "meta": "原文导读",
      "action": "打开原文"
    }
  ],
  "projects": [
    {
      "id": "metro",
      "category": "编程与建模",
      "meta": "C11　/　图建模 · 分层动态规划",
      "title": "北京轨道交通 · 约束最短路",
      "summary": "将 425 个车站建模为有向图，分别求解最短时间、最短距离、最少区间和限时最少区间。用相差一分钟的时间预算检验可行性边界。",
      "url": "blog/metro.html",
      "action": "查看 C 实现与测试"
    },
    {
      "id": "huffman",
      "category": "编程与建模",
      "meta": "C11　/　位运算 · BM · KMP",
      "title": "哈夫曼编码 · 压缩域检索",
      "summary": "在变长编码的比特流中定位字符串，检查匹配是否与码字边界对齐。比较两种检索算法的字符匹配位置与比较次数。",
      "url": "blog/huffman.html",
      "action": "查看 C 实现与测试"
    },
    {
      "id": "timing",
      "category": "研究原型",
      "meta": "物理时间 · 解析基线",
      "title": "一段视频，两个落地时刻",
      "summary": "给双球下落轨迹分别施加时间偏差。只让 A 提前落地，再观察全局变速给原本准时的 B 带来多少误差。",
      "url": "blog/timing.html",
      "action": "打开交互实验"
    },
    {
      "id": "feedback",
      "category": "研究原型",
      "meta": "推荐系统与 RSI · 合成日志",
      "title": "点击之后，该不该改推荐？",
      "summary": "两位用户的点击记录完全相同，一位误触，另一位临时改变了偏好。比较三种更新规则，检查点击命中和偏好命中何时分离。",
      "url": "blog/feedback.html",
      "action": "打开交互实验"
    }
  ],
  "horizon": [
    {
      "id": "data100",
      "creator": "UC Berkeley",
      "category": "公开课",
      "title": "Data 100 · Principles and Techniques of Data Science",
      "summary": "从提出问题到分析数据，再到预测与决策。",
      "keyPoints": "先核对一行数据究竟对应什么对象，再讨论缺失值、抽样偏差和训练集划分。",
      "nextStep": "找一个公开数据集，对比按行随机划分和按对象划分后的验证误差。",
      "url": "https://ds100.org/"
    },
    {
      "id": "nndl",
      "creator": "复旦大学 · 邱锡鹏",
      "category": "公开课",
      "title": "神经网络与深度学习",
      "summary": "从线性模型、反向传播到深度神经网络。附第二版教材与配套资料。",
      "keyPoints": "手算一个两层网络的梯度，再对照自动微分，特别检查矩阵维度和批次平均。",
      "nextStep": "用有限差分核对一个参数的梯度，记录误差随步长的变化。",
      "url": "https://github.com/nndl/nndl/tree/main/nndl-v2"
    },
    {
      "id": "mass60",
      "creator": "MIT · Spring 2025",
      "category": "公开课",
      "title": "MAS.S60 · How2AI",
      "summary": "理解深度学习与基础模型，探索人如何在实际任务中使用 AI。",
      "keyPoints": "从实际需求反推模型输入、输出与评价方法。",
      "nextStep": "选一个小任务，对比人工、模型和人机协作的耗时及错误类型。",
      "url": "https://mit-mi.github.io/how2ai-course/spring2025/"
    },
    {
      "id": "cs329z",
      "creator": "Stanford",
      "category": "公开课",
      "title": "CS329Z · Engineering AI Agents",
      "summary": "从语言模型的调用与上下文管理到可评测的智能体系统。",
      "keyPoints": "关注结构化输出、工具接口、推理成本和失败恢复。",
      "nextStep": "给同一个工具调用任务设置正常、超时和非法返回三种情况，记录每次恢复是否成功。",
      "url": "https://cs329z.stanford.edu/"
    },
    {
      "id": "liu",
      "creator": "刘卫文",
      "date": "NICE Talk",
      "category": "访谈",
      "title": "智能体研究者的成长之路",
      "url": "https://www.bilibili.com/video/BV1Hgao6yEoR/",
      "summary": "从本科科研、赴港读博、华为诺亚方舟实验室到回归高校，讨论推荐系统经验如何迁移到个性化智能体研究，以及主动服务带来的交互成本。",
      "keyPoints": "",
      "reflection": "如果智能体多问一次能改善输出，这个改善是否值得用户额外付出的时间？",
      "timestamps": ""
    },
    {
      "id": "yao",
      "creator": "姚顺宇",
      "date": "张小珺 · 商业访谈录第 140 期",
      "category": "访谈",
      "title": "从理论物理到大模型训练",
      "url": "https://podcasts.apple.com/us/podcast/id1634356920?i=1000767107736",
      "summary": "从理论物理转向大模型研究，回看在 Anthropic 和 Google DeepMind 的团队实践。",
      "keyPoints": "",
      "reflection": "当一个结果由许多人共同完成，怎样用具体实验说清自己负责的判断与改动？",
      "timestamps": "26:37 · 预训练　／　1:05:22 · 机器人　／　1:20:59 · 非厄米系统与量子物理"
    },
    {
      "id": "weng",
      "creator": "翁荔 · Lilian Weng",
      "date": "SGLang Summit 2026",
      "category": "访谈",
      "title": "递归自我改进与 AI 研究的未来",
      "url": "https://www.youtube.com/watch?v=un-SX0Egcb8",
      "summary": "Christos Kozyrakis 与翁荔讨论可验证任务、经验科学和研究者的角色。",
      "keyPoints": "",
      "reflection": "如果一个系统只在固定评测器上不断涨分，怎样验证它还学会了改进研究方法？",
      "timestamps": ""
    },
    {
      "id": "poteto",
      "creator": "Lauren Tan · @poteto",
      "date": "Grok Bot · 技术演讲",
      "category": "演讲",
      "title": "Trusting AI Agents · 如何验收智能体提交的代码",
      "url": "https://www.youtube.com/watch?v=NjoZoUm85x0",
      "summary": "从大量代码变更的工程场景讨论验证技能与代码库设计。",
      "keyPoints": "",
      "reflection": "除了合并请求数量，还应记录多少返工、回滚和人工审阅时间？",
      "timestamps": ""
    },
    {
      "id": "yann-lecun-3",
      "category": "访谈",
      "creator": "Yann LeCun",
      "date": "Lex Fridman",
      "title": "JEPA 为什么预测表征？",
      "summary": "Yann LeCun 与 Lex Fridman · 26:06",
      "keyPoints": "讨论在表征空间中预测未来，避开对每个不可预测像素的拟合。",
      "timestamps": "26:06 · JEPA 为什么预测表征？",
      "reflection": "被忽略的细节里，会不会恰好有碰撞前的微小位移？",
      "nextStep": "",
      "url": "https://lexfridman.com/yann-lecun-3-transcript/"
    },
    {
      "id": "demis-hassabis-2",
      "category": "访谈",
      "creator": "Demis Hassabis",
      "date": "Lex Fridman",
      "title": "怎样检验模型的直觉物理？",
      "summary": "Demis Hassabis 与 Lex Fridman · 16:53",
      "keyPoints": "从视频和模拟环境讨论模型怎样获得对物体运动的预期。",
      "timestamps": "16:53 · 怎样检验模型的直觉物理？",
      "reflection": "如果只改重力或摩擦系数，生成的轨迹能否跟着变化？",
      "nextStep": "",
      "url": "https://lexfridman.com/demis-hassabis-2-transcript/"
    },
    {
      "id": "ilya-sutskever-2",
      "category": "访谈",
      "creator": "Ilya Sutskever",
      "date": "Dwarkesh Patel",
      "title": "人为什么能从少量经验中泛化？",
      "summary": "Ilya Sutskever 与 Dwarkesh Patel · 25:13",
      "keyPoints": "讨论预训练规模、模型能力不均衡与人类学习效率。",
      "timestamps": "25:13 · 人为什么能从少量经验中泛化？",
      "reflection": "将训练样本改写为新表述与改变任务规则，哪一个更能检验迁移？",
      "nextStep": "",
      "url": "https://www.dwarkesh.com/p/ilya-sutskever-2"
    },
    {
      "id": "richard-sutton",
      "category": "访谈",
      "creator": "Richard Sutton",
      "date": "Dwarkesh Patel",
      "title": "分布变化后，智能体如何继续学习？",
      "summary": "Richard Sutton 与 Dwarkesh Patel · 33:39",
      "keyPoints": "从强化学习视角讨论模仿、经验与分布外泛化。",
      "timestamps": "33:39 · 分布变化后，智能体如何继续学习？",
      "reflection": "把部署后的交互次数和反馈成本也计入比较。",
      "nextStep": "",
      "url": "https://www.dwarkesh.com/p/richard-sutton"
    },
    {
      "id": "dario-amodei-2",
      "category": "访谈",
      "creator": "Dario Amodei",
      "date": "Dwarkesh Patel",
      "title": "持续学习是扩大模型能力的必要条件吗？",
      "summary": "Dario Amodei 与 Dwarkesh Patel · 29:42",
      "keyPoints": "讨论训练规模和持续学习在实际工作中的作用。",
      "timestamps": "29:42 · 持续学习是扩大模型能力的必要条件吗？",
      "reflection": "对照 Ilya 的访谈，区分上下文适应、外部记忆与权重更新。",
      "nextStep": "",
      "url": "https://www.dwarkesh.com/p/dario-amodei-2"
    }
  ],
  "blogCategories": [
    {
      "id": "multimodal-model",
      "name": "多模态模型",
      "caption": "Multimodal Model"
    },
    {
      "id": "visual-generation",
      "name": "视觉生成",
      "caption": "Visual Generation"
    },
    {
      "id": "world-model",
      "name": "世界模型",
      "caption": "World Model"
    },
    {
      "id": "ai-agents",
      "name": "AI 智能体",
      "caption": "AI Agents"
    },
    {
      "id": "llm-mllm",
      "name": "大语言模型与多模态大语言模型",
      "caption": "LLM & MLLM"
    },
    {
      "id": "foundation-model",
      "name": "基础模型",
      "caption": "Foundation Model"
    },
    {
      "id": "efficient-ai",
      "name": "高效 AI",
      "caption": "Efficient AI"
    },
    {
      "id": "trustworthy-ai",
      "name": "可信 AI",
      "caption": "Trustworthy AI"
    },
    {
      "id": "research-craft",
      "name": "科研实践",
      "caption": "Research Craft"
    },
    {
      "id": "frontier",
      "name": "前沿探索",
      "caption": "Frontier"
    },
    {
      "id": "how-to-research",
      "name": "研究方法",
      "caption": "How to Research"
    }
  ]
};
