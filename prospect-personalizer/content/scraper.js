// Content Script for Scraping

function scrapeData() {
    const data = {
        title: document.title,
        metaDescription: document.querySelector('meta[name="description"]')?.content || '',
        scrapedAt: new Date().toISOString()
    };

    // Extract services (look for common keywords or headers)
    const services = [];
    const headers = document.querySelectorAll('h2, h3, .service, .offering');
    headers.forEach(h => {
        if (h.textContent.length < 50) {
            services.push(h.textContent.trim());
        }
    });
    data.services = [...new Set(services)].slice(0, 10);

    // Extract social links
    const socialUrls = [];
    const links = document.querySelectorAll('a[href*="facebook.com"], a[href*="linkedin.com"], a[href*="instagram.com"]');
    links.forEach(a => {
        socialUrls.push(a.href);
    });
    data.socialUrls = [...new Set(socialUrls)];

    // Extract potential contact info
    data.emails = document.body.innerText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [];
    data.emails = [...new Set(data.emails)];

    return data;
}

// Automatically return result when executed via executeScript
scrapeData();
