(() => {
  const initializeCertificationTabs = () => {
    const section = document.querySelector(".certification-section");
    if (!section) return;

    const tabs = Array.from(section.querySelectorAll("[data-cert-tab]"));
    const panels = Array.from(section.querySelectorAll("[data-cert-panel]"));
    if (!tabs.length || !panels.length) return;

    const activateTab = (tab, moveFocus = false) => {
      const selectedCategory = tab.dataset.certTab;

      tabs.forEach((item) => {
        const isSelected = item === tab;
        item.classList.toggle("is-active", isSelected);
        item.setAttribute("aria-selected", String(isSelected));
        item.tabIndex = isSelected ? 0 : -1;
      });

      panels.forEach((panel) => {
        panel.hidden = panel.dataset.certPanel !== selectedCategory;
      });

      if (moveFocus) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab));
      tab.addEventListener("keydown", (event) => {
        let nextIndex;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = tabs.length - 1;
        if (nextIndex === undefined) return;

        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      });
    });

    activateTab(tabs.find((tab) => tab.getAttribute("aria-selected") === "true") || tabs[0]);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeCertificationTabs, { once: true });
  } else {
    initializeCertificationTabs();
  }
})();
