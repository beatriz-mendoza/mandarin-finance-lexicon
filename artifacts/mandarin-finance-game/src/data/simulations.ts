export type SimDifficulty = "Recruit" | "Analyst" | "Wolf";

export interface KeyPhrase {
  chinese: string;
  pinyin: string;
  english: string;
}

export interface SimTurn {
  speaker: "client" | "user";
  english: string;
  chinese: string;
  pinyin: string;
  keyPhrases?: KeyPhrase[];
}

export interface Simulation {
  id: number;
  title: string;
  subtitle: string;
  scenario: string;
  userRole: string;
  clientRole: string;
  difficulty: SimDifficulty;
  tags: string[];
  turns: SimTurn[];
}

export const simulationsData: Simulation[] = [
  {
    id: 1,
    title: "Q3 Revenue Review",
    subtitle: "Walk an investor through a revenue miss and recovery path",
    scenario: "You are a junior analyst presenting Q3 results to a senior investor partner. Revenue came in below consensus. You need to explain the drivers and your Q4 outlook.",
    userRole: "Junior Analyst",
    clientRole: "Senior Investor",
    difficulty: "Recruit",
    tags: ["Income Statement", "Revenue", "Forecasting"],
    turns: [
      {
        speaker: "client",
        english: "Can you walk me through what happened with Q3 revenue? It came in below our expectations.",
        chinese: "能给我讲讲第三季度收入的情况吗？结果低于我们的预期。",
        pinyin: "Néng gěi wǒ jiǎng jiǎng dì sān jìdù shōurù de qíngkuàng ma? Jiéguǒ dīyú wǒmen de yùqī.",
      },
      {
        speaker: "user",
        english: "Q3 revenue declined 12% year-over-year to ¥850 million. The main driver was weakness in our consumer segment due to macroeconomic headwinds and softer-than-expected consumer spending.",
        chinese: "第三季度收入同比下降了百分之十二，降至八亿五千万元。主要原因是宏观经济压力和消费支出疲软，导致消费者业务表现不佳。",
        pinyin: "Dì sān jìdù shōurù tóngbǐ xiàjiàng le bǎifēnzhī shíèr, jiàng zhì bā yì wǔqiān wàn yuán. Zhǔyào yuányīn shì hóngguān jīngjì yālì hé xiāofèi zhīchū pí ruǎn, dǎozhì xiāofèizhě yèwù biǎoxiàn bùjiā.",
        keyPhrases: [
          { chinese: "同比下降", pinyin: "tóngbǐ xiàjiàng", english: "year-over-year decline" },
          { chinese: "宏观经济压力", pinyin: "hóngguān jīngjì yālì", english: "macroeconomic headwinds" },
          { chinese: "消费者业务", pinyin: "xiāofèizhě yèwù", english: "consumer segment" },
        ],
      },
      {
        speaker: "client",
        english: "Understood. What's your outlook for Q4? Do you expect a recovery?",
        chinese: "明白了。您对第四季度有什么展望？您预计会有所回升吗？",
        pinyin: "Míngbai le. Nín duì dì sì jìdù yǒu shénme zhǎnwàng? Nín yùjì huì yǒusuǒ huíshēng ma?",
      },
      {
        speaker: "user",
        english: "We project a 5 to 8 percent sequential recovery in Q4, supported by three new product launches in November and improved supply chain efficiency. We are also targeting a 200 basis point margin improvement through cost controls.",
        chinese: "我们预计第四季度将实现百分之五到八的环比增长，主要得益于十一月的三款新品发布和供应链效率提升。同时，我们正在通过成本管控，力争将利润率提升两百个基点。",
        pinyin: "Wǒmen yùjì dì sì jìdù jiāng shíxiàn bǎifēnzhī wǔ dào bā de huánbǐ zēngzhǎng, zhǔyào déyì yú shíyī yuè de sān kuǎn xīnpǐn fābù hé gōngyìng liàn xiàolǜ tíshēng. Tóngshí, wǒmen zhèngzài tōngguò chéngběn guǎnkòng, lìzhēng jiāng lìrùnlǜ tíshēng liǎng bǎi gè jī diǎn.",
        keyPhrases: [
          { chinese: "环比增长", pinyin: "huánbǐ zēngzhǎng", english: "sequential growth (QoQ)" },
          { chinese: "新品发布", pinyin: "xīnpǐn fābù", english: "new product launch" },
          { chinese: "成本管控", pinyin: "chéngběn guǎnkòng", english: "cost controls" },
          { chinese: "基点", pinyin: "jī diǎn", english: "basis points" },
        ],
      },
      {
        speaker: "client",
        english: "What about EBITDA margins? Were they also under pressure this quarter?",
        chinese: "息税折旧摊销前利润率呢？这个季度也承压了吗？",
        pinyin: "Xī shuì zhéjiù tānxiāo qián lìrùnlǜ ne? Zhège jìdù yě chéngyā le ma?",
      },
      {
        speaker: "user",
        english: "Yes, EBITDA margins compressed approximately 150 basis points to 28.5%. This was driven by higher raw material costs and increased SG&A from our sales expansion. We believe this is temporary, and expect margins to recover to 30% by year-end.",
        chinese: "是的，息税折旧摊销前利润率收窄了约一百五十个基点，降至百分之二十八点五。主要受原材料成本上升和销售扩张带动的销售及管理费用增加影响。我们认为这是暂时性的，预计年底前利润率将回升至百分之三十。",
        pinyin: "Shì de, xī shuì zhéjiù tānxiāo qián lìrùnlǜ shōuzhǎi le yuē yī bǎi wǔshí gè jī diǎn, jiàng zhì bǎifēnzhī èrshíbā diǎn wǔ. Zhǔyào shòu yuáncáiliào chéngběn shàngshēng hé xiāoshòu kuòzhāng dài dòng de xiāoshòu jí guǎnlǐ fèiyòng zēngjiā yǐngxiǎng. Wǒmen rènwéi zhè shì zànshíxìng de, yùjì niándǐ qián lìrùnlǜ jiāng huíshēng zhì bǎifēnzhī sānshí.",
        keyPhrases: [
          { chinese: "收窄", pinyin: "shōuzhǎi", english: "compressed / narrowed" },
          { chinese: "原材料成本", pinyin: "yuáncáiliào chéngběn", english: "raw material costs" },
          { chinese: "销售及管理费用", pinyin: "xiāoshòu jí guǎnlǐ fèiyòng", english: "SG&A expenses" },
          { chinese: "暂时性", pinyin: "zànshíxìng", english: "temporary / transitory" },
        ],
      },
    ],
  },

  {
    id: 2,
    title: "M&A Pitch to the Board",
    subtitle: "Present an acquisition rationale to a skeptical board member",
    scenario: "You are an M&A analyst presenting a proposed acquisition of a mid-sized competitor to a board member. The deal is strategic but expensive. You need to justify the premium and synergy assumptions.",
    userRole: "M&A Analyst",
    clientRole: "Board Member",
    difficulty: "Analyst",
    tags: ["Strategy", "Corporate Actions", "Valuation"],
    turns: [
      {
        speaker: "client",
        english: "Why are we paying a 35% premium for this acquisition? That seems very expensive.",
        chinese: "为什么我们要为这笔收购支付百分之三十五的溢价？这看起来非常昂贵。",
        pinyin: "Wèishéme wǒmen yào wèi zhè bǐ shōugòu zhīfù bǎifēnzhī sānshíwǔ de yìjià? Zhè kàn qǐlái fēicháng ángguì.",
      },
      {
        speaker: "user",
        english: "The 35% acquisition premium is justified by three factors: first, the target's unique technology assets, which would take us four years to build internally; second, projected cost synergies of ¥200 million annually; and third, the immediate access to their 3 million customer base in the northern market.",
        chinese: "百分之三十五的收购溢价由三个因素支撑：第一，目标公司拥有独特的技术资产，若自行研发需要四年时间；第二，预计每年可实现两亿元的成本协同效应；第三，可立即获得其在北方市场的三百万客户群。",
        pinyin: "Bǎifēnzhī sānshíwǔ de shōugòu yìjià yóu sān gè yīnsù zhīchēng: Dì yī, mùbiāo gōngsī yōngyǒu dútè de jìshù zīchǎn, ruò zìxíng yánfā xūyào sì nián shíjiān; dì èr, yùjì měi nián kě shíxiàn liǎng yì yuán de chéngběn xiétóng xiàoyìng; dì sān, kě lìjí huòdé qí zài běifāng shìchǎng de sān bǎi wàn kèhù qún.",
        keyPhrases: [
          { chinese: "收购溢价", pinyin: "shōugòu yìjià", english: "acquisition premium" },
          { chinese: "协同效应", pinyin: "xiétóng xiàoyìng", english: "synergies" },
          { chinese: "目标公司", pinyin: "mùbiāo gōngsī", english: "target company" },
          { chinese: "客户群", pinyin: "kèhù qún", english: "customer base" },
        ],
      },
      {
        speaker: "client",
        english: "How did you arrive at the synergy estimates? Are they reliable?",
        chinese: "您是如何得出协同效应的估算的？这些数据可靠吗？",
        pinyin: "Nín shì rúhé dé chū xiétóng xiàoyìng de gūsuàn de? Zhèxiē shùjù kěkào ma?",
      },
      {
        speaker: "user",
        english: "The synergy estimates are based on a bottom-up analysis covering three areas: procurement savings from combined purchasing power, headcount reduction in overlapping back-office functions, and technology infrastructure consolidation. We have applied a 30% discount to account for execution risk, so the net present value of synergies still comfortably supports the deal.",
        chinese: "协同效应估算基于三个方面的自下而上分析：合并采购规模带来的采购节省、重叠后台职能的人员精简，以及技术基础设施的整合。我们已经对执行风险打了七折，即便如此，协同效应的净现值仍然能够充分支撑本次交易。",
        pinyin: "Xiétóng xiàoyìng gūsuàn jīyú sān gè fāngmiàn de zì xià ér shàng fēnxī: Hébìng cǎigòu guīmó dài lái de cǎigòu jiéshěng, chóngdié hòutái zhínéng de rényuán jīngjiǎn, yǐjí jìshù jīchǔ shèshī de zhěnghé. Wǒmen yǐjīng duì zhíxíng fēngxiǎn dǎ le qī zhé, jíbiàn rúcǐ, xiétóng xiàoyìng de jìng xiànzhí réngrán nénggòu chōngfèn zhīchēng běn cì jiāoyì.",
        keyPhrases: [
          { chinese: "自下而上", pinyin: "zì xià ér shàng", english: "bottom-up" },
          { chinese: "采购节省", pinyin: "cǎigòu jiéshěng", english: "procurement savings" },
          { chinese: "净现值", pinyin: "jìng xiànzhí", english: "net present value (NPV)" },
          { chinese: "执行风险", pinyin: "zhíxíng fēngxiǎn", english: "execution risk" },
        ],
      },
      {
        speaker: "client",
        english: "What is our plan if the synergies do not materialize as expected?",
        chinese: "如果协同效应未能如预期实现，我们的应对方案是什么？",
        pinyin: "Rúguǒ xiétóng xiàoyìng wèi néng rú yùqī shíxiàn, wǒmen de yìngduì fāng'àn shì shénme?",
      },
      {
        speaker: "user",
        english: "We have built a downside scenario where synergies are 50% below plan. Even in that case, the deal is accretive to earnings per share by year three. Our exit strategy, if necessary, includes divesting the non-core assets of the target company to recover part of the investment.",
        chinese: "我们已经建立了协同效应低于计划百分之五十的下行情景。即便如此，到第三年该交易仍将对每股收益具有增厚效果。必要时，我们的退出策略包括剥离目标公司的非核心资产，以收回部分投资。",
        pinyin: "Wǒmen yǐjīng jiànlì le xiétóng xiàoyìng dīyú jìhuà bǎifēnzhī wǔshí de xiàxíng qíngjǐng. Jíbiàn rúcǐ, dào dì sān nián gāi jiāoyì réng jiāng duì měi gǔ shōuyì jùyǒu zēnghòu xiàoguǒ. Bìyào shí, wǒmen de tuìchū cèlüè bāokuò bōlí mùbiāo gōngsī de fēi héxīn zīchǎn, yǐ shōuhuí bùfen tóuzī.",
        keyPhrases: [
          { chinese: "下行情景", pinyin: "xiàxíng qíngjǐng", english: "downside scenario" },
          { chinese: "每股收益增厚", pinyin: "měi gǔ shōuyì zēnghòu", english: "earnings per share accretion" },
          { chinese: "剥离", pinyin: "bōlí", english: "divestiture" },
          { chinese: "非核心资产", pinyin: "fēi héxīn zīchǎn", english: "non-core assets" },
        ],
      },
    ],
  },

  {
    id: 3,
    title: "Balance Sheet Walkthrough",
    subtitle: "Guide a new client through the company's balance sheet",
    scenario: "You are presenting your company's balance sheet to a potential new institutional client. They want to understand the asset quality, debt position, and overall financial health before making an investment decision.",
    userRole: "Investor Relations Manager",
    clientRole: "Institutional Client",
    difficulty: "Recruit",
    tags: ["Balance Sheet", "Assets", "Debt"],
    turns: [
      {
        speaker: "client",
        english: "I would like to start with the asset side. Can you give me an overview of your key assets?",
        chinese: "我想从资产端开始了解。您能给我概述一下贵公司的主要资产吗？",
        pinyin: "Wǒ xiǎng cóng zīchǎn duān kāishǐ liǎojiě. Nín néng gěi wǒ gàishù yīxià guì gōngsī de zhǔyào zīchǎn ma?",
      },
      {
        speaker: "user",
        english: "Our total assets stand at ¥12 billion. The largest component is net property, plant and equipment at ¥5.2 billion, reflecting our manufacturing base. We also hold ¥2.1 billion in accounts receivable, which represents about 45 days of outstanding sales. Cash and cash equivalents are ¥1.8 billion, providing a comfortable liquidity buffer.",
        chinese: "我们的总资产为一百二十亿元。最大的组成部分是净固定资产，为五十二亿元，反映了我们的生产基地规模。此外，我们的应收账款为二十一亿元，相当于约四十五天的未结销售额。现金及现金等价物为十八亿元，提供了充足的流动性缓冲。",
        pinyin: "Wǒmen de zǒng zīchǎn wéi yī bǎi èrshí yì yuán. Zuìdà de zǔchéng bùfen shì jìng gùdìng zīchǎn, wéi wǔshí èr yì yuán, fǎnyìng le wǒmen de shēngchǎn jīdì guīmó. Cǐwài, wǒmen de yìngshōu zhàngkuǎn wéi èrshíyī yì yuán, xiāngdāng yú yuē sìshíwǔ tiān de wèijié xiāoshòu é. Xiànjīn jí xiànjīn děngjiàwù wéi shíbā yì yuán, tígōng le chōngzú de liúdòngxìng huǎnchōng.",
        keyPhrases: [
          { chinese: "固定资产", pinyin: "gùdìng zīchǎn", english: "property, plant & equipment" },
          { chinese: "应收账款", pinyin: "yīngshōu zhàngkuǎn", english: "accounts receivable" },
          { chinese: "现金及现金等价物", pinyin: "xiànjīn jí xiànjīn děngjiàwù", english: "cash and cash equivalents" },
          { chinese: "流动性", pinyin: "liúdòngxìng", english: "liquidity" },
        ],
      },
      {
        speaker: "client",
        english: "What does your debt structure look like? I am particularly concerned about near-term maturities.",
        chinese: "贵公司的债务结构如何？我特别关注近期的债务到期情况。",
        pinyin: "Guì gōngsī de zhàiwù jiégòu rúhé? Wǒ tèbié guānzhù jìn qī de zhàiwù dàoqī qíngkuàng.",
      },
      {
        speaker: "user",
        english: "Our total debt is ¥4.5 billion, giving us a net debt to EBITDA ratio of 1.8 times, which is well within our target range of below 2.5 times. Of this, only ¥600 million matures within the next 12 months, and we have a fully committed revolving credit facility of ¥1.5 billion to manage any near-term needs.",
        chinese: "我们的总债务为四十五亿元，净债务与息税折旧摊销前利润之比为一点八倍，远低于我们设定的二点五倍上限目标。其中，未来十二个月内到期的债务仅为六亿元，我们拥有十五亿元的已承诺循环信贷额度，可满足任何近期资金需求。",
        pinyin: "Wǒmen de zǒng zhàiwù wéi sìshíwǔ yì yuán, jìng zhàiwù yǔ xī shuì zhéjiù tānxiāo qián lìrùn zhī bǐ wéi yī diǎn bā bèi, yuǎn dī yú wǒmen shèdìng de èr diǎn wǔ bèi shàngxiàn mùbiāo. Qízhōng, wèilái shíèr gè yuè nèi dàoqī de zhàiwù jǐn wéi liù yì yuán, wǒmen yōngyǒu shíwǔ yì yuán de yǐ chéngnuò xúnhuán xìndài é dù, kě mǎnzú rènhé jìn qī zījīn xūqiú.",
        keyPhrases: [
          { chinese: "净债务", pinyin: "jìng zhàiwù", english: "net debt" },
          { chinese: "债务到期", pinyin: "zhàiwù dàoqī", english: "debt maturity" },
          { chinese: "循环信贷额度", pinyin: "xúnhuán xìndài édù", english: "revolving credit facility" },
          { chinese: "杠杆率", pinyin: "gànggǎn lǜ", english: "leverage ratio" },
        ],
      },
      {
        speaker: "client",
        english: "How would you characterize the overall financial health of the business?",
        chinese: "您如何评价贵公司整体的财务健康状况？",
        pinyin: "Nín rúhé píngjià guì gōngsī zhěngtǐ de cáiwù jiànkāng zhuàngkuàng?",
      },
      {
        speaker: "user",
        english: "Overall, we believe the balance sheet is in a strong and conservative position. We have maintained an investment-grade credit rating for six consecutive years, our current ratio stands at 2.1 times indicating solid short-term solvency, and our return on equity has consistently exceeded 15 percent. We are well-positioned to fund both organic growth and selective acquisitions.",
        chinese: "总体而言，我们认为资产负债表处于稳健保守的状态。我们已连续六年维持投资级信用评级，流动比率为二点一倍，表明短期偿债能力良好，净资产收益率也持续超过百分之十五。我们具备充分的实力，可以为有机增长和选择性收购提供资金支持。",
        pinyin: "Zǒngtǐ ér yán, wǒmen rènwéi zīchǎn fùzhài biǎo chǔyú wěnjiàn bǎoshǒu de zhuàngtài. Wǒmen yǐ liánxù liù nián wéichí tóuzī jí xìnyòng píngjí, liúdòng bǐlǜ wéi èr diǎn yī bèi, biǎomíng duǎnqī chángzhài nénglì liánghǎo, jìng zīchǎn shōuyì lǜ yě chíxù chāoguò bǎifēnzhī shíwǔ. Wǒmen jùbèi chōngfèn de shílì, kěyǐ wèi yǒujī zēngzhǎng hé xuǎnzéxìng shōugòu tígōng zījīn zhīchí.",
        keyPhrases: [
          { chinese: "资产负债表", pinyin: "zīchǎn fùzhài biǎo", english: "balance sheet" },
          { chinese: "投资级", pinyin: "tóuzī jí", english: "investment grade" },
          { chinese: "流动比率", pinyin: "liúdòng bǐlǜ", english: "current ratio" },
          { chinese: "净资产收益率", pinyin: "jìng zīchǎn shōuyì lǜ", english: "return on equity (ROE)" },
        ],
      },
    ],
  },

  {
    id: 4,
    title: "Cash Flow Memo Defense",
    subtitle: "Defend your free cash flow projections to the CFO",
    scenario: "You are an analyst who wrote a cash flow memo projecting a significant improvement in free cash flow over the next two years. The CFO is reviewing your work and challenging your key assumptions.",
    userRole: "Financial Analyst",
    clientRole: "CFO",
    difficulty: "Analyst",
    tags: ["Cash Flow", "Forecasting", "Capital Expenditure"],
    turns: [
      {
        speaker: "client",
        english: "I reviewed your memo. Your free cash flow projection seems very optimistic. What are your key assumptions?",
        chinese: "我看了您的备忘录。您对自由现金流的预测似乎过于乐观。您的核心假设是什么？",
        pinyin: "Wǒ kàn le nín de bèiwàng lù. Nín duì zìyóu xiànjīnliú de yùcè sìhū guòyú lèguān. Nín de héxīn jiǎshè shì shénme?",
      },
      {
        speaker: "user",
        english: "My free cash flow projection of ¥1.2 billion by year two rests on three main assumptions. First, operating cash flow grows in line with EBITDA at roughly 15 percent annually. Second, capital expenditure normalizes to 6 percent of revenue, down from the current elevated level of 9 percent as our factory expansion completes. Third, working capital efficiency improves as we reduce inventory days from 75 to 60.",
        chinese: "我预测第二年自由现金流达到十二亿元，主要基于三个假设。第一，经营现金流与息税折旧摊销前利润同步增长，年增幅约为百分之十五；第二，随着工厂扩建完成，资本支出将从目前较高的收入占比百分之九，恢复至正常的百分之六；第三，通过将库存天数从七十五天压缩至六十天，改善营运资本效率。",
        pinyin: "Wǒ yùcè dì èr nián zìyóu xiànjīnliú dádào shíèr yì yuán, zhǔyào jīyú sān gè jiǎshè. Dì yī, jīngyíng xiànjīnliú yǔ xī shuì zhéjiù tānxiāo qián lìrùn tóngbù zēngzhǎng, nián zēngfú yuē wéi bǎifēnzhī shíwǔ; dì èr, suízhe gōngchǎng kuòjiàn wánchéng, zīběn zhīchū jiāng cóng mùqián jiào gāo de shōurù zhàn bǐ bǎifēnzhī jiǔ, huīfù zhì zhèngcháng de bǎifēnzhī liù; dì sān, tōngguò jiāng kùcún tiānshù cóng qīshíwǔ tiān yāsuō zhì liùshí tiān, gǎishàn yíngyùn zīběn xiàolǜ.",
        keyPhrases: [
          { chinese: "自由现金流", pinyin: "zìyóu xiànjīnliú", english: "free cash flow" },
          { chinese: "资本支出", pinyin: "zīběn zhīchū", english: "capital expenditure (capex)" },
          { chinese: "营运资本", pinyin: "yíngyùn zīběn", english: "working capital" },
          { chinese: "库存天数", pinyin: "kùcún tiānshù", english: "inventory days" },
        ],
      },
      {
        speaker: "client",
        english: "I am skeptical about the capex normalization. What if the factory expansion takes longer than expected?",
        chinese: "我对资本支出恢复正常化持怀疑态度。如果工厂扩建比预期花费更长时间怎么办？",
        pinyin: "Wǒ duì zīběn zhīchū huīfù zhèngcháng huà chí huáiyí tàidu. Rúguǒ gōngchǎng kuòjiàn bǐ yùqī huāfèi gèng cháng shíjiān zěnme bàn?",
      },
      {
        speaker: "user",
        english: "That is a fair challenge. I have modeled a downside scenario where capex stays elevated at 8 percent of revenue for an additional six months. In that case, free cash flow would still reach ¥950 million by year two — roughly 20 percent below my base case but still a meaningful improvement over today. The project is also 85 percent complete based on the latest contractor update, reducing the completion risk significantly.",
        chinese: "这是一个合理的质疑。我已对资本支出再额外维持六个月高位（占收入百分之八）的下行情景进行了建模。在该情景下，第二年自由现金流仍可达到九点五亿元，约比基础情景低百分之二十，但相较目前仍有显著改善。根据承包商的最新进展报告，项目已完成百分之八十五，大幅降低了竣工风险。",
        pinyin: "Zhè shì yīgè hélǐ de zhìyí. Wǒ yǐ duì zīběn zhīchū zài é wài wéichí liù gè yuè gāowèi (zhàn shōurù bǎifēnzhī bā) de xiàxíng qíngjǐng jìnxíng le jiàn mó. Zài gāi qíngjǐng xià, dì èr nián zìyóu xiànjīnliú réng kě dádào jiǔ diǎn wǔ yì yuán, yuē bǐ jīchǔ qíngjǐng dī bǎifēnzhī èrshí, dàn xiàngjiào mùqián réng yǒu xiǎnzhù gǎishàn. Gēnjù chéngbāoshāng de zuìxīn jìnzhǎn bàogào, xiàngmù yǐ wánchéng bǎifēnzhī bāshíwǔ, dàfú jiàngdī le jùngōng fēngxiǎn.",
        keyPhrases: [
          { chinese: "下行情景", pinyin: "xiàxíng qíngjǐng", english: "downside scenario" },
          { chinese: "基础情景", pinyin: "jīchǔ qíngjǐng", english: "base case scenario" },
          { chinese: "竣工风险", pinyin: "jùngōng fēngxiǎn", english: "completion risk" },
          { chinese: "建模", pinyin: "jiàn mó", english: "to model / financial modeling" },
        ],
      },
      {
        speaker: "client",
        english: "Alright. What is your recommended use of the free cash flow once it improves?",
        chinese: "好的。一旦自由现金流改善，您建议如何使用？",
        pinyin: "Hǎo de. Yīdàn zìyóu xiànjīnliú gǎishàn, nín jiànyì rúhé shǐyòng?",
      },
      {
        speaker: "user",
        english: "I recommend a balanced capital allocation framework: 40 percent toward organic reinvestment in R&D and sales, 30 percent toward debt repayment to reduce our leverage ratio, 20 percent for potential bolt-on acquisitions aligned with our strategy, and 10 percent returned to shareholders through dividends or buybacks. This supports both growth and financial discipline.",
        chinese: "我建议采用均衡的资本配置框架：百分之四十用于有机再投资，支持研发和销售；百分之三十用于偿还债务，以降低杠杆率；百分之二十用于符合战略方向的补强型收购；百分之十以股息或回购形式回馈股东。这一方案兼顾了增长与财务纪律。",
        pinyin: "Wǒ jiànyì cǎiyòng jūnhéng de zīběn pèizhì kuàngjià: Bǎifēnzhī sìshí yòng yú yǒujī zài tóuzī, zhīchí yánfā hé xiāoshòu; bǎifēnzhī sānshí yòng yú chánghuán zhàiwù, yǐ jiàngdī gànggǎn lǜ; bǎifēnzhī èrshí yòng yú fúhé zhànlüè fāngxiàng de bǔqiáng xíng shōugòu; bǎifēnzhī shí yǐ gǔxī huò huígòu xíngshì huíkuì gǔdōng. Zhè yī fāng'àn jiāngù le zēngzhǎng yǔ cáiwù jìlǜ.",
        keyPhrases: [
          { chinese: "资本配置", pinyin: "zīběn pèizhì", english: "capital allocation" },
          { chinese: "补强型收购", pinyin: "bǔqiáng xíng shōugòu", english: "bolt-on acquisition" },
          { chinese: "股息", pinyin: "gǔxī", english: "dividend" },
          { chinese: "回购", pinyin: "huígòu", english: "buyback / repurchase" },
        ],
      },
    ],
  },

  {
    id: 5,
    title: "Private Equity Investment Memo",
    subtitle: "Present an LBO investment thesis to a fund partner",
    scenario: "You are presenting an LBO investment thesis to a managing partner at a private equity fund. The target is a mid-market consumer brand. You need to defend your entry multiple, returns profile, and exit strategy.",
    userRole: "PE Associate",
    clientRole: "Managing Partner",
    difficulty: "Wolf",
    tags: ["Private Equity", "LBO", "Valuation", "Strategy"],
    turns: [
      {
        speaker: "client",
        english: "Walk me through the key pillars of your investment thesis. Why do we want to own this business?",
        chinese: "请带我了解您投资论点的核心支柱。我们为什么要持有这家公司？",
        pinyin: "Qǐng dài wǒ liǎojiě nín tóuzī lùndiǎn de héxīn zhīzhù. Wǒmen wèishéme yào chíyǒu zhè jiā gōngsī?",
      },
      {
        speaker: "user",
        english: "Our thesis rests on four pillars. One: the business has a dominant market position with 35 percent market share in a fragmented sector, creating a defensible moat. Two: highly predictable recurring revenues with 80 percent customer retention. Three: significant white space for geographic expansion into Southeast Asia. Four: an owner-operated management team that will benefit from incentive alignment post-acquisition through our management equity plan.",
        chinese: "我们的投资论点建立在四大支柱之上。第一：公司在分散的行业中拥有百分之三十五的市场份额，占据主导地位，构建了稳固的护城河。第二：高度可预测的经常性收入，客户留存率达百分之八十。第三：东南亚地理扩张存在显著的白地机会。第四：创始人运营的管理团队将在收购后通过管理层股权激励计划实现利益绑定。",
        pinyin: "Wǒmen de tóuzī lùndiǎn jiànlì zài sì dà zhīzhù zhī shàng. Dì yī: Gōngsī zài fēnsàn de hángyè zhōng yōngyǒu bǎifēnzhī sānshíwǔ de shìchǎng fèn'é, zhànjù zhǔdǎo dìwèi, gòujiàn le wěngù de hùchénghé. Dì èr: Gāodù kě yùcè de jīngcháng xìng shōurù, kèhù liúcún lǜ dá bǎifēnzhī bāshí. Dì sān: Dōngnányà dìlǐ kuòzhāng cúnzài xiǎnzhù de báidì jīhuì. Dì sì: Chuàngshǐrén yùnyíng de guǎnlǐ tuánduì jiāng zài shōugòu hòu tōngguò guǎnlǐcéng gǔquán jīlì jìhuà shíxiàn lìyì bǎng dìng.",
        keyPhrases: [
          { chinese: "投资论点", pinyin: "tóuzī lùndiǎn", english: "investment thesis" },
          { chinese: "护城河", pinyin: "hùchénghé", english: "economic moat" },
          { chinese: "经常性收入", pinyin: "jīngcháng xìng shōurù", english: "recurring revenue" },
          { chinese: "管理层股权激励", pinyin: "guǎnlǐcéng gǔquán jīlì", english: "management equity incentive plan" },
        ],
      },
      {
        speaker: "client",
        english: "What entry multiple are you proposing and how does the LBO return profile look?",
        chinese: "您提议的入场估值倍数是多少？杠杆收购的回报情况如何？",
        pinyin: "Nín tíyì de rùchǎng gūzhí bèishù shì duōshao? Gànggǎn shōugòu de huíbào qíngkuàng rúhé?",
      },
      {
        speaker: "user",
        english: "We are entering at 9.5 times EBITDA, which represents a modest discount to listed comparable companies trading at 11 to 12 times. At this entry price, with 5.5 turns of leverage and assuming a 5-year hold with exit at 10 times EBITDA, we project a 2.8 times multiple on invested capital and a 22 percent internal rate of return. The returns are primarily driven by EBITDA growth rather than financial engineering, which makes this a high-quality deal.",
        chinese: "我们以息税折旧摊销前利润的九点五倍入场，相较于可比上市公司十一至十二倍的交易倍数，享有一定折价。以此入场价格，结合五点五倍的杠杆，并假设持有五年后以十倍退出，我们预计投资回报倍数为两点八倍，内部收益率为百分之二十二。回报的主要驱动力是息税折旧摊销前利润增长，而非财务工程，这使得本交易具备较高质量。",
        pinyin: "Wǒmen yǐ xī shuì zhéjiù tānxiāo qián lìrùn de jiǔ diǎn wǔ bèi rùchǎng, xiàngjiào yú kě bǐ shàngshì gōngsī shíyī zhì shíèr bèi de jiāoyì bèishù, xiǎngyǒu yīdìng zhéjià. Yǐ cǐ rùchǎng jiàgé, jiéhé wǔ diǎn wǔ bèi de gànggǎn, bìng jiǎshè chíyǒu wǔ nián hòu yǐ shí bèi tuìchū, wǒmen yùjì tóuzī huíbào bèishù wéi liǎng diǎn bā bèi, nèibù shōuyì lǜ wéi bǎifēnzhī èrshíèr. Huíbào de zhǔyào qūdòng lì shì xī shuì zhéjiù tānxiāo qián lìrùn zēngzhǎng, ér fēi cáiwù gōngchéng, zhè shǐdé běn jiāoyì jùbèi jiào gāo zhìliàng.",
        keyPhrases: [
          { chinese: "入场估值倍数", pinyin: "rùchǎng gūzhí bèishù", english: "entry multiple" },
          { chinese: "投资回报倍数", pinyin: "tóuzī huíbào bèishù", english: "multiple on invested capital (MOIC)" },
          { chinese: "内部收益率", pinyin: "nèibù shōuyì lǜ", english: "internal rate of return (IRR)" },
          { chinese: "财务工程", pinyin: "cáiwù gōngchéng", english: "financial engineering" },
        ],
      },
      {
        speaker: "client",
        english: "What are the three biggest risks and how do you plan to mitigate them?",
        chinese: "最大的三个风险是什么？您计划如何加以缓解？",
        pinyin: "Zuìdà de sān gè fēngxiǎn shì shénme? Nín jìhuà rúhé jiāyǐ huǎnjiě?",
      },
      {
        speaker: "user",
        english: "Risk one is customer concentration — the top three clients represent 40 percent of revenue. We will mitigate this through an active new customer acquisition program in year one and two. Risk two is key person dependency on the founder-CEO; we plan to hire a professional CFO and COO within six months of close. Risk three is integration risk from the bolt-on acquisition strategy; we will use a dedicated 100-day integration playbook and ring-fence each acquisition's P&L for 18 months.",
        chinese: "第一个风险是客户集中度——前三大客户占收入的百分之四十。我们将通过第一年和第二年积极开展新客户获取计划来加以缓解。第二个风险是对创始人兼首席执行官的关键人物依赖；我们计划在交割后六个月内聘请专业的首席财务官和首席运营官。第三个风险是补强型收购战略带来的整合风险；我们将采用专属的百日整合操作手册，并在十八个月内对每笔收购的损益表进行单独追踪。",
        pinyin: "Dì yī gè fēngxiǎn shì kèhù jízhōng dù——qián sān dà kèhù zhàn shōurù de bǎifēnzhī sìshí. Wǒmen jiāng tōngguò dì yī nián hé dì èr nián jījí kāizhǎn xīn kèhù huòqǔ jìhuà lái jiāyǐ huǎnjiě. Dì èr gè fēngxiǎn shì duì chuàngshǐrén jiān shǒuxí zhíxíng guān de guānjiàn rénwù yīlài; wǒmen jìhuà zài jiāogē hòu liù gè yuè nèi pìnqǐng zhuānyè de shǒuxí cáiwù guān hé shǒuxí yùnyíng guān. Dì sān gè fēngxiǎn shì bǔqiáng xíng shōugòu zhànlüè dài lái de zhěnghé fēngxiǎn; wǒmen jiāng cǎiyòng zhuānshǔ de bǎi rì zhěnghé cāozuò shǒucè, bìng zài shíbā gè yuè nèi duì měi bǐ shōugòu de sǔnyì biǎo jìnxíng dāndú zhuīzōng.",
        keyPhrases: [
          { chinese: "客户集中度", pinyin: "kèhù jízhōng dù", english: "customer concentration" },
          { chinese: "关键人物依赖", pinyin: "guānjiàn rénwù yīlài", english: "key person dependency" },
          { chinese: "整合风险", pinyin: "zhěnghé fēngxiǎn", english: "integration risk" },
          { chinese: "百日计划", pinyin: "bǎi rì jìhuà", english: "100-day plan" },
        ],
      },
    ],
  },

  {
    id: 6,
    title: "Earnings Call Script",
    subtitle: "Lead a simulated quarterly earnings call in Mandarin",
    scenario: "You are the CFO of a publicly listed company conducting a Mandarin-language earnings call. Analysts are dialing in from Hong Kong and Shanghai. You will open with prepared remarks and field analyst questions.",
    userRole: "CFO",
    clientRole: "Buy-side Analyst",
    difficulty: "Wolf",
    tags: ["Earnings", "Investor Relations", "Capital Markets", "General"],
    turns: [
      {
        speaker: "client",
        english: "Thank you, management team. For my first question — revenue growth of 18 percent seems strong, but can you break down organic versus inorganic growth?",
        chinese: "感谢管理层。我的第一个问题——百分之十八的收入增长看起来亮眼，但能否区分有机增长与并购带来的增长？",
        pinyin: "Gǎnxiè guǎnlǐ céng. Wǒ de dì yī gè wèntí——bǎifēnzhī shíbā de shōurù zēngzhǎng kàn qǐlái liàngyǎn, dàn néng fǒu qūfēn yǒujī zēngzhǎng yǔ bìnggòu dài lái de zēngzhǎng?",
      },
      {
        speaker: "user",
        english: "Thank you for the question. Of the 18 percent total revenue growth, 12 percentage points came from organic growth driven by volume expansion and modest price increases. The remaining 6 percentage points reflect the contribution of the Hengli acquisition, which we closed in March. Organically, we are very pleased with the 12 percent growth rate, which is ahead of our full-year guidance of 10 percent.",
        chinese: "感谢您的提问。在百分之十八的总收入增长中，有十二个百分点来自有机增长，主要由销量扩大和适度涨价驱动；其余六个百分点反映的是三月完成的恒利收购所带来的贡献。从有机增长角度来看，百分之十二的增速令我们十分满意，已超过全年百分之十的指引目标。",
        pinyin: "Gǎnxiè nín de tíwèn. Zài bǎifēnzhī shíbā de zǒng shōurù zēngzhǎng zhōng, yǒu shíèr gè bǎifēndiǎn lái zì yǒujī zēngzhǎng, zhǔyào yóu xiāoliàng kuòdà hé shìdù zhǎngjià qūdòng; qítā liù gè bǎifēndiǎn fǎnyìng de shì sān yuè wánchéng de Héng Lì shōugòu suǒ dài lái de gòngxiàn. Cóng yǒujī zēngzhǎng jiǎodù lái kàn, bǎifēnzhī shíèr de zēngsù lìng wǒmen shífēn mǎnyì, yǐ chāoguò quánnián bǎifēnzhī shí de zhǐyǐn mùbiāo.",
        keyPhrases: [
          { chinese: "有机增长", pinyin: "yǒujī zēngzhǎng", english: "organic growth" },
          { chinese: "并购增长", pinyin: "bìnggòu zēngzhǎng", english: "inorganic / M&A-driven growth" },
          { chinese: "全年指引", pinyin: "quánnián zhǐyǐn", english: "full-year guidance" },
          { chinese: "涨价", pinyin: "zhǎngjià", english: "price increase" },
        ],
      },
      {
        speaker: "client",
        english: "On operating margins — they came in at 21.3%, which is slightly below last quarter. Can you explain the sequential decline and whether this is a trend?",
        chinese: "关于营业利润率——本季度为百分之二十一点三，略低于上一季度。能否解释环比下降的原因，以及这是否代表一种趋势？",
        pinyin: "Guānyú yíngyè lìrùnlǜ——běn jìdù wéi bǎifēnzhī èrshíyī diǎn sān, lüè dīyú shàng yī jìdù. Néng fǒu jiěshì huánbǐ xiàjiàng de yuányīn, yǐjí zhè shìfǒu dàibiǎo yīzhǒng qūshì?",
      },
      {
        speaker: "user",
        english: "The 60 basis point sequential compression in operating margins was driven by two temporary factors. First, we had front-loaded sales and marketing spend in this quarter related to our product launch campaign — approximately 40 basis points of impact. Second, logistics costs spiked due to regional transport disruptions, adding roughly 20 basis points. Both factors are non-recurring. We reaffirm our full-year operating margin guidance of 22 to 23 percent.",
        chinese: "营业利润率环比收窄六十个基点，主要由两个暂时性因素驱动。第一，本季度我们提前加大了与产品发布活动相关的销售及市场推广费用投入，约影响四十个基点；第二，受区域运输中断影响，物流成本骤升，额外增加约二十个基点。这两个因素均属非经常性。我们重申全年营业利润率指引为百分之二十二至二十三。",
        pinyin: "Yíngyè lìrùnlǜ huánbǐ shōuzhǎi liùshí gè jī diǎn, zhǔyào yóu liǎng gè zànshíxìng yīnsù qūdòng. Dì yī, běn jìdù wǒmen tíqián jiādà le yǔ chǎnpǐn fābù huódòng xiāngguān de xiāoshòu jí shìchǎng tuīguǎng fèiyòng tóurù, yuē yǐngxiǎng sìshí gè jī diǎn; dì èr, shòu qūyù yùnshū zhōngduàn yǐngxiǎng, wùliú chéngběn zhòushēng, é wài zēngjiā yuē èrshí gè jī diǎn. Zhè liǎng gè yīnsù jūn shǔ fēi jīngcháng xìng. Wǒmen chóngshēn quánnián yíngyè lìrùnlǜ zhǐyǐn wéi bǎifēnzhī èrshíèr zhì èrshísān.",
        keyPhrases: [
          { chinese: "营业利润率", pinyin: "yíngyè lìrùnlǜ", english: "operating margin" },
          { chinese: "非经常性", pinyin: "fēi jīngcháng xìng", english: "non-recurring" },
          { chinese: "重申指引", pinyin: "chóngshēn zhǐyǐn", english: "reaffirm guidance" },
          { chinese: "物流成本", pinyin: "wùliú chéngběn", english: "logistics costs" },
        ],
      },
      {
        speaker: "client",
        english: "Last question — what is your capital allocation priority for the remainder of the year given the strong free cash flow generation?",
        chinese: "最后一个问题——鉴于强劲的自由现金流，今年余下时间的资本配置优先级是什么？",
        pinyin: "Zuìhòu yī gè wèntí——jiàn yú qiáng jìn de zìyóu xiànjīnliú, jīnnián yú xià shíjiān de zīběn pèizhì yōuxiān jí shì shénme?",
      },
      {
        speaker: "user",
        english: "Our capital allocation priorities are clear. Our first priority remains reinvestment in the business — specifically R&D and our digital transformation roadmap. Second, we will continue deleveraging; our target is to reduce net debt to EBITDA from the current 2.1 times to below 1.5 times within 18 months. Third, we are committed to maintaining and progressively growing our dividend. We will not pursue large transformational acquisitions in the near term as we focus on integrating Hengli and executing our organic plan.",
        chinese: "我们的资本配置优先级十分明确。首要优先级是再投资于业务本身，尤其是研发和数字化转型路线图。其次，我们将持续降低杠杆，目标是在十八个月内将净债务与息税折旧摊销前利润之比从目前的二点一倍降至一点五倍以下。第三，我们致力于维持并逐步提升股息。在专注于整合恒利并推进有机增长计划期间，我们近期不会寻求大型变革性收购。",
        pinyin: "Wǒmen de zīběn pèizhì yōuxiān jí shífēn míngquè. Shǒuyào yōuxiān jí shì zài tóuzī yú yèwù běnshēn, yóuqí shì yánfā hé shùzì huà zhuǎnxíng lùxiàn tú. Qícì, wǒmen jiāng chíxù jiàngdī gànggǎn, mùbiāo shì zài shíbā gè yuè nèi jiāng jìng zhàiwù yǔ xī shuì zhéjiù tānxiāo qián lìrùn zhī bǐ cóng mùqián de èr diǎn yī bèi jiàng zhì yī diǎn wǔ bèi yǐ xià. Dì sān, wǒmen zhìlì yú wéichí bìng zhúbù tíshēng gǔxī. Zài zhuānzhù yú zhěnghé Héng Lì bìng tuījìn yǒujī zēngzhǎng jìhuà qījiān, wǒmen jìn qī bù huì xúnqiú dàxíng biàngé xìng shōugòu.",
        keyPhrases: [
          { chinese: "资本配置优先级", pinyin: "zīběn pèizhì yōuxiān jí", english: "capital allocation priorities" },
          { chinese: "降低杠杆", pinyin: "jiàngdī gànggǎn", english: "deleveraging" },
          { chinese: "数字化转型", pinyin: "shùzì huà zhuǎnxíng", english: "digital transformation" },
          { chinese: "变革性收购", pinyin: "biàngé xìng shōugòu", english: "transformational acquisition" },
        ],
      },
    ],
  },

  // ── Junior Analyst scenarios ──────────────────────────────────────────────

  {
    id: 7,
    title: "DCF Model Walkthrough",
    subtitle: "Walk your VP through the assumptions behind your valuation model",
    scenario: "You are a junior analyst who built a discounted cash flow model for a target company. Your VP is reviewing it before the pitch and is challenging your WACC and terminal value assumptions.",
    userRole: "Junior Analyst",
    clientRole: "VP",
    difficulty: "Analyst",
    tags: ["Valuation", "DCF", "Forecasting"],
    turns: [
      {
        speaker: "client",
        english: "Walk me through your WACC assumption. 9.5% seems high for this sector.",
        chinese: "给我讲讲你的加权平均资本成本假设。对这个行业来说，百分之九点五似乎偏高。",
        pinyin: "Gěi wǒ jiǎng jiǎng nǐ de jiāquán píngjūn zīběn chéngběn jiǎshè. Duì zhège hángyè lái shuō, bǎifēnzhī jiǔ diǎn wǔ sìhū piān gāo.",
      },
      {
        speaker: "user",
        english: "The 9.5% WACC reflects a cost of equity of 12.8% using a risk-free rate of 3.2%, a market risk premium of 6%, and a beta of 1.6 — which is the median for listed peers. The cost of debt is 5.1% on an after-tax basis. Given the company has no credit rating and meaningful execution risk, I believe this is the appropriate range rather than using the sector average of 8%.",
        chinese: "百分之九点五的加权平均资本成本，是基于百分之十二点八的股权成本计算得出的——其中无风险利率为百分之三点二，市场风险溢价为百分之六，贝塔系数为一点六，这是可比上市公司的中位数。税后债务成本为百分之五点一。考虑到该公司没有信用评级且存在相当的执行风险，我认为使用这一区间比直接采用行业平均值百分之八更为合适。",
        pinyin: "Bǎifēnzhī jiǔ diǎn wǔ de jiāquán píngjūn zīběn chéngběn, shì jīyú bǎifēnzhī shíèr diǎn bā de gǔquán chéngběn jìsuàn dé chū de——qízhōng wú fēngxiǎn lìlǜ wéi bǎifēnzhī sān diǎn èr, shìchǎng fēngxiǎn yìjià wéi bǎifēnzhī liù, bèitǎ xìshù wéi yī diǎn liù, zhè shì kě bǐ shàngshì gōngsī de zhōngwèi shù. Shuì hòu zhàiwù chéngběn wéi bǎifēnzhī wǔ diǎn yī. Kǎolǜ dào gāi gōngsī méiyǒu xìnyòng píngjí qiě cúnzài xiāngdāng de zhíxíng fēngxiǎn, wǒ rènwéi shǐyòng zhè yī qūjiān bǐ zhíjiē cǎiyòng hángyè píngjūn zhí bǎifēnzhī bā gèng wéi héshì.",
        keyPhrases: [
          { chinese: "加权平均资本成本", pinyin: "jiāquán píngjūn zīběn chéngběn", english: "WACC" },
          { chinese: "股权成本", pinyin: "gǔquán chéngběn", english: "cost of equity" },
          { chinese: "市场风险溢价", pinyin: "shìchǎng fēngxiǎn yìjià", english: "market risk premium" },
          { chinese: "贝塔系数", pinyin: "bèitǎ xìshù", english: "beta coefficient" },
        ],
      },
      {
        speaker: "client",
        english: "What terminal growth rate did you use, and how sensitive is the valuation to changes in that assumption?",
        chinese: "你用了什么永续增长率？估值对该假设的变化有多敏感？",
        pinyin: "Nǐ yòng le shénme yǒngxù zēngzhǎng lǜ? Gūzhí duì gāi jiǎshè de biànhuà yǒu duō mǐngǎn?",
      },
      {
        speaker: "user",
        english: "I used a terminal growth rate of 3%, consistent with long-run nominal GDP growth for this market. In the sensitivity table on page eight, moving the terminal growth rate from 2% to 4% shifts the implied enterprise value from ¥4.1 billion to ¥5.8 billion, a range of about 40%. The midpoint of ¥4.9 billion is in line with the trading comps, which gives me confidence the model is well-calibrated.",
        chinese: "我采用了百分之三的永续增长率，与该市场长期名义GDP增速保持一致。在第八页的敏感性分析表中，将永续增长率从百分之二调整至百分之四，隐含企业价值区间为四十一亿元至五十八亿元，变动幅度约为百分之四十。中间值四十九亿元与可比公司的交易倍数基本吻合，这让我相信模型经过了良好校准。",
        pinyin: "Wǒ cǎiyòng le bǎifēnzhī sān de yǒngxù zēngzhǎng lǜ, yǔ gāi shìchǎng chángqī míngyi GDP zēngsù bǎochí yīzhì. Zài dì bā yè de mǐngǎn xìng fēnxī biǎo zhōng, jiāng yǒngxù zēngzhǎng lǜ cóng bǎifēnzhī èr tiáozhěng zhì bǎifēnzhī sì, yǐnhán qǐyè jiàzhí qūjiān wéi sìshíyī yì yuán zhì wǔshíbā yì yuán, biàndòng fúdù yuē wéi bǎifēnzhī sìshí. Zhōngjiān zhí sìshíjiǔ yì yuán yǔ kě bǐ gōngsī de jiāoyì bèishù jīběn wúhé, zhè ràng wǒ xiāngxìn móxíng jīngguò le liánghǎo jiàozhǔn.",
        keyPhrases: [
          { chinese: "永续增长率", pinyin: "yǒngxù zēngzhǎng lǜ", english: "terminal growth rate" },
          { chinese: "敏感性分析", pinyin: "mǐngǎn xìng fēnxī", english: "sensitivity analysis" },
          { chinese: "企业价值", pinyin: "qǐyè jiàzhí", english: "enterprise value (EV)" },
          { chinese: "名义GDP增速", pinyin: "míngyì GDP zēngsù", english: "nominal GDP growth" },
        ],
      },
      {
        speaker: "client",
        english: "Good. What is the implied equity value per share and how does it compare to the current trading price?",
        chinese: "好。隐含每股股权价值是多少？与当前交易价格相比如何？",
        pinyin: "Hǎo. Yǐnhán měi gǔ gǔquán jiàzhí shì duōshao? Yǔ dāngqián jiāoyì jiàgé xiāngbǐ rúhé?",
      },
      {
        speaker: "user",
        english: "After subtracting net debt of ¥1.2 billion and dividing by 580 million diluted shares outstanding, the implied equity value per share is ¥6.38. The current market price is ¥4.90, which implies approximately 30% upside to our intrinsic value estimate. This supports our Buy recommendation, with a 12-month price target of ¥6.20 using a slight discount to the DCF midpoint to account for near-term execution uncertainty.",
        chinese: "扣除十二亿元净债务后，除以五亿八千万股完全摊薄后股份，隐含每股股权价值为六点三八元。当前市价为四点九零元，意味着相对于我们的内在价值估算约有百分之三十的上行空间。这支持我们给出买入评级，十二个月目标价为六点二零元——相较DCF中间值略有折价，以反映近期执行不确定性。",
        pinyin: "Kòuchú shíèr yì yuán jìng zhàiwù hòu, chú yǐ wǔ yì bā qiān wàn gǔ wánquán tānbó hòu gǔfèn, yǐnhán měi gǔ gǔquán jiàzhí wéi liù diǎn sānbā yuán. Dāngqián shì jià wéi sì diǎn jiǔ líng yuán, yìwèizhe xiàngduì yú wǒmen de nèizài jiàzhí gūsuàn yuē yǒu bǎifēnzhī sānshí de shànghang kōngjiān. Zhè zhīchí wǒmen gěichū mǎirù píngjí, shíèr gè yuè mùbiāo jià wéi liù diǎn èr líng yuán——xiàngjiào DCF zhōngjiān zhí lüè yǒu zhéjià, yǐ fǎnyìng jìn qī zhíxíng bù quèdìngxìng.",
        keyPhrases: [
          { chinese: "每股股权价值", pinyin: "měi gǔ gǔquán jiàzhí", english: "equity value per share" },
          { chinese: "完全摊薄股份", pinyin: "wánquán tānbó gǔfèn", english: "fully diluted shares" },
          { chinese: "内在价值", pinyin: "nèizài jiàzhí", english: "intrinsic value" },
          { chinese: "上行空间", pinyin: "shàngxíng kōngjiān", english: "upside potential" },
        ],
      },
    ],
  },

  {
    id: 8,
    title: "Comparable Companies Analysis",
    subtitle: "Present your trading comps to a senior analyst before a deal pitch",
    scenario: "You are a junior analyst who built a comparable companies analysis for a potential acquisition target in the consumer sector. A senior analyst is reviewing your work and questioning your peer group selection.",
    userRole: "Junior Analyst",
    clientRole: "Senior Analyst",
    difficulty: "Recruit",
    tags: ["Valuation", "Comps", "Income Statement"],
    turns: [
      {
        speaker: "client",
        english: "Why did you include Weilai Retail in your peer group? They are much larger than our target and have a very different business mix.",
        chinese: "你为什么把威来零售纳入可比公司组合？他们比我们的目标公司大很多，而且业务结构也截然不同。",
        pinyin: "Nǐ wèishéme bǎ Wēi Lái Língshòu nàrù kě bǐ gōngsī zǔhé? Tāmen bǐ wǒmen de mùbiāo gōngsī dà hěn duō, érqiě yèwù jiégòu yě jiérán bùtóng.",
      },
      {
        speaker: "user",
        english: "I included Weilai Retail because despite the size difference, they are the closest listed proxy for the target's omnichannel model and serve the same Tier-2 city demographic. However, if you believe the size gap distorts the multiples, I can remove them and replace them with Xinghe Commerce, which is a closer match by revenue and geography. I flagged this peer as borderline in the footnotes for exactly this reason.",
        chinese: "我将威来零售纳入是因为，尽管规模有差异，但他们是目标公司全渠道模式最接近的上市同类标的，且服务于相同的二线城市客群。不过，如果您认为规模差距会扭曲倍数，我可以剔除他们，改用星合商贸——按收入规模和地域来看，更为接近。正是出于这个原因，我在脚注中将该公司标注为边界案例。",
        pinyin: "Wǒ jiāng Wēi Lái Língshòu nàrù shì yīnwèi, jǐnguǎn guīmó yǒu chāyì, dàn tāmen shì mùbiāo gōngsī quán qúdào móshì zuì jiējìn de shàngshì tónglèi biāodì, qiě fúwù yú xiāngtóng de èr xiàn chéngshì kè qún. Bùguò, rúguǒ nín rènwéi guīmó chājù huì niǔqū bèishù, wǒ kěyǐ tī chú tāmen, gǎi yòng xīng hé shāngmào——àn shōurù guīmó hé dìyù lái kàn, gèng wéi jiējìn. Zhèngshì chūyú zhège yuányīn, wǒ zài jiǎozhù zhōng jiāng gāi gōngsī biāozhù wéi biānjièàn lì.",
        keyPhrases: [
          { chinese: "可比公司分析", pinyin: "kě bǐ gōngsī fēnxī", english: "comparable companies analysis" },
          { chinese: "全渠道", pinyin: "quán qúdào", english: "omnichannel" },
          { chinese: "交易倍数", pinyin: "jiāoyì bèishù", english: "trading multiples" },
          { chinese: "边界案例", pinyin: "biānjièàn lì", english: "borderline case" },
        ],
      },
      {
        speaker: "client",
        english: "Fair enough. What do the EV/EBITDA and P/E multiples look like for the remaining peers?",
        chinese: "有道理。剩余可比公司的企业价值/息税折旧摊销前利润倍数和市盈率是多少？",
        pinyin: "Yǒu dàolǐ. Shèngyú kě bǐ gōngsī de qǐyè jiàzhí bǐ xī shuì zhéjiù tānxiāo qián lìrùn bèishù hé shì yínglǜ shì duōshao?",
      },
      {
        speaker: "user",
        english: "Excluding Weilai Retail, the peer group of five companies trades at a median EV/EBITDA of 8.3 times on a last-twelve-months basis and 7.6 times on a next-twelve-months basis, reflecting consensus growth expectations. The median price-to-earnings ratio is 16.2 times NTM earnings. Our target is currently trading at 6.9 times LTM EBITDA — a discount of approximately 17% to peers — which we believe is unwarranted given its superior margin profile.",
        chinese: "剔除威来零售后，五家可比公司的企业价值与息税折旧摊销前利润中位数倍数，近十二个月为八点三倍，未来十二个月为七点六倍，反映了市场一致预期的增长预测。市盈率中位数为未来十二个月预期盈利的十六点二倍。我们的目标公司当前以近十二个月息税折旧摊销前利润的六点九倍交易，相对于同行打了约百分之十七的折价——考虑到其优越的利润率状况，我们认为这一折价并不合理。",
        pinyin: "Tī chú Wēi Lái Língshòu hòu, wǔ jiā kě bǐ gōngsī de qǐyè jiàzhí yǔ xī shuì zhéjiù tānxiāo qián lìrùn zhōngwèi shù bèishù, jìn shíèr gè yuè wéi bā diǎn sān bèi, wèilái shíèr gè yuè wéi qī diǎn liù bèi, fǎnyìng le shìchǎng yīzhì yùqī de zēngzhǎng yùcè. Shì yínglǜ zhōngwèi shù wéi wèilái shíèr gè yuè yùqī yínglì de shíliù diǎn èr bèi. Wǒmen de mùbiāo gōngsī dāngqián yǐ jìn shíèr gè yuè xī shuì zhéjiù tānxiāo qián lìrùn de liù diǎn jiǔ bèi jiāoyì, xiàngduì yú tóngháng dǎ le yuē bǎifēnzhī shíqī de zhéjià——kǎolǜ dào qí yōuyuè de lìrùnlǜ zhuàngkuàng, wǒmen rènwéi zhè yī zhéjià bìng bù hélǐ.",
        keyPhrases: [
          { chinese: "近十二个月", pinyin: "jìn shíèr gè yuè", english: "last twelve months (LTM)" },
          { chinese: "未来十二个月", pinyin: "wèilái shíèr gè yuè", english: "next twelve months (NTM)" },
          { chinese: "市盈率", pinyin: "shì yínglǜ", english: "price-to-earnings ratio (P/E)" },
          { chinese: "利润率状况", pinyin: "lìrùnlǜ zhuàngkuàng", english: "margin profile" },
        ],
      },
      {
        speaker: "client",
        english: "What acquisition premium should we recommend to the client based on this analysis?",
        chinese: "基于这一分析，我们应该向客户建议什么收购溢价？",
        pinyin: "Jīyú zhè yī fēnxī, wǒmen yīnggāi xiàng kèhù jiànyì shénme shōugòu yìjià?",
      },
      {
        speaker: "user",
        english: "Based on the comps analysis and the DCF, I recommend a reference range of ¥7.80 to ¥8.60 per share, implying a 20 to 35 percent premium to the undisturbed share price. Comparable precedent transactions in this sector averaged a 28 percent takeover premium over the past three years, so our range is consistent with market norms. I would suggest anchoring the initial offer at ¥8.00, leaving room to move to ¥8.60 if there is competitive interest.",
        chinese: "基于可比公司分析和现金流折现模型，我建议参考区间为每股七点八零元至八点六零元，较未受影响股价溢价百分之二十至三十五。过去三年该行业可比先例交易的平均收购溢价为百分之二十八，因此我们的区间与市场惯例一致。我建议将初始报价锚定在八点零零元，若出现竞争性报价，则保留空间提价至八点六零元。",
        pinyin: "Jīyú kě bǐ gōngsī fēnxī hé xiànjīnliú zhéxiàn móxíng, wǒ jiànyì cānkǎo qūjiān wéi měi gǔ qī diǎn bā líng yuán zhì bā diǎn liù líng yuán, jiào wèi shòu yǐngxiǎng gǔ jià yìjià bǎifēnzhī èrshí zhì sānshíwǔ. Guòqù sān nián gāi hángyè kě bǐ xiānlì jiāoyì de píngjūn shōugòu yìjià wéi bǎifēnzhī èrshíbā, yīncǐ wǒmen de qūjiān yǔ shìchǎng guànlì yīzhì. Wǒ jiànyì jiāng chūshǐ bàojià máodìng zài bā diǎn líng líng yuán, ruò chūxiàn jìngzhēng xìng bàojià, zé bǎoliú kōngjiān tíjià zhì bā diǎn liù líng yuán.",
        keyPhrases: [
          { chinese: "先例交易", pinyin: "xiānlì jiāoyì", english: "precedent transactions" },
          { chinese: "收购溢价", pinyin: "shōugòu yìjià", english: "takeover premium" },
          { chinese: "未受影响股价", pinyin: "wèi shòu yǐngxiǎng gǔ jià", english: "undisturbed share price" },
          { chinese: "竞争性报价", pinyin: "jìngzhēng xìng bàojià", english: "competitive bid" },
        ],
      },
    ],
  },

  {
    id: 9,
    title: "Credit Memo to the Committee",
    subtitle: "Present a lending recommendation to a credit committee",
    scenario: "You are a junior analyst at a bank presenting a credit memo recommending a ¥300 million term loan to a manufacturing client. The credit committee is probing your risk assessment and covenant structure.",
    userRole: "Junior Analyst",
    clientRole: "Credit Committee Chair",
    difficulty: "Analyst",
    tags: ["Credit", "Debt", "Risk Management"],
    turns: [
      {
        speaker: "client",
        english: "Your memo recommends approval. Walk me through the top three credit risks and how the covenant package addresses them.",
        chinese: "你的备忘录建议批准。请带我了解三大信用风险，以及契约条款包是如何应对的。",
        pinyin: "Nǐ de bèiwàng lù jiànyì pīzhǔn. Qǐng dài wǒ liǎojiě sān dà xìnyòng fēngxiǎn, yǐjí qìyuē tiáokuǎn bāo shì rúhé yìngduì de.",
      },
      {
        speaker: "user",
        english: "The top three risks are: first, customer concentration — their largest client represents 38% of revenue, so we have included a minimum revenue diversification covenant requiring no single customer to exceed 40%. Second, raw material cost volatility — addressed by a minimum interest coverage ratio of 3.0 times, tested quarterly. Third, capex overrun risk on their plant expansion, which we have managed by making ¥80 million of the facility a capex draw-down tranche with milestone-based disbursements.",
        chinese: "三大风险分别是：第一，客户集中度——其最大客户占收入的百分之三十八，因此我们纳入了最低收入分散化契约条款，要求单一客户占比不得超过百分之四十；第二，原材料成本波动——通过设置最低利息覆盖率为三倍、按季度测试来应对；第三，工厂扩建的资本支出超支风险——我们将八千万元设施资金设定为分批提款额度，按里程碑节点逐步放款来加以管控。",
        pinyin: "Sān dà fēngxiǎn fēnbié shì: Dì yī, kèhù jízhōng dù——qí zuìdà kèhù zhàn shōurù de bǎifēnzhī sānshíbā, yīncǐ wǒmen nàrù le zuìdī shōurù fēnsàn huà qìyuē tiáokuǎn, yāoqiú dānyī kèhù zhàn bǐ bù dé chāoguò bǎifēnzhī sìshí; dì èr, yuáncáiliào chéngběn bōdòng——tōngguò shèzhì zuìdī lìxī fùgài lǜ wéi sān bèi, àn jìdù cèshì lái yìngduì; dì sān, gōngchǎng kuòjiàn de zīběn zhīchū chāozhī fēngxiǎn——wǒmen jiāng bā qiān wàn yuán shèshī zījīn shèdìng wéi fēn pī tí kuǎn édù, àn lǐ chéng bēi jiédian zhúbù fàng kuǎn lái jiā yǐ guǎnkòng.",
        keyPhrases: [
          { chinese: "信用风险", pinyin: "xìnyòng fēngxiǎn", english: "credit risk" },
          { chinese: "利息覆盖率", pinyin: "lìxī fùgài lǜ", english: "interest coverage ratio" },
          { chinese: "契约条款", pinyin: "qìyuē tiáokuǎn", english: "debt covenants" },
          { chinese: "分批提款", pinyin: "fēn pī tí kuǎn", english: "drawdown tranche" },
        ],
      },
      {
        speaker: "client",
        english: "What is our recovery position if the borrower defaults? Have you stress-tested the collateral?",
        chinese: "如果借款人违约，我们的回收地位如何？您是否对抵押物进行了压力测试？",
        pinyin: "Rúguǒ jiè kuǎn rén wéiyuē, wǒmen de huíshōu dìwèi rúhé? Nín shìfǒu duì dǐyā wù jìnxíng le yālì cèshì?",
      },
      {
        speaker: "user",
        english: "We hold a first-ranking fixed charge over the factory and land, which was independently appraised at ¥420 million, giving us a loan-to-value ratio of 71%. In our stress scenario where the property value falls 30%, the LTV rises to 101%, which is above our threshold. To address this, I recommend adding a cash sweep mechanism that requires the borrower to deposit 50% of free cash flow into a debt service reserve account until the LTV returns below 80%.",
        chinese: "我们持有工厂和土地的第一顺位固定抵押权，该资产经独立评估价值为四亿二千万元，贷款价值比为百分之七十一。在我们的压力情景中，若资产价值下降百分之三十，贷款价值比将升至百分之一百零一，超出我们的阈值。为此，我建议增加现金归集机制，要求借款方将百分之五十的自由现金流存入偿债准备金账户，直至贷款价值比回落至百分之八十以下。",
        pinyin: "Wǒmen chíyǒu gōngchǎng hé tǔdì de dì yī shùnwèi gùdìng dǐyā quán, gāi zīchǎn jīng dúlì pínggū jiàzhí wéi sì yì èrqiān wàn yuán, dàikuǎn jiàzhí bǐ wéi bǎifēnzhī qīshíyī. Zài wǒmen de yālì qíngjǐng zhōng, ruò zīchǎn jiàzhí xiàjiàng bǎifēnzhī sānshí, dàikuǎn jiàzhí bǐ jiāng shēng zhì bǎifēnzhī yībǎi líng yī, chāochū wǒmen de yùzhí. Wèi cǐ, wǒ jiànyì zēngjiā xiànjīn guījí jīzhì, yāoqiú jiè kuǎn fāng jiāng bǎifēnzhī wǔshí de zìyóu xiànjīnliú cún rù chángzhài zhǔnbèijīn zhànghù, zhí zhì dàikuǎn jiàzhí bǐ huí luò zhì bǎifēnzhī bāshí yǐ xià.",
        keyPhrases: [
          { chinese: "贷款价值比", pinyin: "dàikuǎn jiàzhí bǐ", english: "loan-to-value ratio (LTV)" },
          { chinese: "压力测试", pinyin: "yālì cèshì", english: "stress test" },
          { chinese: "偿债准备金", pinyin: "chángzhài zhǔnbèijīn", english: "debt service reserve" },
          { chinese: "现金归集", pinyin: "xiànjīn guījí", english: "cash sweep" },
        ],
      },
      {
        speaker: "client",
        english: "Overall, are you comfortable recommending approval? What is your internal credit grade?",
        chinese: "总体而言，您是否有信心建议批准？内部信用评级是多少？",
        pinyin: "Zǒngtǐ ér yán, nín shìfǒu yǒu xìnxīn jiànyì pīzhǔn? Nèibù xìnyòng píngjí shì duōshao?",
      },
      {
        speaker: "user",
        english: "Yes, I recommend approval with conditions. The internal credit grade is B-plus, reflecting adequate debt service capacity under the base case but meaningful sensitivity to a revenue downturn. The conditions I recommend are: first, the cash sweep mechanism I described; second, a prohibition on dividend payments until leverage falls below 2.5 times; and third, a requirement for audited financials within 90 days of each fiscal year end. Subject to these, I believe the risk-reward is acceptable for our portfolio.",
        chinese: "是的，我建议有条件批准。内部信用评级为B正级，反映在基础情景下偿债能力充足，但对收入下滑存在相当敏感性。我建议附加的条件包括：第一，我上述提及的现金归集机制；第二，在杠杆率降至二点五倍以下前禁止派发股息；第三，要求在每一财年结束后九十天内提交经审计的财务报告。在满足上述条件的前提下，我认为风险收益比对我们的投资组合而言是可以接受的。",
        pinyin: "Shì de, wǒ jiànyì yǒu tiáojiàn pīzhǔn. Nèibù xìnyòng píngjí wéi B zhèng jí, fǎnyìng zài jīchǔ qíngjǐng xià chángzhài nénglì chōngzú, dàn duì shōurù xiáhuá cúnzài xiāngdāng mǐngǎn xìng. Wǒ jiànyì fùjiā de tiáojiàn bāokuò: Dì yī, wǒ shàngshù tí jí de xiànjīn guījí jīzhì; dì èr, zài gànggǎn lǜ jiàng zhì èr diǎn wǔ bèi yǐ xià qián jìnzhǐ pāifā gǔxī; dì sān, yāoqiú zài měi yī cáinián jiéshù hòu jiǔshí tiān nèi tíjiāo jīng shěnjì de cáiwù bàogào. Zài mǎnzú shàngshù tiáojiàn de qiántí xià, wǒ rènwéi fēngxiǎn shōuyì bǐ duì wǒmen de tóuzī zǔhé ér yán shì kěyǐ jiēshòu de.",
        keyPhrases: [
          { chinese: "有条件批准", pinyin: "yǒu tiáojiàn pīzhǔn", english: "conditional approval" },
          { chinese: "偿债能力", pinyin: "chángzhài nénglì", english: "debt service capacity" },
          { chinese: "风险收益比", pinyin: "fēngxiǎn shōuyì bǐ", english: "risk-reward ratio" },
          { chinese: "经审计的财务报告", pinyin: "jīng shěnjì de cáiwù bàogào", english: "audited financial statements" },
        ],
      },
    ],
  },

  {
    id: 10,
    title: "Pitch Book Review",
    subtitle: "Defend your sell-side pitch book sections to the Managing Director",
    scenario: "You are a junior analyst at an investment bank who has prepared the financial analysis section of a sell-side pitch book. The MD is reviewing it the night before the client meeting and has several pointed questions.",
    userRole: "Junior Analyst",
    clientRole: "Managing Director",
    difficulty: "Analyst",
    tags: ["Valuation", "Capital Markets", "Strategy"],
    turns: [
      {
        speaker: "client",
        english: "Your football field valuation chart shows a very wide range. The client will ask why there is a ¥2 billion spread between the low and high. How do you explain this?",
        chinese: "你的足球场式估值图表显示区间非常宽泛。客户会问为何高低之间相差两亿元。你怎么解释？",
        pinyin: "Nǐ de zúqiú chǎng shì gūzhí tú biǎo xiǎnshì qūjiān fēicháng kuānfàn. Kèhù huì wèn wèihé gāo dī zhī jiān xiāngchà liǎng yì yuán. Nǐ zěnme jiěshì?",
      },
      {
        speaker: "user",
        english: "The wide range reflects genuine valuation uncertainty across four methodologies: DCF, trading comps, precedent transactions, and a leveraged buyout analysis. Each method captures a different value driver — the DCF reflects intrinsic value, comps reflect current market sentiment, precedents reflect what strategic and financial buyers have historically paid, and the LBO sets a floor based on private equity return thresholds. I would frame this to the client as a strength — it shows we have been thorough rather than backing into a single number.",
        chinese: "宽泛的区间反映了四种估值方法之间真实存在的不确定性：现金流折现、可比公司交易倍数、先例交易和杠杆收购分析。每种方法捕捉不同的价值驱动因素——现金流折现反映内在价值，可比公司倍数反映当前市场情绪，先例交易反映战略买家和财务投资者历史上的支付水平，而杠杆收购分析则基于私募股权回报门槛设定价值底部。我会将此作为优势向客户阐述——这表明我们分析严谨，而非仅凭单一数字作出判断。",
        pinyin: "Kuānfàn de qūjiān fǎnyìng le sì zhǒng gūzhí fāngfǎ zhī jiān zhēnshí cúnzài de bù quèdìngxìng: Xiànjīnliú zhéxiàn, kě bǐ gōngsī jiāoyì bèishù, xiānlì jiāoyì hé gànggǎn shōugòu fēnxī. Měi zhǒng fāngfǎ bǔzhuō bùtóng de jiàzhí qūdòng yīnsù——xiànjīnliú zhéxiàn fǎnyìng nèizài jiàzhí, kě bǐ gōngsī bèishù fǎnyìng dāngqián shìchǎng qíngxù, xiānlì jiāoyì fǎnyìng zhànlüè mǎijiā hé cáiwù tóuzīzhě lìshǐ shàng de zhīfù shuǐpíng, ér gànggǎn shōugòu fēnxī zé jīyú sīmù gǔquán huíbào ménkǎn shèdìng jiàzhí dǐbù. Wǒ huì jiāng cǐ zuòwéi yōushì xiàng kèhù chǎnshù——zhè biǎomíng wǒmen fēnxī yánjǐn, ér fēi jǐn píng dānyī shùzì zuòchū pànduàn.",
        keyPhrases: [
          { chinese: "足球场式估值", pinyin: "zúqiú chǎng shì gūzhí", english: "football field valuation chart" },
          { chinese: "价值驱动因素", pinyin: "jiàzhí qūdòng yīnsù", english: "value drivers" },
          { chinese: "市场情绪", pinyin: "shìchǎng qíngxù", english: "market sentiment" },
          { chinese: "回报门槛", pinyin: "huíbào ménkǎn", english: "return threshold / hurdle rate" },
        ],
      },
      {
        speaker: "client",
        english: "The client will also ask about timing. What is the optimal window to launch this process and why?",
        chinese: "客户还会问到时机问题。启动这一流程的最佳窗口期是何时？为什么？",
        pinyin: "Kèhù hái huì wèndào shíjī wèntí. Qǐdòng zhè yī liúchéng de zuìjiā chuāngkǒu qī shì héshí? Wèishéme?",
      },
      {
        speaker: "user",
        english: "I recommend launching in early Q2 for three reasons. First, the company will have just published strong Q1 results, which creates positive momentum and a clean trailing-twelve-months earnings figure for potential buyers to underwrite. Second, most strategic buyers close their budget cycles in Q1 and have capital available to allocate. Third, launching before the summer slowdown gives us a 14 to 16 week process that can close before year-end, which is important for the seller's tax planning.",
        chinese: "我建议在第二季度初启动，原因有三。第一，届时公司将刚发布强劲的第一季度业绩，既能制造积极势头，也能为潜在买家提供一份清晰的近十二个月盈利数据作为尽调基础。第二，大多数战略买家在第一季度完成预算周期，届时有可动用的资金。第三，在夏季淡季前启动可给我们留出十四至十六周的流程时间，能在年底前完成交割，这对卖方的税务规划至关重要。",
        pinyin: "Wǒ jiànyì zài dì èr jìdù chū qǐdòng, yuányīn yǒu sān. Dì yī, jièshí gōngsī jiāng gāng fābù qiáng jìn de dì yī jìdù yèjì, jì néng zhìzào jījí shìtóu, yě néng wèi qiánzài mǎijiā tígōng yī fèn qīngxī de jìn shíèr gè yuè yínglì shùjù zuòwéi jìn diào jīchǔ. Dì èr, dàduōshù zhànlüè mǎijiā zài dì yī jìdù wánchéng yùsuàn zhōuqī, jièshí yǒu kě dòng yòng de zījīn. Dì sān, zài xiàjì dànjì qián qǐdòng kě gěi wǒmen liú chū shísì zhì shíliù zhōu de liúchéng shíjiān, néng zài niándǐ qián wánchéng jiāogē, zhè duì màifāng de shuìwù guīhuà zhì guān zhòngyào.",
        keyPhrases: [
          { chinese: "窗口期", pinyin: "chuāngkǒu qī", english: "market window / timing window" },
          { chinese: "战略买家", pinyin: "zhànlüè mǎijiā", english: "strategic buyer" },
          { chinese: "税务规划", pinyin: "shuìwù guīhuà", english: "tax planning" },
          { chinese: "尽职调查", pinyin: "jìnzhí diàochá", english: "due diligence" },
        ],
      },
      {
        speaker: "client",
        english: "Last thing — the client asked us to include a section on how we plan to run a competitive process. Walk me through your recommended process structure.",
        chinese: "最后一点——客户要求我们加入一节，说明如何组织竞争性出售流程。请带我了解您推荐的流程结构。",
        pinyin: "Zuìhòu yī diǎn——kèhù yāoqiú wǒmen jiārù yī jié, shuōmíng rúhé zǔzhī jìngzhēng xìng chūshòu liúchéng. Qǐng dài wǒ liǎojiě nín tuījiàn de liúchéng jiégòu.",
      },
      {
        speaker: "user",
        english: "I recommend a two-round controlled auction. In round one, we send teasers to approximately 25 qualified parties — a mix of strategic buyers and financial sponsors — under strict confidentiality agreements. Interested parties submit non-binding indications of interest within three weeks. We then invite the top eight to ten parties into the data room and management presentations. Round two culminates in binding final bids, after which we negotiate exclusivity with the highest qualified bidder. This structure maximizes competitive tension while managing information flow and protecting the seller.",
        chinese: "我建议采用两轮竞价的受控拍卖流程。第一轮，在严格保密协议约束下，向约二十五家合格方发送项目简介——包括战略买家和财务投资人的组合。有意向方在三周内提交无约束力的兴趣函。随后，我们邀请排名前八至十的方进入数据室并安排管理层路演。第二轮以具约束力的最终报价作结，之后与综合条件最优的竞标方进入独家谈判。这一结构在有效管控信息流、保护卖方的同时，最大化竞争张力。",
        pinyin: "Wǒ jiànyì cǎiyòng liǎng lún jìngjià de shòu kòng pāimài liúchéng. Dì yī lún, zài yángé bǎomì xiéyì yuēshù xià, xiàng yuē èrshíwǔ jiā hégé fāng fāsòng xiàngmù jiǎnjiè——bāokuò zhànlüè mǎijiā hé cáiwù tóuzīrén de zǔhé. Yǒu yìxiàng fāng zài sān zhōu nèi tíjiāo wú yuēshù lì de xìngqù hán. Suíhòu, wǒmen yāoqǐng páimíng qián bā zhì shí de fāng jìnrù shùjù shì bìng ānpái guǎnlǐ céng lùyǎn. Dì èr lún yǐ jù yuēshù lì de zuìzhōng bàojià zuò jié, zhī hòu yǔ zōnghé tiáojiàn zuì yōu de jìngbiāo fāng jìnrù dújiā tánpàn. Zhè yī jiégòu zài yǒuxiào guǎnkòng xìnxī liú, bǎohù màifāng de tóngshí, zuìdà huà jìngzhēng zhānglì.",
        keyPhrases: [
          { chinese: "受控拍卖", pinyin: "shòu kòng pāimài", english: "controlled auction" },
          { chinese: "兴趣函", pinyin: "xìngqù hán", english: "indication of interest (IOI)" },
          { chinese: "数据室", pinyin: "shùjù shì", english: "data room" },
          { chinese: "独家谈判", pinyin: "dújiā tánpàn", english: "exclusive negotiation" },
        ],
      },
    ],
  },

  // ── Private Equity analyst scenarios ─────────────────────────────────────

  {
    id: 11,
    title: "Portfolio Company 100-Day Review",
    subtitle: "Review operational progress with a newly acquired portfolio company CEO",
    scenario: "You are a PE analyst who is the deal team member responsible for monitoring a recently acquired portfolio company. You are three months into the hold period and are meeting with the CEO to review progress against the 100-day plan.",
    userRole: "PE Analyst",
    clientRole: "Portfolio CEO",
    difficulty: "Analyst",
    tags: ["Private Equity", "Operations", "Strategy"],
    turns: [
      {
        speaker: "client",
        english: "We are 90 days in. From your perspective, which of the value creation initiatives are on track and which are falling behind?",
        chinese: "我们已经过了九十天。从您的角度来看，哪些价值创造举措进展顺利，哪些落后于计划？",
        pinyin: "Wǒmen yǐjīng guò le jiǔshí tiān. Cóng nín de jiǎodù lái kàn, nǎxiē jiàzhí chuàngzào jǔcuò jìnzhǎn shùnlì, nǎxiē luòhòu yú jìhuà?",
      },
      {
        speaker: "user",
        english: "On track: the ERP system upgrade is progressing on schedule with go-live planned for month five, and headcount in the back office has been reduced by 12 positions as planned. Behind schedule: the procurement renegotiation with our top five suppliers is running about six weeks behind because two suppliers requested more time for internal approvals. This delays roughly ¥15 million of our projected annual cost savings. I want to discuss whether we should escalate with those suppliers or accept the revised timeline.",
        chinese: "进展顺利的方面：ERP系统升级按计划推进，预计第五个月上线；后台人员已按计划裁减十二个岗位。落后于计划的方面：与前五大供应商的采购重新谈判滞后约六周，原因是两家供应商要求更多内部审批时间。这将使我们预计的约一千五百万元年度成本节省延迟兑现。我想就是否应向这两家供应商升级施压或接受修订后的时间表进行讨论。",
        pinyin: "Jìnzhǎn shùnlì de fāngmiàn: ERP xìtǒng shēngjí àn jìhuà tuījìn, yùjì dì wǔ gè yuè shàngxiàn; hòutái rényuán yǐ àn jìhuà cáijiǎn shíèr gè gǎngwèi. Luòhòu yú jìhuà de fāngmiàn: Yǔ qián wǔ dà gōngyìngshāng de cǎigòu chóngxīn tánpàn zhìhòu yuē liù zhōu, yuányīn shì liǎng jiā gōngyìngshāng yāoqiú gèng duō nèibù shěnpī shíjiān. Zhè jiāng shǐ wǒmen yùjì de yuē yīqiān wǔbǎi wàn yuán niándù chéngběn jiéshěng yánchí duìxiàn. Wǒ xiǎng jiù shìfǒu yīnggāi xiàng zhè liǎng jiā gōngyìngshāng shēngjí shīyā huò jiēshòu xiūdìng hòu de shíjiān biǎo jìnxíng tǎolùn.",
        keyPhrases: [
          { chinese: "百日计划", pinyin: "bǎi rì jìhuà", english: "100-day plan" },
          { chinese: "价值创造", pinyin: "jiàzhí chuàngzào", english: "value creation" },
          { chinese: "采购重新谈判", pinyin: "cǎigòu chóngxīn tánpàn", english: "procurement renegotiation" },
          { chinese: "成本节省", pinyin: "chéngběn jiéshěng", english: "cost savings" },
        ],
      },
      {
        speaker: "client",
        english: "On the revenue side — are we on track to hit the top-line growth targets we committed to in the investment case?",
        chinese: "在收入方面——我们是否有望达到投资案例中承诺的收入增长目标？",
        pinyin: "Zài shōurù fāngmiàn——wǒmen shìfǒu yǒuwàng dádào tóuzī àn lì zhōng chéngnuò de shōurù zēngzhǎng mùbiāo?",
      },
      {
        speaker: "user",
        english: "Revenue year-to-date is tracking approximately 4% below our investment case, mainly because the new sales team hires were delayed by two months. The pipeline, however, looks healthy — qualified opportunities are up 22% versus the same period last year, and our win rate has held at 34%. My view is that we will recover the shortfall in Q3 as the new hires ramp up. I want to flag this to the investment committee as a watch item but not yet as a concern requiring formal remediation.",
        chinese: "年初至今的收入较投资案例低约百分之四，主要原因是新销售团队招募延迟了两个月。但管线状况良好——合格商机同比增长百分之二十二，赢单率维持在百分之三十四。我认为随着新员工逐步上手，第三季度可以弥补这一缺口。我想将此作为一个关注事项向投资委员会标注，但目前尚不需要启动正式的整改程序。",
        pinyin: "Niánchū zhì jīn de shōurù jiào tóuzī àn lì dī yuē bǎifēnzhī sì, zhǔyào yuányīn shì xīn xiāoshòu tuánduì zhāomù yánchí le liǎng gè yuè. Dàn guǎnxiàn zhuàngkuàng liánghǎo——hégé shāngjī tóngbǐ zēngzhǎng bǎifēnzhī èrshíèr, yíng dān lǜ wéichí zài bǎifēnzhī sānshísì. Wǒ rènwéi suízhe xīn yuángōng zhúbù shàngshoǔ, dì sān jìdù kěyǐ mǐbǔ zhè yī quēkǒu. Wǒ xiǎng jiāng cǐ zuòwéi yīgè guānzhù shìxiàng xiàng tóuzī wěiyuánhuì biāozhù, dàn mùqián shàngwèi xūyào qǐdòng zhèngshì de zhěnggǎi chéngxù.",
        keyPhrases: [
          { chinese: "商机管线", pinyin: "shāngjī guǎnxiàn", english: "opportunity pipeline" },
          { chinese: "赢单率", pinyin: "yíng dān lǜ", english: "win rate" },
          { chinese: "关注事项", pinyin: "guānzhù shìxiàng", english: "watch item" },
          { chinese: "整改程序", pinyin: "zhěnggǎi chéngxù", english: "remediation process" },
        ],
      },
      {
        speaker: "client",
        english: "What should our priorities be for the next 90 days?",
        chinese: "接下来九十天我们的优先事项应该是什么？",
        pinyin: "Jiē xià lái jiǔshí tiān wǒmen de yōuxiān shìxiàng yīnggāi shì shénme?",
      },
      {
        speaker: "user",
        english: "I would recommend three priorities for the next 90 days. First, close the supplier negotiations within 30 days — I suggest we bring in our operations partner to co-negotiate and accelerate the process. Second, accelerate onboarding of the six remaining sales hires to unlock the pipeline. Third, complete the finance transformation workstream — specifically the management reporting upgrade — so that by day 180 we have real-time visibility into gross margin by product line, which is critical for the pricing decisions we need to make in Q4.",
        chinese: "我建议接下来九十天聚焦三个优先事项。第一，三十天内完成供应商谈判——建议引入我们的运营合伙人协同谈判以加快进度。第二，加速剩余六名销售人员的入职培训，以释放管线潜力。第三，完成财务转型工作流——特别是管理报告升级——确保在第一百八十天时能够实时查看各产品线的毛利率，这对我们第四季度的定价决策至关重要。",
        pinyin: "Wǒ jiànyì jiē xià lái jiǔshí tiān jùjiāo sān gè yōuxiān shìxiàng. Dì yī, sānshí tiān nèi wánchéng gōngyìngshāng tánpàn——jiànyì yǐnrù wǒmen de yùnyíng héhuǒrén xiétóng tánpàn yǐ jiākuài jìndù. Dì èr, jiāsù shèngyú liù míng xiāoshòu rényuán de rùzhí péixùn, yǐ shìfàng guǎnxiàn qiánlì. Dì sān, wánchéng cáiwù zhuǎnxíng gōngzuò liú——tèbié shì guǎnlǐ bàogào shēngjí——quèbǎo zài dì yī bǎi bāshí tiān shí nénggòu shíshí chákan gè chǎnpǐn xiàn de máolì lǜ, zhè duì wǒmen dì sì jìdù de dìngjiā juécè zhì guān zhòngyào.",
        keyPhrases: [
          { chinese: "运营合伙人", pinyin: "yùnyíng héhuǒrén", english: "operating partner" },
          { chinese: "入职培训", pinyin: "rùzhí péixùn", english: "onboarding" },
          { chinese: "管理报告", pinyin: "guǎnlǐ bàogào", english: "management reporting" },
          { chinese: "产品线毛利率", pinyin: "chǎnpǐn xiàn máolì lǜ", english: "gross margin by product line" },
        ],
      },
    ],
  },

  {
    id: 12,
    title: "LP Quarterly Update",
    subtitle: "Present portfolio performance to a limited partner on a quarterly call",
    scenario: "You are a PE fund analyst preparing for and running through key talking points on a quarterly update call with an institutional limited partner. The LP has invested in your flagship buyout fund and wants a candid update on performance.",
    userRole: "PE Analyst",
    clientRole: "Limited Partner",
    difficulty: "Wolf",
    tags: ["Private Equity", "Investor Relations", "Capital Markets"],
    turns: [
      {
        speaker: "client",
        english: "How is the fund performing overall? We have not received the formal Q2 report yet but wanted to get your read ahead of it.",
        chinese: "基金整体表现如何？我们还没收到正式的第二季度报告，但想提前听听您的看法。",
        pinyin: "Jījīn zhěngtǐ biǎoxiàn rúhé? Wǒmen hái méi shōudào zhèngshì de dì èr jìdù bàogào, dàn xiǎng tíqián tīng tīng nín de kànfǎ.",
      },
      {
        speaker: "user",
        english: "At the fund level, we are tracking at a gross IRR of 24% and a gross MOIC of 1.9 times on invested capital as of June 30th. On a net basis, after fees and carry, the net IRR is approximately 18% and the net MOIC is 1.7 times. We remain ahead of our vintage year peer median and above the 15% net IRR hurdle. Three of our six portfolio companies are performing above their investment case; two are tracking in line; and one — Tianjin Biopharma — is a watch item that I want to discuss separately.",
        chinese: "截至六月三十日，基金层面的总体内部收益率为百分之二十四，已投资本的总回报倍数为一点九倍。扣除管理费和附带权益后，净内部收益率约为百分之十八，净回报倍数为一点七倍。我们仍然领先于同年份基金的同行中位数，并超过百分之十五的净内部收益率门槛。六家被投企业中，三家表现超过投资预期，两家基本符合预期，一家——天津生物制药——是一个需要我们单独讨论的关注事项。",
        pinyin: "Jié zhì liù yuè sānshí rì, jījīn céngmiàn de zǒngtǐ nèibù shōuyì lǜ wéi bǎifēnzhī èrshísì, yǐ tóuzī zīběn de zǒng huíbào bèishù wéi yī diǎn jiǔ bèi. Kòuchú guǎnlǐ fèi hé fùdài quányì hòu, jìng nèibù shōuyì lǜ yuē wéi bǎifēnzhī shíbā, jìng huíbào bèishù wéi yī diǎn qī bèi. Wǒmen réngrán lǐngxiān yú tóng niánfèn jījīn de tóngháng zhōngwèi shù, bìng chāoguò bǎifēnzhī shíwǔ de jìng nèibù shōuyì lǜ ménkǎn. Liù jiā bèi tóu qǐyè zhōng, sān jiā biǎoxiàn chāoguò tóuzī yùqī, liǎng jiā jīběn fúhé yùqī, yī jiā——tiānjīn shēngwù zhìyào——shì yīgè xūyào wǒmen dāndú tǎolùn de guānzhù shìxiàng.",
        keyPhrases: [
          { chinese: "内部收益率", pinyin: "nèibù shōuyì lǜ", english: "internal rate of return (IRR)" },
          { chinese: "附带权益", pinyin: "fùdài quányì", english: "carried interest (carry)" },
          { chinese: "同年份基金", pinyin: "tóng niánfèn jījīn", english: "vintage year peers" },
          { chinese: "被投企业", pinyin: "bèi tóu qǐyè", english: "portfolio companies" },
        ],
      },
      {
        speaker: "client",
        english: "Tell me more about the watch item. What is the situation with Tianjin Biopharma?",
        chinese: "请详细说明关注事项。天津生物制药的情况如何？",
        pinyin: "Qǐng xiángxì shuōmíng guānzhù shìxiàng. Tiānjīn shēngwù zhìyào de qíngkuàng rúhé?",
      },
      {
        speaker: "user",
        english: "Tianjin Biopharma is facing two headwinds. First, their lead drug candidate did not receive NMPA approval in the first submission — they are preparing a resubmission with additional clinical data for Q4. Second, revenue from the legacy generics business is declining faster than anticipated due to centralized procurement pricing pressure. The current fair value mark is approximately 0.9 times cost, reflecting a modest write-down. Our base case assumes the resubmission succeeds and the company returns to growth in 2026. If the resubmission fails, we would explore strategic alternatives including a trade sale.",
        chinese: "天津生物制药正面临两大逆风。第一，其主力候选药物未能在首次申报中获得国家药品监督管理局批准——他们正准备补充临床数据，在第四季度重新申报。第二，由于集采定价压力，传统仿制药业务收入下滑速度快于预期。当前公允价值约为成本的零点九倍，反映了小幅减值。我们的基础情景假设重新申报成功，公司于二零二六年恢复增长。若重新申报失败，我们将探讨包括出售给战略买家在内的替代方案。",
        pinyin: "Tiānjīn shēngwù zhìyào zhèng miànlín liǎng dà nìfēng. Dì yī, qí zhǔlì hòuxuǎn yàowù wèi néng zài shǒucì shēnbào zhōng huòdé guójiā yàopǐn jiāndū guǎnlǐ jú pīzhǔn——tāmen zhèng zhǔnbèi bǔchōng línchuáng shùjù, zài dì sì jìdù chóngxīn shēnbào. Dì èr, yóuyú jí cǎi dìngjià yālì, chuántǒng fǎngzhìyào yèwù shōurù xiáhuá sùdù kuài yú yùqī. Dāngqián gōngyǔn jiàzhí yuē wéi chéngběn de líng diǎn jiǔ bèi, fǎnyìng le xiǎofú jiǎnzhí. Wǒmen de jīchǔ qíngjǐng jiǎshè chóngxīn shēnbào chénggōng, gōngsī yú èr líng èr liù nián huīfù zēngzhǎng. Ruò chóngxīn shēnbào shībài, wǒmen jiāng tàntǎo bāokuò chūshòu gěi zhànlüè mǎijiā zài nèi de tìdài fāng'àn.",
        keyPhrases: [
          { chinese: "集采定价", pinyin: "jí cǎi dìngjià", english: "centralized procurement pricing" },
          { chinese: "公允价值", pinyin: "gōngyǔn jiàzhí", english: "fair value mark" },
          { chinese: "减值", pinyin: "jiǎnzhí", english: "write-down / impairment" },
          { chinese: "战略替代方案", pinyin: "zhànlüè tìdài fāng'àn", english: "strategic alternatives" },
        ],
      },
      {
        speaker: "client",
        english: "When should we expect distributions from the fund, and how are you thinking about the exit pipeline?",
        chinese: "我们何时可以期待基金分配，您如何考虑退出管线？",
        pinyin: "Wǒmen héshí kěyǐ qīdài jījīn fēnpèi, nín rúhé kǎolǜ tuìchū guǎnxiàn?",
      },
      {
        speaker: "user",
        english: "We are targeting our first exit in H1 next year. Chengdu Logistics is the most mature asset in the portfolio — it is in year four of a planned five-year hold, EBITDA has grown 40% since entry, and we have engaged two investment banks to run a dual-track process exploring both a strategic sale and a potential IPO. Based on current market conditions and buyer appetite, we expect proceeds to generate a gross MOIC of approximately 3.2 times for that asset, which will allow us to return meaningful capital to LPs and increase our DPI toward our target of 0.8 times by end of year.",
        chinese: "我们的目标是在明年上半年完成首次退出。成都物流是投资组合中最成熟的资产——目前处于计划五年持有期的第四年，自入股以来息税折旧摊销前利润已增长百分之四十，我们已委托两家投行同步推进战略出售和潜在首次公开募股的双轨流程。基于当前市场状况和买方意愿，我们预计该资产的退出总回报倍数约为三点二倍，这将使我们能够向有限合伙人返还可观资本，并将已分配至已付资本比率推进至年底目标零点八倍。",
        pinyin: "Wǒmen de mùbiāo shì zài míngnián shàng bànnián wánchéng shǒucì tuìchū. Chéngdū wùliú shì tóuzī zǔhé zhōng zuì chéngshú de zīchǎn——mùqián chǔyú jìhuà wǔ nián chíyǒuqī de dì sì nián, zì rù gǔ yǐlái xī shuì zhéjiù tānxiāo qián lìrùn yǐ zēngzhǎng bǎifēnzhī sìshí, wǒmen yǐ wěituō liǎng jiā tóuhàng tóngbù tuījìn zhànlüè chūshòu hé qiánzài shǒucì gōngkāi mùgǔ de shuāng guǐ liúchéng. Jīyú dāngqián shìchǎng zhuàngkuàng hé mǎifāng yìyuàn, wǒmen yùjì gāi zīchǎn de tuìchū zǒng huíbào bèishù yuē wéi sān diǎn èr bèi, zhè jiāng shǐ wǒmen nénggòu xiàng yǒuxiàn héhuǒrén fǎnhuán kěguān zīběn, bìng jiāng yǐ fēnpèi zhì yǐ fù zīběn bǐlǜ tuījìn zhì niándǐ mùbiāo líng diǎn bā bèi.",
        keyPhrases: [
          { chinese: "双轨流程", pinyin: "shuāng guǐ liúchéng", english: "dual-track process" },
          { chinese: "首次公开募股", pinyin: "shǒucì gōngkāi mùgǔ", english: "IPO" },
          { chinese: "已分配至已付资本", pinyin: "yǐ fēnpèi zhì yǐ fù zīběn", english: "distributions to paid-in capital (DPI)" },
          { chinese: "有限合伙人", pinyin: "yǒuxiàn héhuǒrén", english: "limited partner (LP)" },
        ],
      },
    ],
  },

  {
    id: 13,
    title: "Debt Refinancing Negotiation",
    subtitle: "Discuss a portfolio company's refinancing with its CFO and lead banker",
    scenario: "You are a PE analyst helping your portfolio company refinance its term loan B before a looming maturity. You are on a call with the portfolio company CFO and a credit banker exploring structure, pricing, and timing options.",
    userRole: "PE Analyst",
    clientRole: "Portfolio CFO",
    difficulty: "Analyst",
    tags: ["Private Equity", "Debt", "Capital Markets"],
    turns: [
      {
        speaker: "client",
        english: "The current loan matures in 14 months. Should we refinance now or wait until next year when rates might be lower?",
        chinese: "当前贷款将在十四个月后到期。我们应该现在再融资，还是等到明年利率可能下降时？",
        pinyin: "Dāngqián dàikuǎn jiāng zài shísì gè yuè hòu dàoqī. Wǒmen yīnggāi xiànzài zài róngzī, háishi děng dào míngnián lìlǜ kěnéng xiàjiàng shí?",
      },
      {
        speaker: "user",
        english: "I recommend refinancing now rather than waiting. There are three reasons. First, we are inside the 12-month window where lenders start pricing in refinancing risk, which could tighten our options. Second, current credit markets are benign — investment-grade spreads are near three-year lows and leveraged loan demand is strong. Third, the company's EBITDA has grown 30% since the original deal, which means we can now negotiate materially better terms: we estimate we can reduce the all-in interest rate by approximately 75 to 100 basis points and potentially upsize the facility by ¥200 million to fund the bolt-on we are evaluating.",
        chinese: "我建议现在再融资，而非等待。原因有三。第一，我们已进入十二个月窗口期，贷款方开始计入再融资风险定价，这可能压缩我们的选项。第二，当前信贷市场环境温和——投资级利差接近三年低点，杠杆贷款需求旺盛。第三，公司的息税折旧摊销前利润自原始交割以来已增长百分之三十，意味着我们现在可以谈判到明显更优惠的条款：我们估计可将综合利率降低约七十五至一百个基点，并有可能将额度增加两亿元，用于我们正在评估的补强型收购。",
        pinyin: "Wǒ jiànyì xiànzài zài róngzī, ér fēi děngdài. Yuányīn yǒu sān. Dì yī, wǒmen yǐ jìnrù shíèr gè yuè chuāngkǒu qī, dàikuǎn fāng kāishǐ jì rù zài róngzī fēngxiǎn dìngjià, zhè kěnéng yāsuō wǒmen de xuǎnxiàng. Dì èr, dāngqián xìndài shìchǎng huánjìng wēnhé——tóuzī jí lìchā jiējìn sān nián dīdiǎn, gànggǎn dàikuǎn xūqiú wàngshèng. Dì sān, gōngsī de xī shuì zhéjiù tānxiāo qián lìrùn zì yuánshǐ jiāogē yǐlái yǐ zēngzhǎng bǎifēnzhī sānshí, yìwèizhe wǒmen xiànzài kěyǐ tánpàn dào míngxiǎn gèng yōuhuì de tiáokuǎn: Wǒmen gūjì kě jiāng zōnghé lìlǜ jiàngdī yuē qīshíwǔ zhì yībǎi gè jī diǎn, bìng yǒu kěnéng jiāng édù zēngjiā liǎng yì yuán, yòng yú wǒmen zhèngzài pínggū de bǔqiáng xíng shōugòu.",
        keyPhrases: [
          { chinese: "再融资", pinyin: "zài róngzī", english: "refinancing" },
          { chinese: "综合利率", pinyin: "zōnghé lìlǜ", english: "all-in interest rate" },
          { chinese: "杠杆贷款", pinyin: "gànggǎn dàikuǎn", english: "leveraged loan" },
          { chinese: "信贷利差", pinyin: "xìndài lìchā", english: "credit spread" },
        ],
      },
      {
        speaker: "client",
        english: "What structure do you recommend — a term loan B or a bond? And who should we approach first?",
        chinese: "您推荐什么结构——B类定期贷款还是债券？我们应该先接触谁？",
        pinyin: "Nín tuījiàn shénme jiégòu——B lèi dìngqī dàikuǎn háishi zhàiquàn? Wǒmen yīnggāi xiān jiēchù shuí?",
      },
      {
        speaker: "user",
        english: "Given the company's size — roughly ¥800 million in revenue — and the relatively modest deal size, I recommend a Term Loan B rather than a bond. The TLB market allows for more flexible prepayment and the minimum deal size for a high-yield bond would require us to upsize beyond what we need. For lender selection, I suggest approaching three to four relationship banks simultaneously: the existing lead bank to retain continuity, one large Chinese state-owned bank for pricing tension, and one foreign bank with strong leveraged finance capabilities. This gives us competitive tension without running a broad syndication that could leak information.",
        chinese: "考虑到公司规模——收入约八亿元——和相对适度的交易规模，我建议采用B类定期贷款而非债券。B类定期贷款市场允许更灵活的提前还款，而高收益债券的最低发行规模将迫使我们提高超出实际需求的借款额度。在贷款方选择上，我建议同步接触三至四家关系银行：现有主承贷行以保持延续性、一家大型中国国有银行以制造定价张力，以及一家杠杆融资能力强的外资银行。这样既能形成竞争张力，又不必开展可能导致信息外泄的大规模银团。",
        pinyin: "Kǎolǜ dào gōngsī guīmó——shōurù yuē bā yì yuán——hé xiàngduì shìdù de jiāoyì guīmó, wǒ jiànyì cǎiyòng B lèi dìngqī dàikuǎn ér fēi zhàiquàn. B lèi dìngqī dàikuǎn shìchǎng yǔnxǔ gèng línghuo de tíqián huánkuǎn, ér gāo shōuyì zhàiquàn de zuìdī fāxíng guīmó jiāng pòshǐ wǒmen tígāo chāochū shíjì xūqiú de jièkuǎn édù. Zài dàikuǎn fāng xuǎnzé shàng, wǒ jiànyì tóngbù jiēchù sān zhì sì jiā guānxi yínháng: Xiànyǒu zhǔchéng dàiháng yǐ bǎochí yánxù xìng, yī jiā dàxíng zhōngguó guóyǒu yínháng yǐ zhìzào dìngjià zhānglì, yǐjí yī jiā gànggǎn róngzī nénglì qiáng de wài zī yínháng. Zhèyàng jì néng xíngchéng jìngzhēng zhānglì, yòu bù bìxū kāizhǎn kěnéng dǎozhì xìnxī wài xiè de dàguīmó yíntuán.",
        keyPhrases: [
          { chinese: "B类定期贷款", pinyin: "B lèi dìngqī dàikuǎn", english: "Term Loan B (TLB)" },
          { chinese: "高收益债券", pinyin: "gāo shōuyì zhàiquàn", english: "high-yield bond" },
          { chinese: "提前还款", pinyin: "tíqián huánkuǎn", english: "prepayment" },
          { chinese: "银团", pinyin: "yíntuán", english: "syndication" },
        ],
      },
      {
        speaker: "client",
        english: "What covenants and terms should we push for given our improved credit profile?",
        chinese: "鉴于我们改善后的信用状况，我们应该争取哪些契约条款？",
        pinyin: "Jiàn yú wǒmen gǎishàn hòu de xìnyòng zhuàngkuàng, wǒmen yīnggāi zhēngqǔ nǎxiē qìyuē tiáokuǎn?",
      },
      {
        speaker: "user",
        english: "Given the 30% EBITDA growth since the original deal, we are in a strong position to negotiate. I would push for four things: first, a covenant-lite structure with only a springing leverage covenant triggered at 40% utilization — this gives maximum operational flexibility. Second, a 50 basis point reduction in the margin grid to reflect our improved credit quality. Third, removal of the existing dividend blocker, replaced by a more permissive restricted payments basket tied to leverage. Fourth, 12 months of soft call protection rather than the current 18 months, which will give us the option to reprice the loan sooner if market conditions improve further.",
        chinese: "鉴于自原始交割以来息税折旧摊销前利润增长了百分之三十，我们处于有利谈判地位。我会争取四点：第一，采用轻契约结构，仅保留一项弹性触发的杠杆契约，在提款比例达到百分之四十时触发——这提供了最大的运营灵活性。第二，利率网格下调五十个基点，以反映我们改善后的信用质量。第三，取消现有的股息限制条款，代之以与杠杆率挂钩的更宽松的受限支付篮。第四，将软锁定保护期从现有十八个月缩短至十二个月，使我们在市场条件进一步改善时能更快选择重新定价。",
        pinyin: "Jiàn yú zì yuánshǐ jiāogē yǐlái xī shuì zhéjiù tānxiāo qián lìrùn zēngzhǎng le bǎifēnzhī sānshí, wǒmen chǔyú yǒulì tánpàn dìwèi. Wǒ huì zhēngqǔ sì diǎn: Dì yī, cǎiyòng qīng qìyuē jiégòu, jǐn bǎoliú yī xiàng tánxìng chùfā de gànggǎn qìyuē, zài tí kuǎn bǐlì dádào bǎifēnzhī sìshí shí chùfā——zhè tígōng le zuìdà de yùnyíng línghuo xìng. Dì èr, lìlǜ wǎng gé xiàtiáo wǔshí gè jī diǎn, yǐ fǎnyìng wǒmen gǎishàn hòu de xìnyòng zhìliàng. Dì sān, qǔxiāo xiànyǒu de gǔxī xiànzhì tiáokuǎn, dài zhī yǐ yǔ gànggǎn lǜ guàgōu de gèng kuānsōng de shòuxiàn zhīfù lán. Dì sì, jiāng ruǎn suǒdìng bǎohù qī cóng xiànyǒu shíbā gè yuè suōduǎn zhì shíèr gè yuè, shǐ wǒmen zài shìchǎng tiáojiàn jìnyībù gǎishàn shí néng gèng kuài xuǎnzé chóngxīn dìngjià.",
        keyPhrases: [
          { chinese: "轻契约结构", pinyin: "qīng qìyuē jiégòu", english: "covenant-lite structure" },
          { chinese: "利率网格", pinyin: "lìlǜ wǎng gé", english: "margin grid / pricing grid" },
          { chinese: "受限支付篮", pinyin: "shòuxiàn zhīfù lán", english: "restricted payments basket" },
          { chinese: "软锁定保护", pinyin: "ruǎn suǒdìng bǎohù", english: "soft call protection" },
        ],
      },
    ],
  },

  {
    id: 14,
    title: "Exit Process Kick-Off",
    subtitle: "Align with portfolio company management on exit preparation and timeline",
    scenario: "You are a PE analyst preparing a portfolio company for a sale process beginning in six months. You are meeting with the CEO and CFO to set expectations, align on the equity story, and discuss what needs to be done to prepare the business for buyer scrutiny.",
    userRole: "PE Analyst",
    clientRole: "Portfolio CEO",
    difficulty: "Wolf",
    tags: ["Private Equity", "Strategy", "Investor Relations"],
    turns: [
      {
        speaker: "client",
        english: "We are six months out from launch. What do we need to do to be ready for a sale process?",
        chinese: "距离启动流程还有六个月。我们需要做什么才能为出售流程做好准备？",
        pinyin: "Jù lí qǐdòng liúchéng hái yǒu liù gè yuè. Wǒmen xūyào zuò shénme cái néng wèi chūshòu liúchéng zuò hǎo zhǔnbèi?",
      },
      {
        speaker: "user",
        english: "I would organize the preparation work into four workstreams. First, financial quality of earnings — we need a third-party QofE report that normalizes EBITDA for non-recurring items and validates the adjustments a buyer will scrutinize. Second, equity story — we need to crystallize a compelling narrative around the growth drivers, addressable market, and competitive positioning, supported by a solid three-year financial projection. Third, management team — we need to ensure key people are under retention agreements before the process begins. Fourth, data room preparation — the virtual data room should be 80% populated before any buyer receives a confidential information memorandum.",
        chinese: "我会将准备工作分为四个工作流。第一，财务质量报告——我们需要一份第三方盈利质量报告，对非经常性项目进行正常化调整后的息税折旧摊销前利润，并验证买家将重点审查的调整项。第二，股权故事——我们需要围绕增长驱动因素、可寻址市场和竞争定位构建有说服力的叙事，并以扎实的三年财务预测加以支撑。第三，管理团队——在流程启动前，必须确保关键人员已签署留任协议。第四，数据室准备——在任何买家收到保密信息备忘录之前，虚拟数据室应完成百分之八十的资料填充。",
        pinyin: "Wǒ huì jiāng zhǔnbèi gōngzuò fēnwéi sì gè gōngzuò liú. Dì yī, cáiwù zhìliàng bàogào——wǒmen xūyào yī fèn dì sān fāng yínglì zhìliàng bàogào, duì fēi jīngcháng xìng xiàngmù jìnxíng zhèngcháng huà tiáozhěng hòu de xī shuì zhéjiù tānxiāo qián lìrùn, bìng yànzhèng mǎijiā jiāng zhòngdiǎn shěnchá de tiáozhěng xiàng. Dì èr, gǔquán gùshì——wǒmen xūyào wéirào zēngzhǎng qūdòng yīnsù, kě xúnzhǐ shìchǎng hé jìngzhēng dìngwèi gòujiàn yǒu shuōfú lì de xùshì, bìng yǐ zhāshí de sān nián cáiwù yùcè jiāyǐ zhīchēng. Dì sān, guǎnlǐ tuánduì——zài liúchéng qǐdòng qián, bìxū quèbǎo guānjiàn rényuán yǐ qiāndìng liúrèn xiéyì. Dì sì, shùjù shì zhǔnbèi——zài rènhé mǎijiā shōudào bǎomì xìnxī bèiwàng lù zhīqián, xūnǐ shùjù shì yīnggāi wánchéng bǎifēnzhī bāshí de zīliào tián chōng.",
        keyPhrases: [
          { chinese: "盈利质量报告", pinyin: "yínglì zhìliàng bàogào", english: "quality of earnings (QofE) report" },
          { chinese: "正常化调整", pinyin: "zhèngcháng huà tiáozhěng", english: "normalization adjustments" },
          { chinese: "股权故事", pinyin: "gǔquán gùshì", english: "equity story" },
          { chinese: "保密信息备忘录", pinyin: "bǎomì xìnxī bèiwàng lù", english: "confidential information memorandum (CIM)" },
        ],
      },
      {
        speaker: "client",
        english: "How should we frame the company's growth story? We have strong historical results but the forward visibility is harder to articulate.",
        chinese: "我们应该如何阐述公司的增长故事？我们有强劲的历史业绩，但前瞻性展望较难表达清楚。",
        pinyin: "Wǒmen yīnggāi rúhé chǎnshù gōngsī de zēngzhǎng gùshì? Wǒmen yǒu qiáng jìn de lìshǐ yèjì, dàn qiánzhān xìng zhǎnwàng jiào nán biǎodá qīngchǔ.",
      },
      {
        speaker: "user",
        english: "The key is to anchor the forward story in what you can prove, not what you are projecting. I would structure the narrative in three layers. First, the proven track record — show the 35% EBITDA CAGR over four years with clear attribution to specific initiatives. Second, the visible pipeline — quantify the revenue under contract or near-term in-flight opportunities that give buyers confidence in year-one results. Third, the white space — describe the addressable expansion opportunities in a way that is credible and backed by market data rather than aspirational. Strategic buyers will apply their own projections; what they need from you is confidence in the quality of the core business.",
        chinese: "关键在于将前瞻性叙事建立在可以证明的事实上，而非预测数字。我建议将叙事分为三个层次。第一，经证实的历史业绩——展示四年来百分之三十五的息税折旧摊销前利润复合年均增长率，并对具体举措进行清晰的归因分析。第二，可见的管线——量化已签约收入或近期确定性较高的商机，让买家对第一年的业绩结果产生信心。第三，白地机会——以可信且有市场数据支撑的方式描述可寻址扩张机会，而非流于愿景描述。战略买家会自行建立预测；他们需要你给予的是对核心业务质量的信心。",
        pinyin: "Guānjiàn zài yú jiāng qiánzhān xìng xùshì jiànlì zài kěyǐ zhèngmíng de shìshí shàng, ér fēi yùcè shùzì. Wǒ jiànyì jiāng xùshì fēnwéi sān gè céngcì. Dì yī, jīng zhèngshí de lìshǐ yèjì——zhǎnshì sì nián lái bǎifēnzhī sānshíwǔ de xī shuì zhéjiù tānxiāo qián lìrùn fùhé niánjūn zēngzhǎng lǜ, bìng duì jùtǐ jǔcuò jìnxíng qīngxī de guīyīn fēnxī. Dì èr, kějiàn de guǎnxiàn——liànghuà yǐ qiānyuē shōurù huò jìn qī quèdìng xìng jiào gāo de shāngjī, ràng mǎijiā duì dì yī nián de yèjì jiéguǒ chǎnshēng xìnxīn. Dì sān, báidì jīhuì——yǐ kěxìn qiě yǒu shìchǎng shùjù zhīchēng de fāngshì miáoshù kě xúnzhǐ kuòzhāng jīhuì, ér fēi liú yú yuànjǐng miáoshù. Zhànlüè mǎijiā huì zìxíng jiànlì yùcè; tāmen xūyào nǐ gěiyǔ de shì duì héxīn yèwù zhìliàng de xìnxīn.",
        keyPhrases: [
          { chinese: "复合年均增长率", pinyin: "fùhé niánjūn zēngzhǎng lǜ", english: "compound annual growth rate (CAGR)" },
          { chinese: "可寻址市场", pinyin: "kě xúnzhǐ shìchǎng", english: "addressable market" },
          { chinese: "归因分析", pinyin: "guīyīn fēnxī", english: "attribution analysis" },
          { chinese: "核心业务质量", pinyin: "héxīn yèwù zhìliàng", english: "quality of the core business" },
        ],
      },
      {
        speaker: "client",
        english: "What is the realistic valuation range we should anchor on, and how should we respond if buyers come in below that range?",
        chinese: "我们应该锚定的现实估值区间是多少？如果买家出价低于该区间，我们应该如何应对？",
        pinyin: "Wǒmen yīnggāi máodìng de xiànshí gūzhí qūjiān shì duōshao? Rúguǒ mǎijiā chū jià dīyú gāi qūjiān, wǒmen yīnggāi rúhé yìngduì?",
      },
      {
        speaker: "user",
        english: "Based on our valuation analysis, the realistic range is 11 to 13 times EBITDA, implying an enterprise value of ¥5.5 to ¥6.5 billion. We would anchor the process at 12 times in our CIM to set expectations, but would accept 11 times for the right buyer with clean structure and no price chipping. If buyers come in below 10.5 times, I would recommend pausing the process rather than accepting a low-ball offer, because the assets will be worth more in 12 to 18 months as the revenue trajectory becomes clearer. Walking away credibly is also a powerful negotiating signal — it shows we are not forced sellers.",
        chinese: "基于我们的估值分析，现实区间为息税折旧摊销前利润的十一至十三倍，对应企业价值五十五亿至六十五亿元。我们会在保密信息备忘录中以十二倍为锚点设定预期，但对于结构清晰、无价格砍价的合适买家，可以接受十一倍。如果买家出价低于十点五倍，我建议暂停流程，而非接受低价要约，因为随着收入轨迹更加清晰，资产在十二至十八个月后价值将会更高。有信服力地退出谈判本身也是一个强有力的信号——它表明我们并非被迫出售方。",
        pinyin: "Jīyú wǒmen de gūzhí fēnxī, xiànshí qūjiān wéi xī shuì zhéjiù tānxiāo qián lìrùn de shíyī zhì shísān bèi, duìyīng qǐyè jiàzhí wǔshíwǔ yì zhì liùshíwǔ yì yuán. Wǒmen huì zài bǎomì xìnxī bèiwàng lù zhōng yǐ shíèr bèi wéi máodìng shèdìng yùqī, dàn duìyú jiégòu qīngxī, wú jiàgé kǎn jià de héshì mǎijiā, kěyǐ jiēshòu shíyī bèi. Rúguǒ mǎijiā chū jià dīyú shí diǎn wǔ bèi, wǒ jiànyì zàntíng liúchéng, ér fēi jiēshòu dī jià yāoyào, yīnwèi suízhe shōurù guǐjī gèngjiā qīngxī, zīchǎn zài shíèr zhì shíbā gè yuè hòu jiàzhí jiāng huì gèng gāo. Yǒu xìnfú lì de tuìchū tánpàn běnshēn yě shì yīgè qiángyǒulì de xìnhào——tā biǎomíng wǒmen bìng fēi bèipò chūshòu fāng.",
        keyPhrases: [
          { chinese: "锚点", pinyin: "máodiǎn", english: "anchor point / price anchor" },
          { chinese: "价格砍价", pinyin: "jiàgé kǎn jià", english: "price chipping" },
          { chinese: "被迫出售方", pinyin: "bèipò chūshòu fāng", english: "forced seller" },
          { chinese: "低价要约", pinyin: "dī jià yāoyào", english: "low-ball offer" },
        ],
      },
    ],
  },
  {
    id: 15,
    title: "Term Sheet to Signing",
    subtitle: "Defend valuation, negotiate exclusivity, and close the deal",
    scenario: "You are the buy-side M&A lead at a Hong Kong PE fund pursuing a Chinese consumer brand acquisition at ~¥8 billion enterprise value (12x EBITDA). The seller's banker has arranged a final negotiation call. The seller wants 12.5x; your model supports 12x. You need to hold your price, lock in exclusivity, and guide the deal to signing today.",
    userRole: "Buy-Side M&A Lead",
    clientRole: "Seller's Investment Banker",
    difficulty: "Wolf",
    tags: ["M&A", "Deal Closing", "Negotiation", "Valuation"],
    turns: [
      {
        speaker: "client",
        english: "Our client has reviewed your preliminary offer. They believe the proposed 12x EBITDA multiple doesn't fully reflect the brand's premium positioning and the pipeline of new store openings over the next 18 months. They're asking whether there's room to move towards 12.5 times.",
        chinese: "我方客户已审阅了贵方的初步报价。他们认为拟议的十二倍息税折旧摊销前利润倍数未能充分体现品牌的高端定位以及未来十八个月新店开业管线的价值。他们希望了解贵方是否有向十二点五倍靠拢的空间。",
        pinyin: "Wǒfāng kèhù yǐ shěnyuè le guìfāng de chūbù bàojià. Tāmen rènwéi nǐyì de shíèr bèi xī shuì zhéjiù tānxiāo qián lìrùn bèishù wèinéng chōngfèn tǐxiàn pǐnpái de gāoduān dìngwèi yǐjí wèilái shíbā gè yuè xīn diàn kāiyè guǎnxiàn de jiàzhí. Tāmen xīwàng liǎojiě guìfāng shìfǒu yǒu xiàng shíèr diǎn wǔ bèi kàojìn de kōngjiān.",
      },
      {
        speaker: "user",
        english: "I understand the seller's view, and we do see significant value in the brand. However, our model applies the 12x multiple to a normalized EBITDA that already incorporates the new store contribution on a risk-adjusted basis. Grossing up for an unrealized pipeline means paying for execution risk we would be bearing. Our 12x offer is our final number — we are not in a position to move to 12.5x. What we can offer instead is certainty of close: a 30-day exclusivity window, a clean structure with no MAC clause, and committed financing ready to deploy.",
        chinese: "我理解卖方的立场，我们确实看好这个品牌的价值。但我方模型以风险调整方式已将新店贡献纳入正常化息税折旧摊销前利润。若将未实现管线全额计入，则意味着买方为本应由自身承担的执行风险溢价支付。我方的十二倍报价是最终报价——我们没有空间上调至十二点五倍。我们能提供的是交易确定性：三十天独家期、无重大不利变化条款的清晰结构，以及随时可以落地的融资方案。",
        pinyin: "Wǒ lǐjiě màifāng de lìchǎng, wǒmen quèshí kàn hǎo zhège pǐnpái de jiàzhí. Dàn wǒfāng móxíng yǐ yǐ fēngxiǎn tiáozhěng fāngshì jiāng xīn diàn gòngxiàn nàrù zhèngcháng huà xī shuì zhéjiù tānxiāo qián lìrùn. Ruò jiāng wèi shíxiàn guǎnxiàn quán'é jìrù, zé yìwèi zhe mǎifāng wèi běnyīng yóu zìshēn chéngdān de zhíxíng fēngxiǎn yìjià zhīfù. Wǒfāng de shíèr bèi bàojià shì zuìzhōng bàojià——wǒmen méiyǒu kōngjiān shàngtiáo zhì shíèr diǎn wǔ bèi. Wǒmen néng tígōng de shì jiāoyì quèdìng xìng: sānshí tiān dújiā qī, wú zhòngdà bùlì biànhuà tiáokuǎn de qīngxī jiégòu, yǐjí suíshí kěyǐ luòdì de róngzī fāng'àn.",
        keyPhrases: [
          { chinese: "正常化息税折旧摊销前利润", pinyin: "zhèngcháng huà xī shuì zhéjiù tānxiāo qián lìrùn", english: "Normalized EBITDA" },
          { chinese: "执行风险", pinyin: "zhíxíng fēngxiǎn", english: "Execution risk" },
          { chinese: "最终报价", pinyin: "zuìzhōng bàojià", english: "Final offer" },
          { chinese: "重大不利变化条款", pinyin: "zhòngdà bùlì biànhuà tiáokuǎn", english: "MAC clause (material adverse change)" },
        ],
      },
      {
        speaker: "client",
        english: "That's helpful. If 12x is your final number, our client would need a 45-day exclusivity window to complete their internal process and secure board approval. Can you commit to that timeline?",
        chinese: "这很有帮助。如果十二倍是贵方的最终价格，我方客户需要四十五天独家期以完成内部流程并获得董事会批准。贵方是否能承诺这一时间安排？",
        pinyin: "Zhè hěn yǒu bāngzhù. Rúguǒ shíèr bèi shì guìfāng de zuìzhōng jiàgé, wǒfāng kèhù xūyào sìshíwǔ tiān dújiā qī yǐ wánchéng nèibù liúchéng bìng huòdé dǒngshì huì pīzhǔn. Guìfāng shìfǒu néng chéngnuò zhè yī shíjiān ānpái?",
      },
      {
        speaker: "user",
        english: "We can offer 30 days of exclusivity, not 45. Our financing is committed and our diligence work is substantially complete. If 45 days are needed for board approval, that reflects internal process risk on the seller's side — not transaction complexity on ours. We propose 30-day exclusivity with a mutual obligation to negotiate in good faith, and a break fee provision to protect both parties if either side withdraws without cause.",
        chinese: "我方可以提供三十天独家期，而非四十五天。我方融资已落实，尽职调查工作基本完成。如需四十五天获得董事会批准，这反映的是卖方内部流程风险，而非交易本身的复杂性。我们提议三十天独家期，双方承担诚信谈判的共同义务，并设置分手费条款，以保障任何一方在无正当理由退出时双方的权益。",
        pinyin: "Wǒfāng kěyǐ tígōng sānshí tiān dújiā qī, ér fēi sìshíwǔ tiān. Wǒfāng róngzī yǐ luòshí, jìnzhí diàochá gōngzuò jīběn wánchéng. Rú xū sìshíwǔ tiān huòdé dǒngshì huì pīzhǔn, zhè fǎnyìng de shì màifāng nèibù liúchéng fēngxiǎn, ér fēi jiāoyì běnshēn de fùzá xìng. Wǒmen tíyì sānshí tiān dújiā qī, shuāngfāng chéngdān chéngxìn tánpàn de gòngtóng yìwù, bìng shèzhì fēnshǒu fèi tiáokuǎn, yǐ bǎozhàng rènhé yī fāng zài wú zhèngdàng lǐyóu tuìchū shí shuāngfāng de quányì.",
        keyPhrases: [
          { chinese: "独家期", pinyin: "dújiā qī", english: "Exclusivity period" },
          { chinese: "融资已落实", pinyin: "róngzī yǐ luòshí", english: "Financing is committed" },
          { chinese: "诚信谈判", pinyin: "chéngxìn tánpàn", english: "Negotiate in good faith" },
          { chinese: "分手费", pinyin: "fēnshǒu fèi", english: "Break fee" },
        ],
      },
      {
        speaker: "client",
        english: "Our client has agreed to 30 days. They are prepared to sign the exclusivity agreement and term sheet today, but they have one final condition: a non-refundable deposit of 1% of enterprise value, to be credited against the purchase price at closing. This validates buyer commitment.",
        chinese: "我方客户同意三十天独家期。他们准备今天签署独家协议和意向书，但有一个最终条件：支付企业价值百分之一的不可退还定金，并在交割时从收购价格中抵扣。这用于验证买方的交易诚意。",
        pinyin: "Wǒfāng kèhù tóngyì sānshí tiān dújiā qī. Tāmen zhǔnbèi jīntiān qiānshǔ dújiā xiéyì hé yìxiàngshu, dàn yǒu yī gè zuìzhōng tiáojiàn: zhīfù qǐyè jiàzhí bǎifēnzhī yī de bùkě tuìhuán dìngjīn, bìng zài jiāogē shí cóng shōugòu jiàgé zhōng dǐkòu. Zhè yòng yú yànzhèng mǎifāng de jiāoyì chéngyì.",
      },
      {
        speaker: "user",
        english: "Agreed. At ¥8 billion enterprise value, a 1% deposit is ¥80 million — within our committed parameters. We accept this condition. Let's proceed to sign the exclusivity agreement and term sheet this afternoon. I suggest our legal teams connect within the hour to align on documentation. We are fully committed to closing this transaction, and we look forward to being long-term partners in growing this brand.",
        chinese: "同意。按企业价值八十亿元计算，百分之一定金为八千万元——在我方授权范围之内。我们接受这一条件。我们今天下午签署独家协议和意向书。建议双方法律团队一小时内完成对接，确认文件格式。我方全力致力于完成本次交易，期待成为共同发展这一品牌的长期合作伙伴。",
        pinyin: "Tóngyì. Àn qǐyè jiàzhí bāshí yì yuán jìsuàn, bǎifēnzhī yī dìngjīn wèi bāqiān wàn yuán——zài wǒfāng shòuquán fànwéi zhī nèi. Wǒmen jiēshòu zhè yī tiáojiàn. Wǒmen jīntiān xiàwǔ qiānshǔ dújiā xiéyì hé yìxiàngshu. Jiànyì shuāngfāng fǎlǜ tuánduì yī xiǎoshí nèi wánchéng duìjiē, quèrèn wénjiàn géshì. Wǒfāng quánlì zhìlì yú wánchéng běncì jiāoyì, qīdài chéngwéi gòngtóng fāzhǎn zhè yī pǐnpái de chángqī hézuò huǒbàn.",
        keyPhrases: [
          { chinese: "不可退还定金", pinyin: "bùkě tuìhuán dìngjīn", english: "Non-refundable deposit" },
          { chinese: "授权范围", pinyin: "shòuquán fànwéi", english: "Authorized parameters" },
          { chinese: "全力致力于", pinyin: "quánlì zhìlì yú", english: "Fully committed to" },
          { chinese: "长期合作伙伴", pinyin: "chángqī hézuò huǒbàn", english: "Long-term partners" },
        ],
      },
    ],
  },
];
