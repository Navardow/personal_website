function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

export function create_work_item(project, href, { image = false, heading = "h3" } = {}) {
    const item = el("li", "work-item");

    if (image && project.image) {
        const img = el("img", "work-img");
        img.src = project.image;
        img.alt = "";
        img.loading = "lazy";
        img.decoding = "async";
        item.append(img);
    }

    const title = el(heading, "work-title");
    const link = el("a", "site-link", project.title);
    link.href = href;
    title.append(link);
    item.append(title);

    if (project.summary) item.append(el("p", "", project.summary));

    if (project.tags?.length) {
        const tags = el("ul", "tags meta");
        tags.setAttribute("aria-label", "Tags");
        project.tags.forEach((t) => tags.append(el("li", "", t.toLowerCase())));
        item.append(tags);
    }

    return item;
}
