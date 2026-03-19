const elements = {
  serviceLane: document.querySelector("#serviceLane"),
  commercialMode: document.querySelector("#commercialMode"),
  baseRate: document.querySelector("#baseRate"),
  hours: document.querySelector("#hours"),
  urgency: document.querySelector("#urgency"),
  trustScore: document.querySelector("#trustScore"),
  trustValue: document.querySelector("#trustValue"),
  decisionFriction: document.querySelector("#decisionFriction"),
  supportWindow: document.querySelector("#supportWindow"),
  revisions: document.querySelector("#revisions"),
  buyerPosture: document.querySelector("#buyerPosture"),
  outcome: document.querySelector("#outcome"),
  deliverables: document.querySelector("#deliverables"),
  layers: [...document.querySelectorAll('.stack input[type="checkbox"]')],
  leanPrice: document.querySelector("#leanPrice"),
  anchorPrice: document.querySelector("#anchorPrice"),
  plusPrice: document.querySelector("#plusPrice"),
  leanMeta: document.querySelector("#leanMeta"),
  anchorMeta: document.querySelector("#anchorMeta"),
  plusMeta: document.querySelector("#plusMeta"),
  scopePosture: document.querySelector("#scopePosture"),
  paymentPlan: document.querySelector("#paymentPlan"),
  changeRule: document.querySelector("#changeRule"),
  riskNote: document.querySelector("#riskNote"),
  clientSummary: document.querySelector("#clientSummary"),
  copySummary: document.querySelector("#copySummary"),
  walletAddress: document.querySelector("#walletAddress"),
  copyWallet: document.querySelector("#copyWallet")
};

const modeFactor = {
  project: 1,
  sprint: 1.06,
  hybrid: 1.12
};

const urgencyFactor = {
  normal: 1,
  tight: 1.14,
  rush: 1.3
};

const trustFactor = {
  1: 0.9,
  2: 0.96,
  3: 1,
  4: 1.08,
  5: 1.15
};

const frictionFactor = {
  low: 0.95,
  medium: 1,
  high: 1.12
};

const supportFactor = {
  none: 1,
  short: 1.05,
  medium: 1.1,
  long: 1.18
};

const buyerFactor = {
  budget: 0.93,
  balanced: 1,
  premium: 1.12
};

const serviceMeta = {
  "offer rebuild": "a sharper positioning path with cleaner buyer clarity",
  "launch sprint": "a launch-focused path with visible delivery momentum",
  "automation build": "an automation path tied to labor reduction",
  "conversion cleanup": "a conversion path built around faster wins",
  "analytics setup": "a reporting path with better decision visibility",
  "retainer kickoff": "a kickoff path that can expand into recurring work"
};

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(Math.round(value));
}

function titleCase(text) {
  return text
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function buildScopePosture(buyerPosture, commercialMode, serviceLane) {
  if (buyerPosture === "budget") {
    return "Anchor should feel like the safe decision while Lean is obviously narrower, so discount pressure does not spill into the middle option.";
  }

  if (commercialMode === "hybrid") {
    return `Anchor should frame ${serviceMeta[serviceLane]}, while Clause Plus protects the price of broader access and extra handling.`;
  }

  return "Keep Anchor as the default recommendation, make Lean visibly smaller, and let Clause Plus carry the price of speed and broader support.";
}

function buildPaymentPlan(commercialMode, anchor) {
  if (commercialMode === "hybrid") {
    return `Suggested plan: 50% upfront ${formatMoney(anchor * 0.5)}, 30% implementation ${formatMoney(anchor * 0.3)}, and 20% support release ${formatMoney(anchor * 0.2)}.`;
  }

  if (commercialMode === "sprint") {
    return `Suggested plan: 60% upfront ${formatMoney(anchor * 0.6)} and 40% on delivery ${formatMoney(anchor * 0.4)}.`;
  }

  return `Suggested plan: 50% deposit ${formatMoney(anchor * 0.5)}, 30% midpoint ${formatMoney(anchor * 0.3)}, and 20% final ${formatMoney(anchor * 0.2)}.`;
}

function buildChangeRule(decisionFriction, revisions, supportWindow) {
  if (decisionFriction === "high") {
    return "Extra review cycles, new approval paths, or conflicting stakeholder input convert into paid change orders instead of silent rework.";
  }

  if (Number(revisions) >= 3) {
    return "Anything beyond the agreed revision rounds is quoted separately rather than absorbed into the original price.";
  }

  if (supportWindow === "long") {
    return "The support window covers fixes and tuning only. New deliverables, new assets, or fresh strategy requests become a separate quote.";
  }

  return "Anything outside the listed deliverables, support window, or revision rounds becomes paid overflow instead of free labor.";
}

function buildRiskNote(urgency, trustScore, buyerPosture) {
  if (urgency === "rush") {
    return "Rush timing is the main risk. Keep the premium visible and lock feedback windows before confirming dates.";
  }

  if (Number(trustScore) <= 2) {
    return "Trust is still light, so sell clarity, speed, and execution quality instead of aggressive outcome claims.";
  }

  if (buyerPosture === "budget") {
    return "Budget pressure is the main commercial risk. Keep the cheaper option narrow so discount pressure does not erode the middle tier.";
  }

  return "Primary risk is quiet scope expansion after verbal alignment. Keep written boundaries explicit and redirect extras into a paid lane.";
}

function calculateScope() {
  const serviceLane = elements.serviceLane.value;
  const commercialMode = elements.commercialMode.value;
  const baseRate = Number(elements.baseRate.value) || 0;
  const hours = Number(elements.hours.value) || 0;
  const urgency = elements.urgency.value;
  const trustScore = elements.trustScore.value;
  const decisionFriction = elements.decisionFriction.value;
  const supportWindow = elements.supportWindow.value;
  const revisions = Number(elements.revisions.value);
  const buyerPosture = elements.buyerPosture.value;
  const outcome = elements.outcome.value.trim();
  const deliverables = elements.deliverables.value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const layers = elements.layers.filter((item) => item.checked).map((item) => item.value);

  const shapedBase =
    baseRate *
    hours *
    modeFactor[commercialMode] *
    urgencyFactor[urgency] *
    trustFactor[trustScore] *
    frictionFactor[decisionFriction] *
    supportFactor[supportWindow] *
    buyerFactor[buyerPosture];
  const revisionLoad = 1 + Math.max(0, revisions - 2) * 0.06;
  const layerValue = layers.length * Math.max(baseRate * 1.05, 175);
  const anchor = shapedBase * revisionLoad + layerValue;
  const lean = anchor * 0.74;
  const plus = anchor * 1.36 + baseRate * 3;

  elements.trustValue.textContent = `${trustScore} / 5`;
  elements.leanPrice.textContent = formatMoney(lean);
  elements.anchorPrice.textContent = formatMoney(anchor);
  elements.plusPrice.textContent = formatMoney(plus);

  elements.leanMeta.textContent = "Narrowest path with fewer layers and tighter approvals.";
  elements.anchorMeta.textContent = `Best anchor for ${serviceMeta[serviceLane]}.`;
  elements.plusMeta.textContent = "Adds faster handling, wider support, and stronger change protection.";

  elements.scopePosture.textContent = buildScopePosture(
    buyerPosture,
    commercialMode,
    serviceLane
  );
  elements.paymentPlan.textContent = buildPaymentPlan(commercialMode, anchor);
  elements.changeRule.textContent = buildChangeRule(
    decisionFriction,
    revisions,
    supportWindow
  );
  elements.riskNote.textContent = buildRiskNote(urgency, trustScore, buyerPosture);

  elements.clientSummary.value = [
    `Recommended commercial structure for ${serviceLane}:`,
    ``,
    `Main outcome: ${outcome || "Clarify the client outcome before sending the summary."}`,
    `Core deliverables: ${deliverables.length ? deliverables.slice(0, 5).join(", ") : "To be defined"}.`,
    ``,
    `Scope paths:`,
    `Lean ${formatMoney(lean)} for a narrower version of the work.`,
    `Anchor ${formatMoney(anchor)} as the recommended path.`,
    `Clause Plus ${formatMoney(plus)} for faster access and broader support.`,
    ``,
    `Scope posture: ${buildScopePosture(buyerPosture, commercialMode, serviceLane)}`,
    `Payment plan: ${buildPaymentPlan(commercialMode, anchor)}`,
    `Change rule: ${buildChangeRule(decisionFriction, revisions, supportWindow)}`,
    `Risk note: ${buildRiskNote(urgency, trustScore, buyerPosture)}`,
    `Visible layers: ${layers.length ? layers.map(titleCase).join(", ") : "None selected yet"}.`,
    `Commercial framing: keep Anchor as the safest buying choice, make Lean clearly narrower, and let Clause Plus protect the price of speed and extra access.`
  ].join("\n");
}

async function copyText(text, button) {
  const original = button.textContent;

  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "Copied";
  } catch (error) {
    button.textContent = "Copy failed";
  }

  window.setTimeout(() => {
    button.textContent = original;
  }, 1200);
}

[
  elements.serviceLane,
  elements.commercialMode,
  elements.baseRate,
  elements.hours,
  elements.urgency,
  elements.trustScore,
  elements.decisionFriction,
  elements.supportWindow,
  elements.revisions,
  elements.buyerPosture,
  elements.outcome,
  elements.deliverables,
  ...elements.layers
].forEach((element) => {
  element.addEventListener("input", calculateScope);
  element.addEventListener("change", calculateScope);
});

elements.copySummary.addEventListener("click", () => {
  copyText(elements.clientSummary.value, elements.copySummary);
});

elements.copyWallet.addEventListener("click", () => {
  copyText(elements.walletAddress.textContent.trim(), elements.copyWallet);
});

calculateScope();
