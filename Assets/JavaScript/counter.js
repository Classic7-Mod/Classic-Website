const COUNTER_API = "https://classic7.kier.ovh";

async function loadCount() {
    try {
        const res = await fetch(`${COUNTER_API}/counter`);
        const data = await res.json();
        const count = data.count.toLocaleString("en-US");

        const el = document.querySelector(".download-count");
        if (el) el.textContent = `${count} downloads`;

        const hp = document.querySelector(".download-count-hp");
        if (hp) hp.textContent = `Join the ${count} people who have downloaded Classic 7!`;
    } catch {
        const el = document.querySelector(".download-count");
        if (el) el.textContent = "Download count unavailable at the moment.";

        const hp = document.querySelector(".download-count-hp");
        if (hp) hp.textContent = "Join the Classic 7 community today!";
    }
}

function trackDownloads() {
    document.querySelectorAll(".mirror-links a").forEach(link => {
        link.addEventListener("click", () => {
            fetch(`${COUNTER_API}/download`, { keepalive: true }).catch(() => {});
        });
    });
}

