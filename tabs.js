const tabList = document.querySelector(".page-tabs");
const tabs = Array.from(tabList.querySelectorAll(".page-tab"));
const panels = tabs.map((tab) => document.querySelector(tab.hash));

tabList.setAttribute("role", "tablist");

tabs.forEach((tab, index) => {
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panels[index].id);
  panels[index].setAttribute("role", "tabpanel");
  panels[index].setAttribute("aria-labelledby", tab.id);
  panels[index].tabIndex = 0;
});

function selectTab(index) {
  tabs.forEach((tab, tabIndex) => {
    const selected = tabIndex === index;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[tabIndex].hidden = !selected;
  });
}

function selectTabFromLocation() {
  const index = tabs.findIndex((tab) => tab.hash === window.location.hash);
  selectTab(index < 0 ? 0 : index);
}

function activateTab(index) {
  if (window.location.hash !== tabs[index].hash) {
    window.history.pushState(null, "", tabs[index].hash);
  }
  selectTab(index);
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    activateTab(index);
  });

  tab.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    let nextIndex;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % tabs.length;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + tabs.length) % tabs.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabs.length - 1;
        break;
      case " ":
        event.preventDefault();
        activateTab(index);
        return;
      default:
        return;
    }

    event.preventDefault();
    activateTab(nextIndex);
    tabs[nextIndex].focus();
  });
});

window.addEventListener("popstate", selectTabFromLocation);
window.addEventListener("hashchange", selectTabFromLocation);
selectTabFromLocation();
