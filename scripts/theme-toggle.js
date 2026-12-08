export default function init_theme_toggle() {
    const button = document.querySelector(".theme-toggle");
    const root = document.documentElement;
    const is_dark = () => root.getAttribute("data-theme") === "dark";
    const sync = () => button.setAttribute("aria-pressed", String(is_dark()));

    const set_theme = (theme) => {
        try {
            localStorage.setItem("theme", theme);
        } catch {}
        root.setAttribute("data-theme", theme);
        sync();
    };

    sync();
    button.addEventListener("click", () => {
        const toggle = () => set_theme(is_dark() ? "light" : "dark");
        if (!document.startViewTransition) return toggle();
        document.startViewTransition(toggle);
    });
}
