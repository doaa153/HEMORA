document.addEventListener("DOMContentLoaded", () => {
  // Each module contains five topics.
  const modules = {
    donation: [
      "donation-overview",
      "donor-eligibility",
      "donation-deferral",
      "donation-procedure",
      "donation-quiz",
    ],

    transfusion: [
      "blood-components",
      "transfusion-procedure",
      "nursing-responsibilities",
      "transfusion-complications",
      "transfusion-video-quiz",
    ],
  };

  // Read completed topics from localStorage.
  function getCompletedTopics() {
    try {
      const saved = JSON.parse(localStorage.getItem("hemoraCompletedTopics"));

      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      return [];
    }
  }

  const completedTopics = getCompletedTopics();

  // Calculate module progress.
  function updateModuleProgress(moduleName, topicIds) {
    const completedCount = topicIds.filter((topicId) =>
      completedTopics.includes(topicId),
    ).length;

    const percentage = (completedCount / topicIds.length) * 100;

    const countElement = document.getElementById(
      `${moduleName}-progress-count`,
    );

    const barElement = document.getElementById(`${moduleName}-progress-bar`);

    if (countElement) {
      countElement.textContent = `${completedCount} / ${topicIds.length}`;
    }

    if (barElement) {
      barElement.style.width = `${percentage}%`;
    }

    return completedCount;
  }

  // Update both modules.
  const donationCompleted = updateModuleProgress("donation", modules.donation);

  const transfusionCompleted = updateModuleProgress(
    "transfusion",
    modules.transfusion,
  );

  // Update overall progress.
  const totalTopics = modules.donation.length + modules.transfusion.length;

  const totalCompleted = donationCompleted + transfusionCompleted;

  const overallPercentage = Math.round((totalCompleted / totalTopics) * 100);

  const overallPercentElement = document.getElementById(
    "overall-progress-percent",
  );

  const overallCountElement = document.getElementById("overall-progress-count");

  const overallBarElement = document.getElementById("overall-progress-bar");

  const overallStatusElement = document.getElementById(
    "overall-progress-status",
  );

  if (overallPercentElement) {
    overallPercentElement.textContent = `${overallPercentage}%`;
  }

  if (overallCountElement) {
    overallCountElement.textContent = `${totalCompleted} of ${totalTopics} topics completed`;
  }

  if (overallBarElement) {
    overallBarElement.style.width = `${overallPercentage}%`;
  }

  if (overallStatusElement) {
    if (overallPercentage === 100) {
      overallStatusElement.textContent = "All topics completed!";
    } else if (overallPercentage > 0) {
      overallStatusElement.textContent = "Great progress!";
    } else {
      overallStatusElement.textContent = "Just getting started";
    }
  }
});
