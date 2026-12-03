const ROOT_FOLDER = "18ApPRMz1oFRROHU7SveTRh_VmbPw7J6f";

function decodeHtml(s = "") {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .trim();
}

async function fetchFolder(folderId) {
  const url = `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}#list`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; BrownProductionsGallery/1.0)",
      "Accept-Language": "en-US,en;q=0.9",
    },
  });
  if (!res.ok) throw new Error(`Drive fetch failed: ${res.status} for ${folderId}`);
  return await res.text();
}

function parseEntries(html) {
  const entries = [];
  // Match each flip-entry block. The structure is fairly consistent in embeddedfolderview.
  const entryRe = /<div class="flip-entry"[^>]*id="entry-([^"]+)"[^>]*>([\s\S]*?)<div class="flip-entry-last-modified">/g;
  let m;
  while ((m = entryRe.exec(html))) {
    const id = m[1];
    const block = m[2];
    const titleM = block.match(/<div class="flip-entry-title">([^<]*)<\/div>/);
    const title = decodeHtml(titleM ? titleM[1] : id);
    const hrefM = block.match(/href="https:\/\/drive\.google\.com\/(drive\/folders|file\/d)\/([^/"?]+)/);
    const hrefKind = hrefM ? hrefM[1] : "";
    const hrefId = hrefM ? hrefM[2] : id;
    const isFolder = hrefKind === "drive/folders";
    // detect type from icon
    const iconM = block.match(/\/type\/(image|video)\/[a-z0-9.+-]+/i) || block.match(/\/type\/(application\/vnd\.google-apps\.folder)/i);
    let mediaType = null;
    if (!isFolder) {
      if (iconM) {
        const t = iconM[1].toLowerCase();
        if (t.startsWith("image")) mediaType = "image";
        else if (t.startsWith("video")) mediaType = "video";
      }
      if (!mediaType) {
        // fallback by extension
        if (/\.(jpg|jpeg|png|gif|webp|avif|bmp|heic|heif)$/i.test(title)) mediaType = "image";
        else if (/\.(mp4|mov|avi|webm|mkv|m4v)$/i.test(title)) mediaType = "video";
      }
    }
    entries.push({ id: hrefId, title, isFolder, mediaType });
  }
  return entries;
}

async function buildGallery() {
  const rootHtml = await fetchFolder(ROOT_FOLDER);
  const rootEntries = parseEntries(rootHtml);

  const groups = [];
  for (const entry of rootEntries) {
    if (entry.isFolder) {
      try {
        const folderHtml = await fetchFolder(entry.id);
        const children = parseEntries(folderHtml);
        const items = children
          .filter((c) => !c.isFolder && (c.mediaType === "image" || c.mediaType === "video"))
          .map((c) => ({ id: c.id, name: c.title, type: c.mediaType }));
        groups.push({ name: entry.title, folderId: entry.id, items });
      } catch (err) {
        groups.push({ name: entry.title, folderId: entry.id, items: [], error: String(err) });
      }
    } else if (entry.mediaType === "image" || entry.mediaType === "video") {
      // Loose files in root - put in an "Other" group
      let other = groups.find((g) => g.folderId === ROOT_FOLDER);
      if (!other) { other = { name: "Other", folderId: ROOT_FOLDER, items: [] }; groups.push(other); }
      other.items.push({ id: entry.id, name: entry.title, type: entry.mediaType });
    }
  }
  return groups;
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
  try {
    const groups = await buildGallery();
    res.status(200).json({ ok: true, updatedAt: new Date().toISOString(), groups });
  } catch (err) {
    res.status(500).json({ ok: false, error: String(err), groups: [] });
  }
}
