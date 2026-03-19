"use strict";

const FBCLID_PARAM = "fbclid";
const SUPPORTED_PROTOCOLS = new Set(["http:", "https:"]);

function sanitizeUrl(rawUrl) {
  let url;

  try {
    url = new URL(rawUrl);
  } catch {
    return null;
  }

  if (!SUPPORTED_PROTOCOLS.has(url.protocol)) {
    return null;
  }

  if (!url.searchParams.has(FBCLID_PARAM)) {
    return null;
  }

  url.searchParams.delete(FBCLID_PARAM);
  return url.toString();
}

chrome.webNavigation.onCommitted.addListener((details) => {
  if (details.frameId !== 0 || details.tabId < 0) {
    return;
  }

  const sanitizedUrl = sanitizeUrl(details.url);

  if (!sanitizedUrl || sanitizedUrl === details.url) {
    return;
  }

  chrome.tabs.update(details.tabId, { url: sanitizedUrl }).catch((error) => {
    console.warn("Failed to sanitize fbclid URL", error);
  });
});
