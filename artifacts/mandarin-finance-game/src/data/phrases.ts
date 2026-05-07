export type PhraseContext = "Meetings" | "Reporting" | "Planning" | "Investment" | "Risk Management" | "Accounting" | "Corporate Actions" | "Investor Relations" | "Capital Markets" | "Economics" | "Operations" | "Finance" | "General" | "Office" | "Communication" | "Networking" | "Negotiation" | "Idioms" | "Girlfriend";
export type PhraseDifficulty = "Recruit" | "Analyst" | "Wolf";

export interface FinancePhrase {
  id: number;
  chinese: string;
  pinyin: string;
  english: string;
  context: PhraseContext;
  difficulty: PhraseDifficulty;
  breakdown?: string;
}

export const phrasesData: FinancePhrase[] = [
  // ── Existing finance phrases ──────────────────────────────────────────────
  {
    id: 1,
    chinese: "我们需要审查一下财务报表。",
    pinyin: "Wǒmen xūyào shěnchá yīxià cáiwù bàobiǎo.",
    english: "We need to review the financial statements.",
    context: "Meetings",
    difficulty: "Recruit",
    breakdown: "我们=we, 需要=need to, 审查=review/examine, 一下=briefly/a bit, 财务报表=financial statements"
  },
  {
    id: 2,
    chinese: "请问这季度的收入是多少？",
    pinyin: "Qǐngwèn zhè jìdù de shōurù shì duōshao?",
    english: "May I ask what the revenue is this quarter?",
    context: "Reporting",
    difficulty: "Recruit",
    breakdown: "请问=may I ask (polite), 这=this, 季度=quarter, 的=possessive particle, 收入=revenue, 是=is, 多少=how much"
  },
  {
    id: 3,
    chinese: "我们的利润率比去年提高了。",
    pinyin: "Wǒmen de lìrùn lǜ bǐ qùnián tígāo le.",
    english: "Our profit margin has improved compared to last year.",
    context: "Reporting",
    difficulty: "Recruit",
    breakdown: "利润率=profit margin, 比=compared to, 去年=last year, 提高了=has improved (了 = completion marker)"
  },
  {
    id: 4,
    chinese: "我们需要削减开支。",
    pinyin: "Wǒmen xūyào xuējiǎn kāizhī.",
    english: "We need to cut expenses.",
    context: "Planning",
    difficulty: "Recruit",
    breakdown: "我们=we, 需要=need to, 削减=cut/reduce, 开支=expenses/expenditure"
  },
  {
    id: 5,
    chinese: "现金流出现了问题。",
    pinyin: "Xiànjīn liú chūxiàn le wèntí.",
    english: "There is a problem with the cash flow.",
    context: "Risk Management",
    difficulty: "Recruit",
    breakdown: "现金流=cash flow, 出现了=there has appeared (出现=appear, 了=change of state), 问题=problem"
  },
  {
    id: 6,
    chinese: "这项投资的回报率怎么样？",
    pinyin: "Zhè xiàng tóuzī de huíbào lǜ zěnmeyàng?",
    english: "What is the return on investment for this?",
    context: "Investment",
    difficulty: "Analyst",
    breakdown: "这项=this (项 is measure word for projects/investments), 投资=investment, 回报率=rate of return, 怎么样=how is it / what is it like"
  },
  {
    id: 7,
    chinese: "我们准备下个月上市。",
    pinyin: "Wǒmen zhǔnbèi xià gè yuè shàngshì.",
    english: "We are preparing to go public next month.",
    context: "Corporate Actions",
    difficulty: "Analyst",
    breakdown: "准备=prepare/plan to, 下个月=next month (下=next, 个=measure word, 月=month), 上市=go public/list on market"
  },
  {
    id: 8,
    chinese: "请给我看一下资产负债表。",
    pinyin: "Qǐng gěi wǒ kàn yīxià zīchǎn fùzhài biǎo.",
    english: "Please show me the balance sheet.",
    context: "Meetings",
    difficulty: "Recruit",
    breakdown: "请=please, 给我=for me, 看=look at/show, 一下=briefly, 资产负债表=balance sheet (assets-liabilities table)"
  },
  {
    id: 9,
    chinese: "我们需要向投资者汇报业绩。",
    pinyin: "Wǒmen xūyào xiàng tóuzīzhě huìbào yèjì.",
    english: "We need to report results to investors.",
    context: "Investor Relations",
    difficulty: "Analyst",
    breakdown: "向=to/towards, 投资者=investors (投资+者=person who invests), 汇报=report to, 业绩=performance/results"
  },
  {
    id: 10,
    chinese: "公司的市值达到了一百亿。",
    pinyin: "Gōngsī de shìzhí dádào le yī bǎi yì.",
    english: "The company's market cap has reached 10 billion.",
    context: "Capital Markets",
    difficulty: "Analyst",
    breakdown: "市值=market cap, 达到了=has reached, 一百亿=10 billion (亿=100 million, so 100×亿=10 billion)"
  },
  {
    id: 11,
    chinese: "我们正在考虑收购这家公司。",
    pinyin: "Wǒmen zhèngzài kǎolǜ shōugòu zhè jiā gōngsī.",
    english: "We are considering acquiring this company.",
    context: "Corporate Actions",
    difficulty: "Analyst",
    breakdown: "正在=currently (ongoing action marker), 考虑=consider, 收购=acquire/acquisition, 这家=this (家 is measure word for companies)"
  },
  {
    id: 12,
    chinese: "这笔贷款的利率是多少？",
    pinyin: "Zhè bǐ dàikuǎn de lìlǜ shì duōshao?",
    english: "What is the interest rate on this loan?",
    context: "Finance",
    difficulty: "Analyst",
    breakdown: "这笔=this (笔 is measure word for sums of money/financial items), 贷款=loan, 利率=interest rate, 多少=how much"
  },
  {
    id: 13,
    chinese: "我们的预算超支了。",
    pinyin: "Wǒmen de yùsuàn chāozhī le.",
    english: "We have gone over budget.",
    context: "Planning",
    difficulty: "Recruit",
    breakdown: "预算=budget, 超支了=have overspent (超=exceed, 支=expenditure, 了=completed action)"
  },
  {
    id: 14,
    chinese: "季度业绩超出了预期。",
    pinyin: "Jìdù yèjì chāochū le yùqī.",
    english: "Quarterly results exceeded expectations.",
    context: "Reporting",
    difficulty: "Analyst",
    breakdown: "季度=quarterly/quarter, 业绩=results/performance, 超出了=exceeded (超=exceed, 出=out), 预期=expectations"
  },
  {
    id: 15,
    chinese: "我们需要提高运营效率。",
    pinyin: "Wǒmen xūyào tígāo yùnyíng xiàolǜ.",
    english: "We need to improve operational efficiency.",
    context: "Operations",
    difficulty: "Analyst",
    breakdown: "提高=improve/raise, 运营=operations/operational, 效率=efficiency (效=effect, 率=rate/ratio)"
  },
  {
    id: 16,
    chinese: "请解释一下折旧的计算方法。",
    pinyin: "Qǐng jiěshì yīxià zhéjiù de jìsuàn fāngfǎ.",
    english: "Please explain the depreciation calculation method.",
    context: "Accounting",
    difficulty: "Wolf",
    breakdown: "请=please, 解释一下=explain briefly, 折旧=depreciation, 计算方法=calculation method (计算=calculate, 方法=method)"
  },
  {
    id: 17,
    chinese: "公司正在进行年度审计。",
    pinyin: "Gōngsī zhèngzài jìnxíng niándù shěnjì.",
    english: "The company is undergoing its annual audit.",
    context: "Accounting",
    difficulty: "Analyst",
    breakdown: "正在进行=is currently undergoing, 年度=annual (年=year, 度=period), 审计=audit"
  },
  {
    id: 18,
    chinese: "我们需要分散投资风险。",
    pinyin: "Wǒmen xūyào fēnsàn tóuzī fēngxiǎn.",
    english: "We need to diversify investment risk.",
    context: "Risk Management",
    difficulty: "Analyst",
    breakdown: "分散=diversify/disperse (分=divide, 散=scatter), 投资=investment, 风险=risk"
  },
  {
    id: 19,
    chinese: "股东大会将在下周召开。",
    pinyin: "Gǔdōng dàhuì jiāng zài xià zhōu zhàokāi.",
    english: "The shareholders' meeting will be held next week.",
    context: "Investor Relations",
    difficulty: "Analyst",
    breakdown: "股东=shareholders (股=share, 东=owner), 大会=general meeting, 将=will (future marker), 下周=next week, 召开=convene/hold (a meeting)"
  },
  {
    id: 20,
    chinese: "今年的分红增加了百分之十。",
    pinyin: "Jīnnián de fēnhóng zēngjiā le bǎifēnzhī shí.",
    english: "This year's dividend increased by 10%.",
    context: "Investor Relations",
    difficulty: "Analyst",
    breakdown: "今年=this year, 分红=dividend, 增加了=increased by, 百分之十=10% (百分之=percent of, 十=10)"
  },
  {
    id: 21,
    chinese: "通货膨胀对我们的利润有影响。",
    pinyin: "Tōnghuò péngzhàng duì wǒmen de lìrùn yǒu yǐngxiǎng.",
    english: "Inflation has an impact on our profits.",
    context: "Economics",
    difficulty: "Analyst",
    breakdown: "通货膨胀=inflation, 对...有影响=has an impact on (对=towards/on, 影响=impact/influence), 利润=profits"
  },
  {
    id: 22,
    chinese: "汇率变动影响了我们的出口业务。",
    pinyin: "Huìlǜ biàndòng yǐngxiǎng le wǒmen de chūkǒu yèwù.",
    english: "Exchange rate fluctuations affected our export business.",
    context: "Economics",
    difficulty: "Analyst",
    breakdown: "汇率=exchange rate, 变动=fluctuation/change (变=change, 动=move), 影响了=affected, 出口=export (出=out, 口=mouth/opening), 业务=business"
  },
  {
    id: 23,
    chinese: "我们计划发行新债券以融资。",
    pinyin: "Wǒmen jìhuà fāxíng xīn zhàiquàn yǐ róngzī.",
    english: "We plan to issue new bonds to raise capital.",
    context: "Capital Markets",
    difficulty: "Wolf",
    breakdown: "计划=plan, 发行=issue/release (发=send out, 行=circulate), 新债券=new bonds, 以=in order to, 融资=raise capital/financing (融=融合 merge, 资=funds)"
  },
  {
    id: 24,
    chinese: "请在合同上签字确认。",
    pinyin: "Qǐng zài hétong shàng qiānzì quèrèn.",
    english: "Please sign the contract to confirm.",
    context: "General",
    difficulty: "Recruit",
    breakdown: "请=please, 在...上=on (location), 合同=contract, 签字=sign (签=sign, 字=character/signature), 确认=confirm (确=certain, 认=acknowledge)"
  },
  {
    id: 25,
    chinese: "这次合并将创造更大的价值。",
    pinyin: "Zhè cì hébìng jiāng chuàngzào gèng dà de jiàzhí.",
    english: "This merger will create greater value.",
    context: "Corporate Actions",
    difficulty: "Wolf",
    breakdown: "这次=this time (次=measure word for events), 合并=merger, 将=will (future), 创造=create, 更大=greater/larger, 价值=value"
  },

  // ── New general corporate phrases — Recruit ───────────────────────────────
  {
    id: 26,
    chinese: "您好，我是XX公司的XX，很高兴认识您。",
    pinyin: "Nín hǎo, wǒ shì XX gōngsī de XX, hěn gāoxìng rènshí nín.",
    english: "Hello, I am XX from XX company. It's a pleasure to meet you.",
    context: "Networking",
    difficulty: "Recruit",
    breakdown: "您好=hello (polite), 我是=I am, 公司=company, 很高兴=very pleased, 认识=to know/meet, 您=you (formal)"
  },
  {
    id: 27,
    chinese: "我们下周一可以开会吗？",
    pinyin: "Wǒmen xià zhōu yī kěyǐ kāihuì ma?",
    english: "Can we have a meeting next Monday?",
    context: "Office",
    difficulty: "Recruit",
    breakdown: "我们=we, 下周一=next Monday, 可以=can/may, 开会=hold a meeting, 吗=question particle"
  },
  {
    id: 28,
    chinese: "请问您的联系方式是什么？",
    pinyin: "Qǐngwèn nín de liánxì fāngshì shì shénme?",
    english: "May I ask what your contact information is?",
    context: "Networking",
    difficulty: "Recruit",
    breakdown: "请问=may I ask (polite), 您的=your (formal), 联系方式=contact information/details, 是什么=what is"
  },
  {
    id: 29,
    chinese: "我已经发了一封邮件给您，请查收。",
    pinyin: "Wǒ yǐjīng fā le yī fēng yóujiàn gěi nín, qǐng chá shōu.",
    english: "I have already sent you an email. Please check it.",
    context: "Communication",
    difficulty: "Recruit",
    breakdown: "我已经=I have already, 发了=sent, 一封=one (封 is measure word for letters/emails), 邮件=email, 请查收=please check and receive"
  },
  {
    id: 30,
    chinese: "方便现在通个电话吗？",
    pinyin: "Fāngbiàn xiànzài tōng gè diànhuà ma?",
    english: "Is it convenient to have a phone call now?",
    context: "Communication",
    difficulty: "Recruit",
    breakdown: "方便=convenient, 现在=now, 通个电话=make/have a phone call (通=connect, 个=measure word, 电话=phone), 吗=question particle"
  },
  {
    id: 31,
    chinese: "这个项目的截止日期是什么时候？",
    pinyin: "Zhège xiàngmù de jiézhǐ rìqī shì shénme shíhou?",
    english: "What is the deadline for this project?",
    context: "Office",
    difficulty: "Recruit",
    breakdown: "这个=this, 项目=project, 截止日期=deadline (截止=cut-off, 日期=date), 是什么时候=when is it"
  },
  {
    id: 32,
    chinese: "我需要更多时间来准备。",
    pinyin: "Wǒ xūyào gèng duō shíjiān lái zhǔnbèi.",
    english: "I need more time to prepare.",
    context: "Office",
    difficulty: "Recruit",
    breakdown: "我=I, 需要=need, 更多=more, 时间=time, 来=to (linking verb), 准备=prepare"
  },
  {
    id: 33,
    chinese: "请把会议记录发给相关人员。",
    pinyin: "Qǐng bǎ huìyì jìlù fā gěi xiāngguān rényuán.",
    english: "Please send the meeting minutes to the relevant people.",
    context: "Office",
    difficulty: "Recruit",
    breakdown: "请=please, 把=takes object before verb (disposal marker), 会议记录=meeting minutes, 发给=send to, 相关人员=relevant people/staff"
  },

  // ── New general corporate phrases — Analyst ───────────────────────────────
  {
    id: 34,
    chinese: "感谢您百忙之中抽空参加今天的会议。",
    pinyin: "Gǎnxiè nín bǎi máng zhī zhōng chōu kòng cānjiā jīntiān de huìyì.",
    english: "Thank you for taking time out of your busy schedule to attend today's meeting.",
    context: "Meetings",
    difficulty: "Analyst",
    breakdown: "感谢=thank you (formal), 百忙之中=amid your busy schedule (百忙=all the busyness), 抽空=find time/spare a moment, 参加=attend, 今天的会议=today's meeting"
  },
  {
    id: 35,
    chinese: "请允许我介绍一下我们的团队。",
    pinyin: "Qǐng yǔnxǔ wǒ jièshào yīxià wǒmen de tuánduì.",
    english: "Please allow me to introduce our team.",
    context: "Networking",
    difficulty: "Analyst",
    breakdown: "请允许=please allow (formal), 我=me, 介绍一下=briefly introduce, 我们的=our, 团队=team"
  },
  {
    id: 36,
    chinese: "我们希望能够找到双方都满意的解决方案。",
    pinyin: "Wǒmen xīwàng nénggòu zhǎodào shuāngfāng dōu mǎnyì de jiějuéfāng'àn.",
    english: "We hope to find a solution that is satisfactory to both parties.",
    context: "Negotiation",
    difficulty: "Analyst",
    breakdown: "我们希望=we hope, 能够=be able to, 找到=find, 双方=both parties, 都=both/all, 满意=satisfied, 解决方案=solution"
  },
  {
    id: 37,
    chinese: "请问这个条款是否有商量的余地？",
    pinyin: "Qǐngwèn zhège tiáokuǎn shìfǒu yǒu shāngliáng de yúdì?",
    english: "Is there any room for negotiation on this clause?",
    context: "Negotiation",
    difficulty: "Analyst",
    breakdown: "请问=may I ask (polite), 这个条款=this clause/term, 是否=whether or not, 有=have, 商量的余地=room for discussion (商量=discuss, 余地=room/leeway)"
  },
  {
    id: 38,
    chinese: "我们需要在截止日期前完成所有文件的准备工作。",
    pinyin: "Wǒmen xūyào zài jiézhǐ rìqī qián wánchéng suǒyǒu wénjiàn de zhǔnbèi gōngzuò.",
    english: "We need to complete the preparation of all documents before the deadline.",
    context: "Office",
    difficulty: "Analyst",
    breakdown: "在...前=before (time), 截止日期=deadline, 完成=complete, 所有=all, 文件=documents, 准备工作=preparation work"
  },
  {
    id: 39,
    chinese: "此次合作对双方都具有重要的战略意义。",
    pinyin: "Cǐ cì hézuò duì shuāngfāng dōu jùyǒu zhòngyào de zhànlüè yìyì.",
    english: "This cooperation has important strategic significance for both parties.",
    context: "Networking",
    difficulty: "Analyst",
    breakdown: "此次=this (formal), 合作=cooperation, 对双方=for both parties, 都=both, 具有=possess/have, 重要=important, 战略意义=strategic significance"
  },
  {
    id: 40,
    chinese: "请各部门负责人提交本周的工作进度报告。",
    pinyin: "Qǐng gè bùmén fùzérén tíjiāo běn zhōu de gōngzuò jìndù bàogào.",
    english: "Please have each department head submit a work progress report for this week.",
    context: "Office",
    difficulty: "Analyst",
    breakdown: "各=each, 部门负责人=department head (负责人=person in charge), 提交=submit, 本周=this week, 工作进度报告=work progress report"
  },
  {
    id: 41,
    chinese: "我建议我们重新审视一下目前的战略方向。",
    pinyin: "Wǒ jiànyì wǒmen chóngxīn shěnshì yīxià mùqián de zhànlüè fāngxiàng.",
    english: "I suggest we take another look at our current strategic direction.",
    context: "Planning",
    difficulty: "Analyst",
    breakdown: "我建议=I suggest, 重新=again/anew, 审视=examine/scrutinize, 一下=briefly, 目前=current, 战略方向=strategic direction"
  },
  {
    id: 42,
    chinese: "这个提案需要管理层的审批。",
    pinyin: "Zhège tí'àn xūyào guǎnlǐ céng de shěnpī.",
    english: "This proposal requires management approval.",
    context: "Office",
    difficulty: "Analyst",
    breakdown: "这个=this, 提案=proposal, 需要=requires/needs, 管理层=management (管理=manage, 层=level/layer), 审批=approval/review and approve"
  },

  // ── New general corporate phrases — Wolf ──────────────────────────────────
  {
    id: 43,
    chinese: "在当前竞争格局下，我们需要持续提升自身的核心竞争力。",
    pinyin: "Zài dāngqián jìngzhēng géjú xià, wǒmen xūyào chíxù tíshēng zìshēn de héxīn jìngzhēnglì.",
    english: "In the current competitive landscape, we need to continuously enhance our core competitiveness.",
    context: "Planning",
    difficulty: "Wolf",
    breakdown: "当前=current, 竞争格局=competitive landscape (格局=pattern/structure), 持续=continuously, 提升=enhance, 自身=ourselves/own, 核心竞争力=core competitiveness"
  },
  {
    id: 44,
    chinese: "我们期望通过此次战略合作，实现优势互补，共同开拓市场。",
    pinyin: "Wǒmen qīwàng tōngguò cǐ cì zhànlüè hézuò, shíxiàn yōushì hùbǔ, gòngtóng kāituò shìchǎng.",
    english: "We hope that through this strategic cooperation, we can leverage complementary strengths to jointly expand the market.",
    context: "Networking",
    difficulty: "Wolf",
    breakdown: "期望=hope/expect (formal), 通过=through, 此次=this, 战略合作=strategic cooperation, 优势互补=complementary strengths (互补=mutually complement), 共同开拓=jointly develop/expand, 市场=market"
  },
  {
    id: 45,
    chinese: "请就此问题提供更为详尽的说明，以便我们进一步评估风险敞口。",
    pinyin: "Qǐng jiù cǐ wèntí tígōng gèng wéi xiángjìn de shuōmíng, yǐbiàn wǒmen jìnyībù pínggū fēngxiǎn chǎngkǒu.",
    english: "Please provide a more detailed explanation of this issue so we can further assess the risk exposure.",
    context: "Meetings",
    difficulty: "Wolf",
    breakdown: "就此问题=regarding this issue, 提供=provide, 更为详尽=more detailed (更为=even more), 以便=so that/in order to, 进一步=further, 评估=assess, 风险敞口=risk exposure"
  },
  {
    id: 46,
    chinese: "鉴于项目的复杂性，建议成立专项工作小组负责统筹协调。",
    pinyin: "Jiànyú xiàngmù de fùzá xìng, jiànyì chénglì zhuānxiàng gōngzuò xiǎozǔ fùzé tǒngchóu xiétiáo.",
    english: "Given the complexity of the project, it is recommended to establish a dedicated task force responsible for overall coordination.",
    context: "Planning",
    difficulty: "Wolf",
    breakdown: "鉴于=given/in light of, 复杂性=complexity, 建议=recommend, 成立=establish, 专项工作小组=dedicated task force (专项=special purpose), 统筹协调=overall coordination"
  },
  {
    id: 47,
    chinese: "此次谈判的核心在于如何平衡各方利益，达成互利共赢的合作框架。",
    pinyin: "Cǐ cì tánpàn de héxīn zàiyú rúhé pínghéng gèfāng lìyì, dáchéng hùlì gòng yíng de hézuò kuàngjià.",
    english: "The core of this negotiation is how to balance all parties' interests and reach a mutually beneficial cooperation framework.",
    context: "Negotiation",
    difficulty: "Wolf",
    breakdown: "谈判=negotiation, 核心在于=the core lies in, 平衡=balance, 各方利益=interests of all parties, 达成=reach/achieve, 互利共赢=mutually beneficial win-win, 合作框架=cooperation framework"
  },
  {
    id: 48,
    chinese: "请允许我代表公司正式提出以下建议，供双方进一步探讨。",
    pinyin: "Qǐng yǔnxǔ wǒ dàibiǎo gōngsī zhèngshì tíchū yǐxià jiànyì, gōng shuāngfāng jìnyībù tàntǎo.",
    english: "Please allow me to formally propose the following suggestions on behalf of the company for both parties to further discuss.",
    context: "Meetings",
    difficulty: "Wolf",
    breakdown: "请允许=please allow (formal), 代表=on behalf of/represent, 正式=formally, 提出=put forward, 以下=the following, 供...探讨=for...to discuss"
  },
  {
    id: 49,
    chinese: "在双方协商一致的前提下，我们可以适当调整合作条款以推动项目落地。",
    pinyin: "Zài shuāngfāng xiéshāng yīzhì de qiántí xià, wǒmen kěyǐ shìdàng tiáozhěng hézuò tiáokuǎn yǐ tuīdòng xiàngmù luòdì.",
    english: "On the premise of mutual agreement, we can appropriately adjust the cooperation terms to facilitate project implementation.",
    context: "Negotiation",
    difficulty: "Wolf",
    breakdown: "协商一致=reach consensus through consultation, 前提=premise/precondition, 适当调整=appropriately adjust, 合作条款=cooperation terms, 推动=drive/facilitate, 落地=implementation (literally 'land')"
  },
  {
    id: 50,
    chinese: "我们将在本季度完成战略转型，并向资本市场传递清晰的增长信号。",
    pinyin: "Wǒmen jiāng zài běn jìdù wánchéng zhànlüè zhuǎnxíng, bìng xiàng zīběn shìchǎng chuándì qīngxī de zēngzhǎng xìnhào.",
    english: "We will complete the strategic transformation this quarter and send a clear growth signal to the capital markets.",
    context: "Planning",
    difficulty: "Wolf",
    breakdown: "本季度=this quarter, 完成=complete, 战略转型=strategic transformation, 并=and (connecting clauses), 向=to/towards, 资本市场=capital markets, 传递=transmit/send, 增长信号=growth signal"
  },
  // ── Chengyu (成语) — finance-adjacent idioms ──────────────────────────────
  {
    id: 53,
    chinese: "居安思危",
    pinyin: "Jū ān sī wēi",
    english: "In times of safety, think of danger — always stress-test the downside.",
    context: "Idioms",
    difficulty: "Analyst",
    breakdown: "居=reside in, 安=safety/peace, 思=think about, 危=danger/risk — the classic risk management idiom"
  },
  {
    id: 54,
    chinese: "未雨绸缪",
    pinyin: "Wèi yǔ chóu móu",
    english: "Mend the roof before it rains — plan your hedge before the market moves.",
    context: "Idioms",
    difficulty: "Analyst",
    breakdown: "未=not yet, 雨=rain, 绸缪=prepare carefully — used for proactive risk planning and contingency prep"
  },
  {
    id: 55,
    chinese: "厚积薄发",
    pinyin: "Hòu jī bó fā",
    english: "Build deep, strike fast — accumulate before you deploy capital.",
    context: "Idioms",
    difficulty: "Analyst",
    breakdown: "厚积=accumulate a great deal, 薄发=release with precision — the long-game investing philosophy"
  },
  {
    id: 56,
    chinese: "知己知彼",
    pinyin: "Zhī jǐ zhī bǐ",
    english: "Know yourself, know your counterpart — the foundation of any due diligence.",
    context: "Idioms",
    difficulty: "Analyst",
    breakdown: "知=know, 己=oneself, 彼=the other party — from Sun Tzu; essential in M&A and negotiations"
  },
  {
    id: 57,
    chinese: "顺势而为",
    pinyin: "Shùn shì ér wéi",
    english: "Act with the momentum — trade the trend, not against it.",
    context: "Idioms",
    difficulty: "Wolf",
    breakdown: "顺=follow/align with, 势=momentum/market force, 而为=act accordingly — macro and technical traders swear by this"
  },
  {
    id: 58,
    chinese: "一石二鸟",
    pinyin: "Yī shí èr niǎo",
    english: "One stone, two birds — structure the deal so it solves two problems at once.",
    context: "Idioms",
    difficulty: "Recruit",
    breakdown: "一=one, 石=stone, 二=two, 鸟=birds — exact equivalent of 'kill two birds with one stone'"
  },
  {
    id: 51,
    chinese: "我心里的位置，早就满了。",
    pinyin: "Wǒ xīnlǐ de wèizhì, zǎo jiù mǎn le.",
    english: "The space in my heart filled up a long time ago.",
    context: "Girlfriend",
    difficulty: "Recruit",
    breakdown: "我心里=in my heart, 的位置=the space/place, 早就=long ago/already, 满=full, 了=completion particle"
  },
  {
    id: 52,
    chinese: "不好意思，名花有主了。",
    pinyin: "Bù hǎoyìsi, mínghuā yǒuzhǔ le.",
    english: "Sorry, this one's taken. 💐",
    context: "Girlfriend",
    difficulty: "Recruit",
    breakdown: "不好意思=sorry/excuse me, 名花=beautiful flower (poetic for a person), 有主=has an owner, 了=completion particle — a classic idiom meaning 'already spoken for'"
  },

  // ── Negotiation ───────────────────────────────────────────────────────────
  {
    id: 59,
    chinese: "我需要回去跟团队确认一下，稍后给您回复。",
    pinyin: "Wǒ xūyào huíqù gēn tuánduì quèrèn yīxià, shāo hòu gěi nín huífù.",
    english: "I need to check back with my team and will get back to you shortly.",
    context: "Negotiation",
    difficulty: "Recruit",
    breakdown: "我需要=I need to, 回去=go back, 跟团队=with the team, 确认一下=check/confirm briefly, 稍后=shortly, 给您回复=get back to you — the polite exit in any deal conversation"
  },
  {
    id: 60,
    chinese: "在这一点上，我们的立场是坚定的。",
    pinyin: "Zài zhè yī diǎn shàng, wǒmen de lìchǎng shì jiāndìng de.",
    english: "On this point, our position is firm.",
    context: "Negotiation",
    difficulty: "Analyst",
    breakdown: "在这一点上=on this point, 我们的立场=our position/stance, 是=is, 坚定的=firm/resolute — use to hold a line without being aggressive"
  },
  {
    id: 62,
    chinese: "我们能不能找一个对双方都合适的折中方案？",
    pinyin: "Wǒmen néng bu néng zhǎo yī gè duì shuāngfāng dōu héshì de zhézhōng fāng'àn?",
    english: "Can we find a middle-ground solution that works for both sides?",
    context: "Negotiation",
    difficulty: "Analyst",
    breakdown: "能不能=can we, 找=find, 双方=both parties, 都合适=works for both, 折中方案=compromise/middle-ground solution — signals flexibility while keeping both parties at the table"
  },
  {
    id: 63,
    chinese: "我们可以接受这个条件，但需要在合同中明确写明。",
    pinyin: "Wǒmen kěyǐ jiēshòu zhège tiáojiàn, dàn xūyào zài hétóng zhōng míngquè xiě míng.",
    english: "We can accept this condition, but it needs to be clearly stated in the contract.",
    context: "Negotiation",
    difficulty: "Wolf",
    breakdown: "可以接受=can accept, 这个条件=this condition, 但=but, 需要=need to, 在合同中=in the contract, 明确写明=clearly stated — always get it in writing"
  },

  // ── Numbers & Reporting ───────────────────────────────────────────────────
  {
    id: 64,
    chinese: "净利润同比增长了百分之十五点三。",
    pinyin: "Jìng lìrùn tóngbǐ zēngzhǎng le bǎifēnzhī shíwǔ diǎn sān.",
    english: "Net profit grew 15.3% year-on-year.",
    context: "Reporting",
    difficulty: "Recruit",
    breakdown: "净利润=net profit, 同比=year-on-year (vs. same period last year), 增长了=grew by, 百分之=percent, 十五点三=15.3 — the single most common sentence structure in any earnings call"
  },
  {
    id: 65,
    chinese: "毛利率较上季度收窄了五十个基点。",
    pinyin: "Máo lìlǜ jiào shàng jìdù shōu zhǎi le wǔshí gè jīdiǎn.",
    english: "Gross margin compressed by 50 basis points versus last quarter.",
    context: "Reporting",
    difficulty: "Analyst",
    breakdown: "毛利率=gross margin, 较上季度=versus last quarter, 收窄了=compressed/narrowed by, 五十个基点=50 basis points — 环比 (sequential) vs 同比 (year-on-year) is a critical distinction"
  },
  {
    id: 66,
    chinese: "本财年净利润约为三十七亿人民币。",
    pinyin: "Běn cáinián jìng lìrùn yuē wèi sānshíqī yì rénmínbì.",
    english: "Net profit for this fiscal year is approximately 3.7 billion RMB.",
    context: "Reporting",
    difficulty: "Recruit",
    breakdown: "本财年=this fiscal year, 净利润=net profit, 约为=approximately, 三十七亿=37 × 100M = 3.7 billion — never say '三十七亿' and mean 37 billion; that would be '三百七十亿'"
  },
  {
    id: 67,
    chinese: "每股收益为两元八角，超出市场预期。",
    pinyin: "Měi gǔ shōuyì wèi liǎng yuán bā jiǎo, chāochū shìchǎng yùqī.",
    english: "Earnings per share came in at 2.80 yuan, beating market expectations.",
    context: "Reporting",
    difficulty: "Analyst",
    breakdown: "每股收益=EPS (earnings per share), 两元八角=2 yuan 8 jiao = ¥2.80, 超出市场预期=beat market expectations — 角 = 0.1 yuan; financial figures in Chinese use 元/角/分"
  },
  {
    id: 68,
    chinese: "今天市场波动比较大，您对后市有什么看法？",
    pinyin: "Jīntiān shìchǎng bōdòng bǐjiào dà, nín duì hòushì yǒu shénme kànfǎ?",
    english: "Markets are quite volatile today — what's your read on the outlook?",
    context: "Networking",
    difficulty: "Recruit",
    breakdown: "市场波动比较大=markets are quite volatile, 后市=market outlook/future direction, 有什么看法=what's your view — the perfect opener with any finance contact in Asia"
  },

  // ─── Deal Closing ──────────────────────────────────────────────
  {
    id: 69,
    chinese: "让我们把这笔交易做成。",
    pinyin: "Ràng wǒmen bǎ zhè bǐ jiāoyì zuòchéng.",
    english: "Let's get this deal done.",
    context: "Deal Closing",
    difficulty: "Analyst",
    breakdown: "让我们=let us, 把=particle marking the object of an action, 这笔=this (for monetary transactions), 交易=deal/transaction, 做成=successfully complete/close — 做成 implies bringing something to a successful conclusion, not just doing it. The 把-structure gives the phrase its decisive, action-oriented punch."
  },
  {
    id: 70,
    chinese: "我们已就核心条款达成一致，意向书可以在本次会议结束前签署。",
    pinyin: "Wǒmen yǐ jiù héxīn tiáokuǎn dáchéng yīzhì, yìxiàngshu kěyǐ zài běncì huìyì jiéshù qián qiānshǔ.",
    english: "We have agreed on all key terms; the letter of intent can be signed before this meeting concludes.",
    context: "Deal Closing",
    difficulty: "Wolf",
    breakdown: "已就…达成一致=have reached agreement on, 核心条款=key terms, 意向书=letter of intent (LOI), 本次会议结束前=before this meeting concludes — 意向书 is used for LOIs; 正式合同 is the binding agreement. Saying 会议结束前 creates a soft deadline that closes urgency without aggression."
  },
  {
    id: 71,
    chinese: "请给我方三十天独家谈判期，我们将在此期间完成所有尽职调查工作。",
    pinyin: "Qǐng gěi wǒfāng sānshí tiān dújiā tánpàn qī, wǒmen jiāng zài cǐ qījiān wánchéng suǒyǒu jìnzhí diàochá gōngzuò.",
    english: "Please grant us a 30-day exclusivity period; we will complete all due diligence work within this window.",
    context: "Deal Closing",
    difficulty: "Wolf",
    breakdown: "独家谈判期=exclusivity period (literally 'sole negotiation period'), 尽职调查=due diligence (often abbreviated 尽调 in speech), 在此期间=within this period — 独家期 is the common shorthand. Framing the request with a concrete deliverable (completing DD) shows the buyer is serious and structured, not stalling."
  },
  {
    id: 72,
    chinese: "这是我方的最终报价，背后有完整的估值模型支撑，不具备进一步下调的空间。",
    pinyin: "Zhè shì wǒfāng de zuìzhōng bàojià, bèihòu yǒu wánzhěng de gūzhí móxíng zhīchēng, bù jùbèi jìnyībù xiàtiáo de kōngjiān.",
    english: "This is our final offer, supported by a complete valuation model, and there is no room for further reduction.",
    context: "Deal Closing",
    difficulty: "Wolf",
    breakdown: "最终报价=final offer, 估值模型支撑=supported by valuation model, 不具备…的空间=there is no room for — 不具备空间 is more formal and final than 没有空间. Anchoring the number to a model shifts the conversation from willingness to capacity, making it harder for the counterpart to push back on intent."
  },
  {
    id: 73,
    chinese: "如果双方在价格上无法进一步靠拢，我方不排除重新评估本次交易的可行性。",
    pinyin: "Rúguǒ shuāngfāng zài jiàgé shàng wúfǎ jìnyībù kàojìn, wǒfāng bù páichú chóngxīn pínggū běncì jiāoyì de kěxíng xìng.",
    english: "If both parties cannot close the gap on price, we do not rule out reassessing the feasibility of this transaction.",
    context: "Deal Closing",
    difficulty: "Wolf",
    breakdown: "无法进一步靠拢=cannot close the gap further, 不排除=do not rule out (calibrated diplomatic signal), 重新评估可行性=reassessing feasibility — this is the Chinese negotiator's walk-away signal. 不排除 is carefully chosen: it's a threat without slamming the door. 重新评估可行性 is softer than 退出谈判, preserving face for both sides."
  },
  {
    id: 74,
    chinese: "双方均希望尽快推动这笔交易落地，我建议将正式签约日期定在两周后。",
    pinyin: "Shuāngfāng jūn xīwàng jǐnkuài tuīdòng zhè bǐ jiāoyì luòdì, wǒ jiànyì jiāng zhèngshì qiānyuē rìqī dìng zài liǎng zhōu hòu.",
    english: "Both parties want to close this deal as soon as possible; I suggest we set the signing date for two weeks from now.",
    context: "Deal Closing",
    difficulty: "Analyst",
    breakdown: "均希望=both want, 尽快=as soon as possible, 落地=land/close (lit. 'touch the ground' — ubiquitous in Chinese business for executing a plan), 正式签约=formal signing — 落地 is one of the most important terms in Chinese deal-making. Proposing a date rather than asking for one maintains momentum and signals confidence."
  },
  {
    id: 75,
    chinese: "交割仪式定于本周五上午，届时双方法律顾问均需出席并完成所有文件签署。",
    pinyin: "Jiāogē yíshì dìng yú běn zhōuwǔ shàngwǔ, jièshí shuāngfāng fǎlǜ gùwèn jūn xū chūxí bìng wánchéng suǒyǒu wénjiàn qiānshǔ.",
    english: "The closing ceremony is scheduled for Friday morning; legal counsel from both sides must attend and complete all document signings.",
    context: "Deal Closing",
    difficulty: "Wolf",
    breakdown: "交割仪式=closing ceremony (交割=delivery/settlement of assets), 届时=at that time/by then, 法律顾问=legal counsel, 文件签署=document signing — 交割 specifically refers to the physical/legal handover of assets at closing, distinct from 签约 (signing contracts). 届时 is formal written-register language typical of deal communications."
  },
  {
    id: 76,
    chinese: "今天我们共同见证了一个重要时刻——这笔交易是双方战略合作的起点，而非终点。",
    pinyin: "Jīntiān wǒmen gòngtóng jiànzhèng le yī gè zhòngyào shíkè——zhè bǐ jiāoyì shì shuāngfāng zhànlüè hézuò de qǐdiǎn, ér fēi zhōngdiǎn.",
    english: "Today we jointly witness an important milestone — this deal is the starting point of our strategic partnership, not the end.",
    context: "Deal Closing",
    difficulty: "Analyst",
    breakdown: "共同见证=jointly witness, 重要时刻=important moment/milestone, 起点而非终点=starting point not an ending — the em-dash (——) is standard in formal Chinese for emphasis. 起点而非终点 is a classic closing dinner toast structure that reframes the deal as a beginning, reinforcing long-term commitment. Learn this for 庆功宴 (closing dinners)."
  },
];
