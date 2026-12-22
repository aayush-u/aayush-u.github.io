function updateButtonText() {
    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;
    toggleBtn.textContent = document.documentElement.classList.contains("dark-mode")
        ? "Light mode"
        : "Dark mode";
}
document.addEventListener("DOMContentLoaded", updateButtonText);

document.addEventListener("click", (e) => {
    if (e.target.id === "theme-toggle") {
        document.documentElement.classList.toggle("dark-mode");
        const isDark = document.documentElement.classList.contains("dark-mode");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        updateButtonText();
    }
});
