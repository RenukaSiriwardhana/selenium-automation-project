const { Builder } = require('selenium-webdriver');
const fs = require('fs');
const { parse } = require('csv-parse/sync');

async function compareBooks() {
  let driver = await new Builder().forBrowser('chrome').build();

  try {
    // 1. Read the saved data from the CSV file
    const csvData = fs.readFileSync('books.csv', 'utf-8');
    const savedData = parse(csvData, {
      columns: true,
      skip_empty_lines: true
    });

    console.log(`📚 books in the CSV file: ${savedData.length}`);

    // 2. Go to the website
    await driver.get('https://books.toscrape.com');

    let currentData = [];

    // 3. Loop through 2 pages
    for (let page = 1; page <= 2; page++) {
      await driver.sleep(1000);

      // Scrape each book
      let books = await driver.findElements({ css: 'article.product_pod' });

      for (let book of books) {
        let title = await book.findElement({ css: 'h3 a' }).getText();
        let price = await book.findElement({ css: '.price_color' }).getText();

        currentData.push({ Title: title, Price: price });
      }

      // Go to the next page (if it's not the last page)
      if (page < 2) {
        await driver.findElement({ css: '.next a' }).click();
      }
    }

    console.log(`🌐 books in the website: ${currentData.length}`);

    // 4. Compare the data
    let discrepancies = [];

    for (let i = 0; i < savedData.length; i++) {
      let saved = savedData[i];
      let current = currentData[i];

      if (saved && current && saved.Price !== current.Price) {
        let msg = `❌ Price discrepancy found for "${saved.Title}" - saved: ${saved.Price}, current: ${current.Price}`;
        console.log(msg);
        discrepancies.push({
          Title: saved.Title,
          SavedPrice: saved.Price,
          CurrentPrice: current.Price
        });
      }
    }

    // 5. Write the discrepancies to a CSV file
    if (discrepancies.length > 0) {
      let csv = 'Title,SavedPrice,CurrentPrice\n';
      for (let d of discrepancies) {
        csv += `"${d.Title}",${d.SavedPrice},${d.CurrentPrice}\n`;
      }
      fs.writeFileSync('price-discrepancies.csv', csv);
      console.log(`⚠️ Discrepancies saved to the CSV file`);
    } else {
      console.log('✅ No price discrepancies found');
    }

  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await driver.quit();
  }
}

compareBooks();