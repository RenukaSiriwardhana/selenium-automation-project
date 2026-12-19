const { Builder, By } = require('selenium-webdriver');

async function openGoogle() {
  let driver = await new Builder().forBrowser('chrome').build();
  
  try {
    await driver.manage().window().maximize();
    await driver.get('https://www.google.com');

    const searchBox = await driver.findElement(By.css('textarea[name="q"]'));
    await searchBox.click();
    await searchBox.sendKeys('Selenium');
    await driver.findElement(By.css('input[name="btnK"]')).click();

    await driver.sleep(3000);
    
  } finally {
    await driver.quit();
  }
}

openGoogle();