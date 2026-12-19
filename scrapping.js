const { Builder } = require('selenium-webdriver');
const fs = require('fs');

async function scrapeBooks() {
  let driver = await new Builder().forBrowser('chrome').build();
  let titles = [];
  let prices = [];

  try {
    await driver.get('https://books.toscrape.com');

    // Scrape 2 pages
    for (let page = 1; page <= 2; page++) {
      await driver.sleep(1000);

      // Scrape each book
      let books = await driver.findElements({ css: 'article.product_pod' });

      for (let book of books) {
        let title = await book.findElement({ css: 'h3 a' }).getText();
        let price = await book.findElement({ css: '.price_color' }).getText();

        titles.push(title);
        prices.push(price);
        console.log(`${title} - ${price}`);
      }

      // Go to the next page (if it's not the last page)
      if (page < 2) {
        await driver.findElement({ css: '.next a' }).click();
      }
    }

    // Write the data to a CSV file
    let csv = 'Title,Price\n';
    for (let i = 0; i < titles.length; i++) {
      csv += `"${titles[i]}",${prices[i]}\n`;
    }
    fs.writeFileSync('books.csv', csv);
    console.log('✅ books.csv saved!');

  } finally {
    await driver.quit();
  }
}

scrapeBooks();