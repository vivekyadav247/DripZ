const puppeteer = require('puppeteer')

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 500; 
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;

        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          resolve();
        }
      }, 300); 
    });
  });
}


async function cleanHTML(url) {
  const browser = await puppeteer.launch({
    headless: true, 
    defaultViewport: null,
  });
  const page = await browser.newPage();
  await page.setUserAgent(
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    );

    await page.setExtraHTTPHeaders({
    "accept-language": "en-US,en;q=0.9",
    });
  await page.goto(url, { waitUntil: "domcontentloaded" });

    await autoScroll(page);
    await page.waitForFunction(() => 
        {
        const images = Array.from(document.querySelectorAll("img"));
        if (images.length === 0) return false;
        const loaded = images.filter(img => img.complete && img.naturalHeight > 0);
        return loaded.length / images.length > 0.8; 
        }, 
        { timeout: 60000 }); 
    
  await page.evaluate(() => {
    document.querySelectorAll("script, style, link, meta, iframe").forEach(el => el.remove());

    const junkSelectors = [
      "header", "footer", "nav", "aside",
      "[class*='ads']", "[id*='ads']",
      "[class*='promo']", "[id*='promo']",
      "[class*='banner']", "[id*='banner']",
      "[class*='subscribe']", "[class*='popup']", "[id*='popup']",
    ];
    junkSelectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => el.remove());
    });

  });

  const cleanedHTML = await page.content();

  await browser.close();
  return cleanedHTML;
}

module.exports = {cleanHTML}