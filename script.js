const taskbar = document.querySelector(".taskbar");
const windows = document.querySelectorAll(".theme-wrapper");
const startBtn = document.querySelector(".start-btn");
const startMenu = document.getElementById("start-menu");

let activeWindow = null;
let isDragging = false;
let startMouseX = 0;
let startMouseY = 0;
let startWindowX = 0;
let startWindowY = 0;

windows.forEach((win) => {
  const titleBar = win.querySelector(".title-bar");
  const startDrag = (e) => {
    isDragging = true;
    activeWindow = win;
    startMouseX = e.clientX;
    startMouseY = e.clientY;
    startWindowX = win.offsetLeft;
    startWindowY = win.offsetTop;

    document
      .querySelectorAll(".theme-wrapper")
      .forEach((w) => (w.style.zIndex = 100));
    win.style.zIndex = 2000;
  };

  titleBar.addEventListener("pointerdown", startDrag);
});

const dragMove = (e) => {
  if (!isDragging || !activeWindow) return;

  let newX = startWindowX + (e.clientX - startMouseX);
  let newY = startWindowY + (e.clientY - startMouseY);

  let maxX = window.innerWidth - activeWindow.offsetWidth;
  let maxY =
    window.innerHeight - activeWindow.offsetHeight - taskbar.offsetHeight;

  newX = Math.max(0, Math.min(newX, maxX));
  newY = Math.max(0, Math.min(newY, maxY));
  activeWindow.style.left = newX + "px";
  activeWindow.style.top = newY + "px";
};

document.addEventListener("pointermove", dragMove);

const dragEnd = () => {
  isDragging = false;
  activeWindow = null;
};

document.addEventListener("pointerup", dragEnd);

const closeBtn = document.getElementById("close-btn");
const bsod = document.getElementById("bsod");
closeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  bsod.style.display = "block";
});

document.addEventListener("keydown", () => {
  if (bsod.style.display === "block") {
    bsod.style.display = "none";
  }
});

bsod.addEventListener("click", () => {
  if (bsod.style.display === "block") {
    bsod.style.display = "none";
  }
});

function updateTime() {
  const clock = document.getElementById("clock");
  const now = new Date();
  clock.innerText = now.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

updateTime();
setInterval(updateTime, 1000);

const appLinks = document.querySelectorAll(".app-link");
const popupTemplate = document.getElementById("coming-soon-popup");

let popupSpawnCount = 0;

appLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const appName = link.querySelector("span").innerText;

    const popupId = "popup-" + appName.replace(/\s+/g, "-").toLowerCase();

    const existingPopup = document.getElementById(popupId);
    if (existingPopup) {
      existingPopup.remove();
    }

    const newWindow = popupTemplate.cloneNode(true);
    newWindow.id = popupId;
    newWindow.style.display = "block";

    newWindow.querySelector(".title-text").innerText = appName + ".exe";
    newWindow.querySelector("main p").innerHTML =
      `<b>${appName}</b> is not available right now.<br><br>Coming soon!`;

    document.body.appendChild(newWindow);

    popupSpawnCount++;
    let cascadeOffset = (popupSpawnCount % 10) * 20;
    let idealX =
      (window.innerWidth > 768
        ? window.innerWidth * 0.35
        : window.innerWidth * 0.05) + cascadeOffset;
    let idealY =
      (window.innerWidth > 768
        ? window.innerHeight * 0.3
        : window.innerHeight * 0.1) + cascadeOffset;

    let maxX = window.innerWidth - newWindow.offsetWidth;
    let maxY =
      window.innerHeight - newWindow.offsetHeight - taskbar.offsetHeight;

    newWindow.style.left = Math.max(0, Math.min(idealX, maxX)) + "px";
    newWindow.style.top = Math.max(0, Math.min(idealY, maxY)) + "px";

    newWindow
      .querySelector(".title-buttons button")
      .addEventListener("click", () => {
        newWindow.remove();
      });

    const titleBar = newWindow.querySelector(".title-bar");
    const startDragPopup = (e) => {
      isDragging = true;
      activeWindow = newWindow;
      startMouseX = e.clientX;
      startMouseY = e.clientY;
      startWindowX = newWindow.offsetLeft;
      startWindowY = newWindow.offsetTop;

      document
        .querySelectorAll(".theme-wrapper")
        .forEach((w) => (w.style.zIndex = 100));
      newWindow.style.zIndex = 2000;
    };

    titleBar.addEventListener("pointerdown", startDragPopup);

    document
      .querySelectorAll(".theme-wrapper")
      .forEach((w) => (w.style.zIndex = 100));
    newWindow.style.zIndex = 2000;
  });
});

startBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (startMenu.style.display === "flex") {
    startMenu.style.display = "none";
  } else {
    startMenu.style.display = "flex";
  }
});

document.addEventListener("click", (e) => {
  if (startMenu.style.display === "flex" && !startMenu.contains(e.target)) {
    startMenu.style.display = "none";
  }
});

const menuAbout = document.getElementById("menu-about");
const aboutWindow = document.getElementById("about-me-window");
const closeAboutBtn = document.getElementById("close-about-btn");

menuAbout.addEventListener("click", () => {
  aboutWindow.style.display = "block";
  startMenu.style.display = "none";

  document
    .querySelectorAll(".theme-wrapper")
    .forEach((w) => (w.style.zIndex = 100));
  aboutWindow.style.zIndex = 2000;
});

closeAboutBtn.addEventListener("click", () => {
  aboutWindow.style.display = "none";
});

const menuExperience = document.getElementById("menu-experience");
const experienceWindow = document.getElementById("experience-window");
const closeExperienceBtn = document.getElementById("close-experience-btn");

menuExperience.addEventListener("click", () => {
  experienceWindow.style.display = "block";
  startMenu.style.display = "none";

  document
    .querySelectorAll(".theme-wrapper")
    .forEach((w) => (w.style.zIndex = 100));
  experienceWindow.style.zIndex = 2000;
});

closeExperienceBtn.addEventListener("click", () => {
  experienceWindow.style.display = "none";
});

const menuProjects = document.getElementById("menu-projects");

menuProjects.addEventListener("click", () => {
  vscodeWindow.style.display = "block";
  startMenu.style.display = "none";

  document
    .querySelectorAll(".theme-wrapper")
    .forEach((w) => (w.style.zIndex = 100));
  vscodeWindow.style.zIndex = 2000;
});

const vscodeIcon = document.getElementById("icon-vscode");
const vscodeWindow = document.getElementById("vscode-window");
const closeVscodeBtn = document.getElementById("close-vscode-btn");

vscodeIcon.addEventListener("click", () => {
  vscodeWindow.style.display = "block";

  document
    .querySelectorAll(".theme-wrapper")
    .forEach((w) => (w.style.zIndex = 100));
  vscodeWindow.style.zIndex = 2000;
});

closeVscodeBtn.addEventListener("click", () => {
  vscodeWindow.style.display = "none";
  resetVscode();
});

const projectData = {
  welcome:
    "Welcome to my personal website! This is a web development project that I created using HTML, CSS, and JavaScript. It is a simple website that showcases my skills and projects. The source code is available for download.",
  astrobie:
    "Astrobie is a PCB design project that I created using KiCad. It is a small, compact board that can be used for various applications. The design files are available for download.",
  "the-gate":
    "The Gate is a web development project that I created using HTML, CSS, and JavaScript. It is a simple website that showcases my skills and projects. The source code is available for download.",
  "personal-website":
    "This personal website is a web development project that I created using HTML, CSS, and JavaScript. It is a simple website that showcases my skills and projects. The source code is available for download.",
};

const projectFiles = document.querySelectorAll(".project-file");
const tabsContainer = document.getElementById("vscode-tabs");
let openTabs = [];
const codeContent = document.getElementById("vscode-content");

function openTab(key, fileName) {
  if (!openTabs.includes(key)) {
    openTabs.push(key);
    const newTab = document.createElement("span");
    newTab.className = "vscode-tab";
    newTab.dataset.project = key;

    const tabLabel = document.createElement("span");
    tabLabel.innerText = fileName;

    const closeBtn = document.createElement("span");
    closeBtn.className = "close-tab-btn";
    closeBtn.innerText = "×";

    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeTab(key, newTab);
    });

    newTab.appendChild(tabLabel);
    newTab.appendChild(closeBtn);

    newTab.addEventListener("click", () => {
      openTab(key, fileName);
    });
    tabsContainer.appendChild(newTab);
  }

  tabsContainer.querySelectorAll(".vscode-tab").forEach((tab) => {
    tab.classList.toggle("active-tab", tab.dataset.project === key);
  });
  codeContent.innerHTML = `<p>${projectData[key]}</p>`;
}

function closeTab(key, tabElement) {
  const index = openTabs.indexOf(key);
  if (index > -1) {
    openTabs.splice(index, 1);
  }

  const wasActive = tabElement.classList.contains("active-tab");
  tabElement.remove();

  if (openTabs.length === 0) {
    codeContent.innerHTML = `<p style="color: #969696;">No files open. Click on a project file to open it.</p>`;
  } else if (wasActive) {
    const nextKey = openTabs[Math.min(index, openTabs.length - 1)];
    const nextTab = tabsContainer.querySelector(`[data-project="${nextKey}"]`);
    const nextFileName = nextTab.firstChild.innerText;
    openTab(nextKey, nextFileName);
  }
}

function resetVscode() {
  openTabs = [];
  tabsContainer.innerHTML = "";
  openTab("welcome", "welcome.md");
}

projectFiles.forEach((file) => {
  file.addEventListener("click", () => {
    const key = file.getAttribute("data-project");
    openTab(key, file.innerText.trim());
  });
});

resetVscode();
