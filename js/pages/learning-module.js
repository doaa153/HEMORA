import {
  donationContent,
  transfusionContent,
  initializeDonationQuiz,
  initializeTransfusionQuiz,
} from "../../data/learning-content.js";

document.addEventListener("DOMContentLoaded", () => {
  const modules = {
    donation: {
      label: "MODULE 01",
      title: "Blood Donation",
      description: "Learn the essentials of safe blood donation.",
      icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5S12 29 12 41a20 20 0 0 0 40 0C52 29 32 5 32 5Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M32 29v18M23 38h18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
      topics: [
        {
          id: "donation-overview",
          title: "Overview & Types of Donation",
          introduction:
            "An introduction to blood donation and its different types.",
        },
        {
          id: "donor-eligibility",
          title: "Donor Eligibility Criteria",
          introduction:
            "Explore the general criteria used in donor assessment.",
        },
        {
          id: "donation-deferral",
          title: "Deferral Conditions",
          introduction: "Learn about temporary and permanent donor deferral.",
        },
        {
          id: "donation-procedure",
          title: "Donation Procedure",
          introduction:
            "Discover the main stages of the blood donation process.",
        },
        {
          id: "donation-quiz",
          title: "Knowledge Check",
          introduction:
            "Review your understanding of the blood donation module.",
        },
      ],
    },
    transfusion: {
      label: "MODULE 02",
      title: "Blood Transfusion",
      description:
        "Understand blood components, transfusion practices, and nursing care.",
      icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M21 8h22v31a11 11 0 0 1-22 0V8Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M21 29h22M27 39h10M32 50v6m0 0h-8m8 0h8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
      topics: [
        {
          id: "blood-components",
          title: "Blood Components",
          introduction:
            "Explore the main blood components and their clinical uses.",
        },
        {
          id: "transfusion-procedure",
          title: "Transfusion Procedure",
          introduction: "Understand the stages involved in blood transfusion.",
        },
        {
          id: "nursing-responsibilities",
          title: "Nursing Responsibilities",
          introduction:
            "Review nursing responsibilities before, during, and after transfusion.",
        },
        {
          id: "transfusion-complications",
          title: "Transfusion Complications",
          introduction:
            "Learn about transfusion complications, their signs, and management.",
        },
        {
          id: "transfusion-video-quiz",
          title: "Educational Video & Quiz",
          introduction: "Watch the educational video and test your knowledge.",
        },
      ],
    },
  };

  const params = new URLSearchParams(window.location.search);
  const requestedModule = params.get("module");
  const moduleKey = modules[requestedModule] ? requestedModule : "donation";
  const moduleData = modules[moduleKey];
  document.body.dataset.module = moduleKey;
  const contentMap =
    moduleKey === "transfusion" ? transfusionContent : donationContent;

  const topicsList = document.getElementById("topics-list");
  const topicNumber = document.getElementById("topic-number");
  const topicTitle = document.getElementById("topic-title");
  const topicIntroduction = document.getElementById("topic-introduction");
  const topicBody = document.getElementById("topic-body");
  const completeButton = document.getElementById("complete-topic-button");
  const completedLabel = document.getElementById("topic-completed-label");
  const previousButton = document.getElementById("previous-topic");
  const nextButton = document.getElementById("next-topic");
  const moduleLabel = document.getElementById("module-label");
  const moduleTitle = document.getElementById("module-title");
  const moduleDescription = document.getElementById("module-description");
  const moduleHeroIcon = document.getElementById("module-hero-icon");
  let currentTopicIndex = 0;

  const requiredElements = [
    topicsList,
    topicNumber,
    topicTitle,
    topicIntroduction,
    topicBody,
    completeButton,
    completedLabel,
    previousButton,
    nextButton,
    moduleLabel,
    moduleTitle,
    moduleDescription,
    moduleHeroIcon,
  ];
  if (requiredElements.some((element) => !element)) {
    console.error("HEMORA: One or more learning module elements are missing.");
    return;
  }

  const STORAGE_KEY = "hemoraCompletedTopics";
  function getCompletedTopics() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      console.error("Could not read saved progress:", error);
      return [];
    }
  }
  function saveCompletedTopics(topics) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(topics));
    } catch (error) {
      console.error("Could not save progress:", error);
    }
  }
  function isTopicCompleted(topicId) {
    return getCompletedTopics().includes(topicId);
  }

  moduleLabel.textContent = moduleData.label;
  moduleTitle.textContent = moduleData.title;
  moduleDescription.textContent = moduleData.description;
  moduleHeroIcon.innerHTML = moduleData.icon;
  document.title = `${moduleData.title} | HEMORA`;

  function renderSidebar() {
    const completedTopics = getCompletedTopics();
    topicsList.innerHTML = moduleData.topics
      .map((topic, index) => {
        const isActive = index === currentTopicIndex;
        const isCompleted = completedTopics.includes(topic.id);
        return `<button type="button" class="topic-sidebar-item ${isActive ? "is-active" : ""} ${isCompleted ? "is-completed" : ""}" data-topic-index="${index}" ${isActive ? 'aria-current="step"' : ""}><span class="topic-index">${isCompleted ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>` : String(index + 1).padStart(2, "0")}</span><span class="topic-sidebar-name">${topic.title}</span></button>`;
      })
      .join("");
    topicsList.querySelectorAll("[data-topic-index]").forEach((button) => {
      button.addEventListener("click", () => {
        currentTopicIndex = Number(button.dataset.topicIndex);
        renderCurrentTopic();
        scrollToTopicTop();
      });
    });
  }

  function updateProgress() {
    const completedTopics = getCompletedTopics();
    const completedCount = moduleData.topics.filter((topic) =>
      completedTopics.includes(topic.id),
    ).length;
    const percentage = Math.round(
      (completedCount / moduleData.topics.length) * 100,
    );
    const progressText = document.getElementById("module-progress-text");
    const progressPercent = document.getElementById("module-progress-percent");
    const progressFill = document.getElementById("module-progress-fill");
    const sidebarCount = document.getElementById("sidebar-completion-count");
    if (progressText)
      progressText.textContent = `${completedCount} of ${moduleData.topics.length} topics completed`;
    if (progressPercent) progressPercent.textContent = `${percentage}%`;
    if (progressFill) progressFill.style.width = `${percentage}%`;
    if (sidebarCount)
      sidebarCount.textContent = `${completedCount} / ${moduleData.topics.length} Completed`;
  }

  function renderTopicContent(topic) {
    const renderer = contentMap[topic.id];
    return renderer
      ? renderer()
      : `<div class="topic-placeholder"><h3>${topic.title}</h3><p>The educational content for this topic will be added soon.</p></div>`;
  }

  function renderCurrentTopic() {
    const topic = moduleData.topics[currentTopicIndex];
    const completed = isTopicCompleted(topic.id);
    topicNumber.textContent = `TOPIC ${String(currentTopicIndex + 1).padStart(2, "0")}`;
    topicTitle.textContent = topic.title;
    topicIntroduction.textContent = topic.introduction;
    topicBody.innerHTML = renderTopicContent(topic);
    if (topic.id === "donation-quiz") initializeDonationQuiz(topicBody);
    if (topic.id === "transfusion-video-quiz")
      initializeTransfusionQuiz(topicBody);
    completeButton.classList.toggle("is-completed", completed);
    completeButton.innerHTML = completed
      ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> Completed`
      : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> Mark as Completed`;
    completedLabel.classList.toggle("is-visible", completed);
    previousButton.disabled = currentTopicIndex === 0;
    nextButton.disabled = currentTopicIndex === moduleData.topics.length - 1;
    renderSidebar();
    updateProgress();
  }

  completeButton.addEventListener("click", () => {
    const topic = moduleData.topics[currentTopicIndex];
    const completedTopics = getCompletedTopics();
    const index = completedTopics.indexOf(topic.id);
    if (index === -1) completedTopics.push(topic.id);
    else completedTopics.splice(index, 1);
    saveCompletedTopics(completedTopics);
    renderCurrentTopic();
  });

  function scrollToTopicTop() {
    const topicSection = document.getElementById("topic-title") || topicBody;
    topicSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  previousButton.addEventListener("click", () => {
    if (currentTopicIndex > 0) {
      currentTopicIndex--;
      renderCurrentTopic();
      scrollToTopicTop();
    }
  });
  nextButton.addEventListener("click", () => {
    if (currentTopicIndex < moduleData.topics.length - 1) {
      currentTopicIndex++;
      renderCurrentTopic();
      scrollToTopicTop();
    }
  });

  renderCurrentTopic();
});
