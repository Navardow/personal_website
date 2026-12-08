// mark the nav link for the current section (/projects/x keeps "Projects" current)
export function set_active_link(path) {
    document.querySelectorAll(".nav-links .site-link").forEach((link) => {
        const href = new URL(link.href).pathname;
        const current = path === href || path.startsWith(`${href}/`);
        if (current) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });
}
