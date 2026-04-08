const glossary = {
  "SCADA":
    "SCADA is the control system that monitors substations and key grid equipment in real time. It tells operators what the network is doing right now and supports safe operating decisions.",
  "AMI":
    "AMI stands for Advanced Metering Infrastructure. It is the digital meter ecosystem that can send detailed usage and tamper information back to the utility.",
  "Non-Technical Loss (NTL)":
    "Non-Technical Loss means electricity that is paid for by the utility but not billed or collected because of theft, tampering, or process failures. It is different from engineering losses in wires and transformers.",
  "Feature Store":
    "A Feature Store is a shared library of model inputs. It helps keep training data and live scoring data consistent so models behave more reliably in production.",
  "SHAP values":
    "SHAP values explain which inputs pushed a model toward a high or low risk score. In practice, they turn a prediction into a short, understandable reason.",
  "Isolation Forest":
    "Isolation Forest is an anomaly-detection model that finds unusual records without needing many labeled examples. It is useful early in a project when confirmed fraud cases are still limited.",
  "LightGBM":
    "LightGBM is a fast machine-learning model that works well on structured utility data. It is strong at ranking risk once the platform has enough labeled inspection outcomes.",
  "Lakehouse":
    "A Lakehouse combines raw-data flexibility with warehouse-style organization and governance. It lets the team keep source data, cleaned data, and analytics-ready data in one platform.",
  "Kafka":
    "Kafka is a streaming backbone that moves data from many systems into a shared pipeline. It helps the platform handle continuous feeds without tightly coupling every source to every application.",
  "CDC":
    "CDC stands for Change Data Capture. It copies updates from a source database as they happen, so the platform can stay current without repeatedly reloading full tables.",
  "Volt/VAR optimization":
    "Volt/VAR optimization adjusts voltage and reactive power settings to reduce losses and improve feeder efficiency. It aims to keep service quality inside safe limits while wasting less energy.",
  "CVR":
    "CVR stands for Conservation Voltage Reduction. It lowers excess voltage within acceptable limits so customers still receive proper service while overall demand falls slightly.",
  "State Estimation":
    "State Estimation infers likely grid conditions in places where sensors are missing. It combines measurements, network topology, and physics to create a fuller operating picture.",
  "PURC":
    "PURC is Ghana's Public Utilities Regulatory Commission. It oversees utility performance, tariff matters, and the accountability standards ECG must meet.",
  "Act 843":
    "Act 843 refers to Ghana's Data Protection Act, 2012. It sets rules for how personal data should be collected, secured, used, and governed."
};

const deck = new Reveal({
  hash: true,
  controls: true,
  progress: true,
  slideNumber: "c/t",
  transition: "fade",
  backgroundTransition: "fade",
  center: false,
  margin: 0.05
});

deck.initialize();

function bindTooltips() {
  const nodes = document.querySelectorAll("[data-term]");

  nodes.forEach((node) => {
    const term = node.getAttribute("data-term");
    const content = glossary[term];

    if (!content) {
      return;
    }

    tippy(node, {
      content,
      theme: "ecg",
      maxWidth: 320,
      arrow: true,
      placement: "top",
      duration: [160, 100],
      delay: [80, 20]
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bindTooltips);
} else {
  bindTooltips();
}
