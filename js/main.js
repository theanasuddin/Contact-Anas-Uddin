"use strict";

const themeControl = document.getElementById("theme-control");
const themeToggle = document.getElementById("theme-toggle");
const themeMenu = document.getElementById("theme-menu");
const themeLabel = document.getElementById("theme-label");
const themeOptions = [...document.querySelectorAll("[data-theme-choice]")];
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
const supportedThemes = new Set(["system", "light", "dark"]);

function getThemePreference() {
	const stored = localStorage.getItem("theme");
	return supportedThemes.has(stored) ? stored : "system";
}

function applyTheme(preference = getThemePreference()) {
	const isDark = preference === "dark" || (preference === "system" && systemDark.matches);
	document.documentElement.classList.toggle("dark", isDark);
	document.documentElement.classList.toggle("light", !isDark);
	document.querySelector('meta[name="theme-color"]').content = isDark ? "#0f0f0f" : "#f5f5f5";
	themeLabel.textContent = preference[0].toUpperCase() + preference.slice(1);

	for (const option of themeOptions) {
		option.setAttribute("aria-pressed", String(option.dataset.themeChoice === preference));
	}
}

function closeThemeMenu() {
	themeMenu.hidden = true;
	themeToggle.setAttribute("aria-expanded", "false");
}

themeToggle.addEventListener("click", () => {
	const isExpanded = themeToggle.getAttribute("aria-expanded") === "true";
	themeToggle.setAttribute("aria-expanded", String(!isExpanded));
	themeMenu.hidden = isExpanded;
});

for (const option of themeOptions) {
	option.addEventListener("click", () => {
		const preference = option.dataset.themeChoice;
		localStorage.setItem("theme", preference);
		applyTheme(preference);
		closeThemeMenu();
		themeToggle.focus();
	});
}

document.addEventListener("click", (event) => {
	if (!themeControl.contains(event.target)) closeThemeMenu();
});

document.addEventListener("keydown", (event) => {
	if (event.key === "Escape" && !themeMenu.hidden) {
		closeThemeMenu();
		themeToggle.focus();
	}
});

systemDark.addEventListener("change", () => {
	if (getThemePreference() === "system") applyTheme("system");
});

window.addEventListener("storage", (event) => {
	if (event.key === "theme") applyTheme();
});

document.getElementById("year").textContent = new Date().getFullYear();
applyTheme();
