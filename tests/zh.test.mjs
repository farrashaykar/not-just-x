// Focused Mandarin suite: 17 realistic before/after drafts plus 3 casual cases. The rules must flag the habits in
// the draft, stay quiet on the edit, and the fact guard must keep numbers, dates, links and qualifiers intact.
import assert from "node:assert/strict";
import { test } from "node:test";
import { compare } from "../skills/not-just-x/scripts/facts.mjs";
import { RULES, inspect } from "../skills/not-just-x/scripts/slop.mjs";

export const drafts = [
  {
    id: "work-email",
    rules: ["zh-assistant-preamble", "zh-connector-pile", "zh-buzzword-stack", "zh-hollow-importance", "zh-preachy-tone", "zh-ai-disclaimer"],
    before: "好的，以下是三个要点：首先，从 6 月 1 日起，我们要从底层逻辑出发，用组合拳打通全链路；其次，这项调整意义重大、影响深远；最后，请各位务必明白，只有从自身做起，才能共同守护团队文化，财务在周五统一退款。以上内容仅供参考。",
    after: "6 月 1 日起退货流程改到线上：客服必须先登记，仓库当天确认，财务在周五统一退款。",
    keep: ["6 月 1 日", "周五"],
  },
  {
    id: "product-listing",
    rules: ["zh-you-ever", "zh-not-only-stack", "zh-buzzword-stack", "zh-overpromise"],
    before: "你是否曾经在超市货架前感到无从下手？在快节奏的现代生活中，这款保温杯不仅能保温 12 小时，而且采用全链路工艺，更是健康生活的价值锚点。现在下单只需 79 元，零风险，立竿见影！",
    after: "这款保温杯只需 79 元，装热水 12 小时后还烫口。杯盖可以拆开洗，明天下午发货。",
    keep: ["只需 79 元", "12 小时"],
  },
  {
    id: "policy-notice",
    rules: ["zh-vague-filler", "zh-vague-source"],
    before: "根据实际情况，会议时间看情况，周三前在群里确认，地点同上，流程按惯例。各部门必须至少提前 3 天提交材料，建议提前一天检查投影设备。研究表明，这样能提高效率。",
    after: "会议时间待定，周三前在群里投票。地点仍是 3 楼会议室，流程照去年那张表。各部门必须至少提前 3 天提交材料，建议提前一天检查投影。",
    keep: ["必须至少提前 3 天", "建议"],
  },
  {
    id: "study-summary",
    rules: ["zh-trend-opening", "zh-vague-source", "zh-preachy-tone", "zh-action-slogan"],
    before: "近年来，越来越多的人开始关注睡眠质量，相关话题日益受到重视。研究表明，每天睡够 7 小时的人，工作效率平均提高约 12%。我们必须明白，健康不是一蹴而就的，要从小事做起。",
    after: "问卷里，每天睡够 7 小时的人，工作效率平均提高约 12%。参与者必须自己填写睡眠时长，样本还没有做同行评审。",
    keep: ["7 小时", "平均提高约 12%"],
  },
  {
    id: "app-release",
    rules: ["zh-era-opening", "zh-stock-metaphor", "zh-officialese-verbs", "zh-buzzword-stack"],
    before: "在数字化浪潮的今天，新版本按下加速键，为用户注入新动能。本次更新进一步优化性能，导出 PDF 少等 3 秒，构建体系化体验。安装包大小 18 MB，支持 Android 8 以上。",
    after: "新版本安装包 18 MB，支持 Android 8 以上。导出 PDF 少等 3 秒，列表滚动也不卡了。",
    keep: ["18 MB", "Android 8 以上", "3 秒"],
  },
  {
    id: "social-post",
    rules: ["zh-video-bait", "zh-imagine-frame", "zh-stock-metaphor"],
    before: "先码住！这本书用 9 个案例讲推荐系统，比如第 4 章的推荐工具，每天能省下 2 小时，打开未来世界的大门。想象一下，如果有一款工具能帮你做到这些。看到最后别忘了点个关注、一键三连！",
    after: "这本书用 9 个案例讲推荐系统，比如第 4 章的推荐工具，每天能省下 2 小时。我照着自己搭了一个，整理表格快多了。",
    keep: ["9 个案例", "第 4 章", "2 小时"],
  },
  {
    id: "internal-training",
    rules: ["zh-preachy-tone", "zh-action-slogan", "zh-overpromise"],
    before: "各部门请注意：请务必记住，安全培训不是走过场，而是关系到每位同事的健康。我们必须明白，只有人人有责、从自身做起，才能真正做到万无一失。培训定在 5 月 12 日 14:00，地点在二楼报告厅。请各部门在 5 月 9 日前把参加名单发给行政。",
    after: "安全培训定在 5 月 12 日 14:00，地点在二楼报告厅。请各部门必须在 5 月 9 日前把参加名单发给行政，参训人员务必签到。",
    keep: ["5 月 12 日 14:00", "5 月 9 日", "二楼报告厅"],
  },
  {
    id: "help-center",
    rules: ["zh-you-ever", "zh-list-announcement", "zh-vague-filler"],
    before: "在快节奏的现代生活中，忘记密码是常有的事。以下是两个步骤：第一，打开设置；第二，点击重置。一般情况下，链接会在 10 分钟内发到邮箱，有效期 24 小时。收不到时打客服电话 400-123-4567，如有问题请咨询专业人士。",
    after: "重置密码：打开设置，点“重置密码”。链接会在 10 分钟内发到邮箱，24 小时内有效。收不到时打客服电话 400-123-4567。",
    keep: ["10 分钟", "24 小时", "400-123-4567"],
  },
  {
    id: "project-update",
    rules: ["zh-trend-opening", "zh-parallel-pile", "zh-officialese-verbs"],
    before: "近年来，公司业务不断发展，团队也在持续提升效率。我们一方面要压缩成本，另一方面要增加功能，同时还要提前上线。项目将于 6 月 30 日交付，预算为 50 万元，其中 12 万元用于测试。",
    after: "这一版先砍掉两个低频功能，把上线日期定在 6 月 30 日。预算 50 万元，其中 12 万元用于测试。",
    keep: ["6 月 30 日", "50 万元", "12 万元"],
  },
  {
    id: "meeting-summary",
    rules: ["zh-connector-pile", "zh-hollow-importance", "zh-vague-filler"],
    before: "首先，我们要明确目标；其次，要制定计划；最后，要持续复盘。会上大家一致认为，这次调整意义重大。具体分工看情况，地点同上。下次会议定在 8 月 7 日，地点在二楼小会议室，分工表周五前各自填完。",
    after: "下次会议定在 8 月 7 日，二楼小会议室。分工表今天下午发群里，周五前各自填完。",
    keep: ["8 月 7 日", "周五"],
  },
  {
    id: "sales-followup",
    rules: ["zh-buzzword-stack", "zh-overpromise", "zh-vague-source"],
    before: "您好，这款净水器售价 1299 元，滤芯 6 个月换一次，周三前下单周四送到。我们的产品采用全链路设计，品质零风险，数据显示大多数客户都满意，您可以放心选择。",
    after: "您好，这款净水器售价 1299 元，滤芯 6 个月换一次。周三前下单，周四送到。",
    keep: ["1299 元", "6 个月", "周三", "周四"],
  },
  {
    id: "blog-intro",
    rules: ["zh-era-opening", "zh-vague-source", "zh-imagine-frame", "zh-stock-metaphor"],
    before: "在信息技术飞速发展的今天，个人成长成为热门话题。我每天背 20 个单词，坚持了 90 天，词汇量测试从 3200 涨到 4700。业内人士表示，掌握一项新技能能带来巨大改变。想象一下，如果你也每天进步，一年后会怎样？不妨从今天开始，一起探索成长的奥秘。",
    after: "我每天背 20 个单词，坚持了 90 天，词汇量测试从 3200 涨到 4700。方法很普通：早上复习旧词，晚上记新词。",
    keep: ["20 个单词", "90 天", "3200", "4700"],
  },
  {
    id: "ai-reply-product",
    rules: ["zh-leftover-chat", "zh-hedge-stack", "zh-translationese"],
    before: "作为一个AI语言模型，我无法确认这款净水器的滤芯寿命。我们对产品进行了全面的评估，这一变化可能会在一定程度上影响用户的选择，或许也说明了某种趋势。滤芯建议 6 个月更换一次，售价 1299 元。",
    after: "我查不到这款净水器滤芯的实测寿命。说明书建议 6 个月更换一次，售价 1299 元。",
    keep: ["6 个月", "1299 元"],
  },
  {
    id: "launch-article",
    rules: ["zh-stock-opening", "zh-contrast-frame", "zh-staged-reveal", "zh-importance-claim"],
    before: "在当今快速发展的时代，数字化转型已成为企业的必然选择。这次升级不是简单的功能更新，而是全方位的体验革新。值得注意的是，本次合作具有深远意义，将为行业发展奠定坚实基础。新版本 3 月上线，导出速度快了 2 秒。",
    after: "新版本 3 月上线，导出速度快了 2 秒。这次升级新增了离线导出，包月价格没变。",
    keep: ["3 月", "2 秒"],
  },
  {
    id: "ops-update",
    rules: ["zh-filler", "zh-report-words", "zh-self-answer"],
    before: "下面让我们一起深入探讨一下这个问题。为什么团队效率低？答案很简单：沟通不畅。我们致力于赋能中小企业，打造全方位的数字化生态闭环。三月起，仓库盘点从两天压到四小时，订单 132 单，失败 4 单。",
    after: "三月起，仓库盘点从两天压到四小时。上个月订单 132 单，其中 4 单因为地址写错退回。",
    keep: ["三月", "两天", "四小时", "132 单", "4 单"],
  },
  {
    id: "post-cta",
    rules: ["zh-bold-label-cjk", "zh-empty-cta", "zh-hope-ending"],
    before: "- **效率：** 导出更快\n- **价格：** 每月 29 元\n- **支持：** 中文客服\n\n你怎么看？欢迎在评论区留言，点赞关注不迷路！希望这篇分享能帮到你们！",
    after: "导出更快，月费 29 元，客服支持中文。",
    keep: ["29 元"],
  },
  {
    id: "hype-tutorial",
    rules: ["zh-dash-pile", "zh-hype-hook", "zh-pseudo-insight"],
    before: "保姆级教程！一文看懂全网最全的报销流程，干货满满。这背后的本质是流程问题——也是协作问题——更是沟通问题。真正的关键在于执行。报销分三步：贴票、主管签字、财务周二打款。",
    after: "报销分三步：贴票、主管签字、财务周二打款。审批卡了四天，因为财务只在周二审核。",
    keep: ["三步", "周二"],
  },
];

test("Mandarin has at least 30 rules and the beta list keeps growing in its own file", () => {
  const zh = RULES.filter((r) => r.lang === "zh");
  assert.ok(zh.length >= 30, `expected at least 30 zh rules, got ${zh.length}`);
  assert.equal(zh.length, 39);
});

test("17 realistic Mandarin drafts flag the new habits, stay quiet on the edit and keep facts", () => {
  for (const d of drafts) {
    const before = inspect(d.before, { lang: "zh", mode: "general" });
    const after = inspect(d.after, { lang: "zh", mode: "general" });
    const found = new Set(before.findings.map((f) => f.rule));
    for (const id of d.rules) assert.ok(found.has(id), `${d.id}: expected ${id}, got ${[...found].join(", ")}`);
    for (const id of d.rules) assert.ok(!after.findings.some((f) => f.rule === id), `${d.id}: ${id} still fires on the edit`);
    assert.ok(after.score < before.score, `${d.id}: score did not drop (${before.score} -> ${after.score})`);
    const facts = compare(d.before, d.after);
    assert.equal(facts.changed, 0, `${d.id}: ${JSON.stringify(facts.items)}`);
    for (const kind of ["qualifier", "date", "modality"]) assert.ok(!facts.items.some((x) => x.kind === kind), `${d.id}: ${kind} changed: ${JSON.stringify(facts.items)}`);
    for (const p of d.keep) assert.match(d.after, new RegExp(p), `${d.id}: kept fact missing: ${p}`);
  }
});

test("casual Mandarin edits keep particles and slang while removing template habits", () => {
  const casual = [
    {
      id: "food-caption",
      rule: "zh-video-bait",
      before: "姐妹们！楼下新开的牛肉面真的绝了，汤底熬了 8 小时，一碗 18 块，加面免费，还送卤蛋。老板人超好，xswl！看到最后记得点赞关注，一键三连哦！",
      after: "姐妹们！楼下新开的牛肉面真的绝了，汤底熬了 8 小时，一碗 18 块，加面免费，还送卤蛋。老板人超好，xswl！",
      keep: ["姐妹们", "绝了", "xswl", "8 小时", "18 块", "免费", "卤蛋"],
    },
    {
      id: "hiking-chat",
      rule: "zh-hope-ending",
      before: "家人们谁懂啊！周末去爬山忘带充电宝，真的会谢，手机只剩 12%，缆车还要 20 分钟。总之，这次经历让我明白了出门前一定要检查必备物品。希望这篇分享能帮到你们！",
      after: "家人们谁懂啊！周末去爬山忘带充电宝，真的会谢，手机只剩 12%，缆车还要 20 分钟。",
      keep: ["家人们谁懂啊", "会谢", "12%", "20 分钟"],
    },
    {
      id: "cafe-post",
      rule: "zh-empty-cta",
      before: "周末去试了新开的咖啡店，手冲 32 块，豆子偏酸，甜点一般。你怎么看？欢迎在评论区留言，点赞关注不迷路！",
      after: "周末去试了新开的咖啡店，手冲 32 块，豆子偏酸，甜点一般，下次换一家。",
      keep: ["周末", "32 块", "偏酸"],
    },
  ];
  for (const d of casual) {
    const before = inspect(d.before, { lang: "zh", mode: "content" }), after = inspect(d.after, { lang: "zh", mode: "content" });
    assert.ok(before.findings.some((f) => f.rule === d.rule), `${d.id}: ${d.rule} should fire, got ${before.findings.map((f) => f.rule).join(", ")}`);
    assert.ok(!after.findings.some((f) => f.rule === d.rule), `${d.id}: ${d.rule} still fires`);
    assert.ok(after.score <= before.score, `${d.id}: score rose (${before.score} -> ${after.score})`);
    for (const p of d.keep) assert.ok(d.after.includes(p), `${d.id}: kept voice marker missing: ${p}`);
    const facts = compare(d.before, d.after);
    assert.equal(facts.changed, 0, `${d.id}: ${JSON.stringify(facts.items)}`);
    for (const kind of ["qualifier", "date", "modality"]) assert.ok(!facts.items.some((x) => x.kind === kind), `${d.id}: ${kind} changed: ${JSON.stringify(facts.items)}`);
  }
});

test("substantive Mandarin limits and warnings are not flagged as chatbot boilerplate", () => {
  const substantive = inspect("以上数据截至 2025 年 12 月，样本只覆盖三个城市，不能代表全国。这份合同需要法务确认。如有胸痛、呼吸困难等症状，请立即拨打急救电话。", { lang: "zh", mode: "general" });
  assert.ok(!substantive.findings.some((f) => f.rule === "zh-ai-disclaimer"));
  const boilerplate = inspect("以上内容仅供参考，希望以上内容对您有帮助。", { lang: "zh", mode: "general" });
  assert.ok(boilerplate.findings.some((f) => f.rule === "zh-ai-disclaimer"));
});
