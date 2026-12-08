import { marked as convert } from "https://cdn.jsdelivr.net/npm/marked@18.0.5/+esm";
import { meta } from "./data.js";

const SITE_NAME = "Navardo Williams";

const renderer = {
    image({ href, title, text }) {
        return `<img src="${href}" alt="${text}" loading="lazy" decoding="async"${
            title ? ` title="${title}"` : ""
        }>`;
    },
};

convert.use({ renderer });

const routes = {};

const files = [
    ...(meta.projects ?? []).filter((p) => Object.hasOwn(p, "file")).map((p) => p.file),
    meta.about.file,
    meta.contact.file,
];

let routes_ready = false;

// one failed file must not block every route; missing ones fall through to the 404
Promise.allSettled(
    files.map(async (file) => {
        const res = await fetch(file);
        // the SPA fallback answers missing files with index.html, so a 200 isn't enough
        if (!res.ok || res.headers.get("content-type")?.includes("text/html")) return;
        router.set_route(file, convert(await res.text()));
    }),
).then(() => (routes_ready = true));

export const router = {
    initialized: false,

    async handle_route(path, { push = true } = {}) {
        if (push) window.history.pushState({}, "", path);
        window.current_location = path;
        router.set_title(path);

        const main_content = document.querySelector(".main-content");
        if (!routes_ready)
            main_content.innerHTML = `<p class="loading">Loading&hellip;</p>`;
        const html = await router.get_route(path);
        // a newer navigation finished first
        if (window.current_location !== path) return;
        router.set_title(path);

        // live elements (home, /projects) are moved in; markdown routes are strings
        if (html instanceof Node) {
            main_content.replaceChildren(html);
        } else {
            const page = path.split("/").filter(Boolean).join("-") || "home";
            main_content.innerHTML = `<article class="prose page-${page}">${html}</article>`;
        }

        if (push) {
            window.scrollTo(0, 0);
            main_content.focus({ preventScroll: true });
        }
    },

    set_route(path, html_content) {
        routes[router.normalize_path(path)] = html_content;
    },

    set_title(path) {
        if (routes_ready && !Object.hasOwn(routes, path)) {
            document.title = `Not found | ${SITE_NAME}`;
            return;
        }
        const name = path.split("/").filter(Boolean).pop();
        document.title = name
            ? `${name.charAt(0).toUpperCase() + name.slice(1)} | ${SITE_NAME}`
            : SITE_NAME;
    },

    async get_route(path) {
        while (!routes_ready) {
            await new Promise((res) => setTimeout(res, 20));
        }
        return (
            routes[path] ??
            `<h1>Page not found</h1>
            <p>There's nothing at this address.</p>
            <p><a class="site-link" href="/">Back home</a></p>`
        );
    },

    normalize_path(path) {
        return path
            .replace(window.location.origin, "")
            .replace("data/", "")
            .replace(".md", "");
    },
};
