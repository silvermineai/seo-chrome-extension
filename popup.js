function getSiteUrls(domain) {
  const encoded = encodeURIComponent(`https://${domain}/`);
  return [
    `https://www.bing.com/webmasters/backlinks?siteUrl=https://${domain}/`,
    `https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3A${domain}`,
    `https://app.ahrefs.com/v2-site-explorer/overview?target=${domain}`,
    `https://www.seoptimer.com/${domain}`,
    `https://majestic.com/reports/site-explorer?folder=&q=${domain}`,
    `https://www.google.com/search?q=site:${domain}`,
    `https://www.bing.com/search?q=site:${domain}`,
    `https://www.seoptimer.com/sitemap-checker/${domain}`,
    `https://mxtoolbox.com/SuperTool.aspx?action=mx%3a${domain}&run=toolpage`,
    `https://pagespeed.web.dev/analysis?url=https://${domain}/&form_factor=mobile`,
    `https://search.google.com/test/rich-results?url=${encoded}`,
    `https://moz.com/domain-analysis?site=${domain}`,
    `https://validator.schema.org/?url=${encoded}`,
  ];
}

const standaloneUrls = [
  'https://www.localfalcon.com/campaigns/',
  'https://pleper.com/index.php?do=tools&sdo=category_helper',
  'https://tools.brightlocal.com/seo-tools/admin/cb',
  'https://docs.google.com/document/d/1EgxpLnrJQNkKQzxfqSveIDoj2vMPgcfBtlxHqGR6G1s/edit?tab=t.0',
];

function openUrls(urls) {
  urls.forEach(url => chrome.tabs.create({ url, active: false }));
}

function extractDomain(url) {
  try {
    const hostname = new URL(url).hostname;
    return hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    const domain = extractDomain(tab.url);
    const domainEl = document.getElementById('domain');

    if (!domain) {
      domainEl.textContent = 'Cannot detect domain';
      document.getElementById('open-all').disabled = true;
      document.getElementById('open-site').disabled = true;
      return;
    }

    domainEl.textContent = domain;

    document.getElementById('open-all').addEventListener('click', () => {
      openUrls([...getSiteUrls(domain), ...standaloneUrls]);
    });

    document.getElementById('open-site').addEventListener('click', () => {
      openUrls(getSiteUrls(domain));
    });

    document.getElementById('open-standalone').addEventListener('click', () => {
      openUrls(standaloneUrls);
    });
  });
});
