const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const PROJECTS = [
  { slug: 'digital-marketing-agency', url: 'https://digital-marketing-agency-c4bt.vercel.app/' },
  { slug: 'ai-saas-platform', url: 'https://02-ai-saas-platform.vercel.app/' },
  { slug: 'dental-clinic-website', url: 'https://03-dental-clinic-website.vercel.app/' },
  { slug: 'luxury-real-estate-website', url: 'https://luxury-real-estate-website-taupe.vercel.app/' },
  { slug: 'restaurant-website', url: 'https://restaurant-website-azure-eight.vercel.app/' },
  { slug: 'software-company-website', url: 'https://07-software-company-website.vercel.app/' },
  { slug: 'crm-dashboard', url: 'https://08-crm-dashboard.vercel.app/login' },
  { slug: 'inventory-pos-system', url: 'https://09-inventory-pos-system.vercel.app/login' },
  { slug: 'clinic-management-system', url: 'https://10-clinic-management-system.vercel.app/login' },
  { slug: 'learning-management-system', url: 'https://11-learning-management-system.vercel.app/dashboard' },
  { slug: 'accounting-desktop-app', url: 'https://12-accounting-desktop-app.vercel.app/#/dashboard' },
  { slug: 'multi-vendor-marketplace', url: 'https://14-multi-vendor-marketplace.vercel.app/' },
  { slug: 'hr-management-system', url: 'https://15-hr-management-system.vercel.app/login' },
];

const OUTPUT_DIR = path.resolve(__dirname, '..', 'public', 'images', 'projects');

(async () => {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--window-size=1440,900'],
  });

  let successCount = 0;
  let failCount = 0;

  for (const project of PROJECTS) {
    console.log(`\n--- Capturing: ${project.slug} ---`);
    console.log(`URL: ${project.url}`);

    try {
      const page = await browser.newPage();
      await page.setViewport({ width: 1440, height: 900 });
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

      await page.goto(project.url, {
        waitUntil: 'networkidle2',
        timeout: 30000,
      });

      // Wait for animations and lazy images
      await new Promise(r => setTimeout(r, 3000));

      // Scroll down to capture more content, then scroll back up
      await page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight / 3);
      });
      await new Promise(r => setTimeout(r, 1000));
      await page.evaluate(() => {
        window.scrollTo(0, 0);
      });
      await new Promise(r => setTimeout(r, 500));

      // Take screenshot
      const outputPath = path.join(OUTPUT_DIR, `${project.slug}.png`);
      await page.screenshot({
        path: outputPath,
        fullPage: false,
        type: 'png',
      });

      const stats = fs.statSync(outputPath);
      console.log(`✓ Saved: ${project.slug}.png (${(stats.size / 1024).toFixed(1)} KB)`);
      successCount++;

      await page.close();
    } catch (err) {
      console.error(`✗ Failed to capture ${project.slug}: ${err.message}`);
      failCount++;
    }

    await new Promise(r => setTimeout(r, 1500));
  }

  await browser.close();
  console.log(`\n✓ All captures complete! Success: ${successCount}, Failed: ${failCount}`);
})();
