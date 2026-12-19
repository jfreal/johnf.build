// Fails when a page in the sitemap has no link to it from any other built
// page. An SEO audit flagged /kill-team-alert for exactly this: it was in the
// sitemap, but nothing on the site pointed at it. Run after `npm run build`.
// Pages left out of the sitemap on purpose (/youtube-uploader, noindex) are
// not checked, since they aren't meant to be found.
const fs = require("node:fs");
const path = require("node:path");

const SITE = path.join(__dirname, "..", "_site");
const ORIGIN = "https://johnf.build";

// "/stack.html", "/stack", "https://johnf.build/stack/" -> "/stack"
function normalize(href) {
    let url = href.split("#")[0].split("?")[0];
    if (url.startsWith(ORIGIN)) url = url.slice(ORIGIN.length);
    if (!url.startsWith("/")) return null;
    url = url.replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, "");
    if (url.length > 1) url = url.replace(/\/$/, "");
    return url || "/";
}

function htmlFiles(dir) {
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) return htmlFiles(full);
        return entry.name.endsWith(".html") ? [full] : [];
    });
}

const sitemap = fs.readFileSync(path.join(SITE, "sitemap.xml"), "utf8");
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => normalize(m[1]));

// Which pages each page links to, keyed by the linking page's clean URL.
const linkedFrom = new Map(pages.map((p) => [p, new Set()]));
for (const file of htmlFiles(SITE)) {
    const self = normalize("/" + path.relative(SITE, file).split(path.sep).join("/"));
    const html = fs.readFileSync(file, "utf8");
    for (const m of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
        const target = normalize(m[1]);
        if (target && target !== self && linkedFrom.has(target)) linkedFrom.get(target).add(self);
    }
}

// The home page is the entry point, so it needs no inbound link.
const orphans = pages.filter((p) => p !== "/" && linkedFrom.get(p).size === 0);
if (orphans.length) {
    console.error(`Orphan pages (in the sitemap, linked from no other page):\n${orphans.map((p) => `  ${p}`).join("\n")}`);
    process.exit(1);
}
console.log(`check-orphans: all ${pages.length} sitemap pages are linked from another page.`);
