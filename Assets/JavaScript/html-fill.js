const pages = new Map([
    ["home", "Pages/home.html"],
    ["downloads", "Pages/downloads.html"],
    ["credits", "Pages/credits.html"],
]);

const pageContent = document.querySelector("#page-content");
const contentWindow = pageContent.parentElement;

let activeRequest;

async function loadPage() {
    const page = window.location.hash.slice(1);
    const path = pages.get(page) ?? pages.get("home");

    activeRequest?.abort();

    const request = new AbortController();
    activeRequest = request;
    
    pageContent.setAttribute("aria-busy", "true");

    try {
        const response = await fetch(path, { signal: request.signal });
        if (!response.ok) throw new Error(`Could not load ${path}`);

        const html = await response.text();
        if (request.signal.aborted) return;

        pageContent.innerHTML = html;
        contentWindow.scrollTop = 0;
        window.scrollTo(0, 0);

        if (pageContent.querySelector(".download-count, .download-count-hp")) loadCount();
        trackDownloads();
    } catch (error) {
        if (request.signal.aborted) return;
        pageContent.innerHTML = '<p role="alert">This page couldn’t load. Try refreshing or try again later.</p>';
    } finally {
        if (activeRequest === request) pageContent.removeAttribute("aria-busy");
    }
}

window.addEventListener("hashchange", loadPage);
loadPage();
