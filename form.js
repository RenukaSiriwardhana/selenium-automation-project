const { Builder } = require('selenium-webdriver');
const fs = require('fs');

async function loginForm() {
  let driver = await new Builder().forBrowser('chrome').build();

  try {
    // 1. Open the login page
    await driver.get('https://the-internet.herokuapp.com/login');
    await driver.manage().window().maximize();

    // 2. Type the username and password
    await driver.findElement({ xpath: '//*[@id="username"]' }).sendKeys('Tom Smith');
    await driver.findElement({ xpath: '//*[@id="password"]' }).sendKeys('super secret password!');

    // 3. Click the login button
    await driver.findElement({ xpath: '//*[@id="login"]/button' }).click();

    // 4. Wait for 2 seconds
    await driver.sleep(2000);

    // 5. Check whether the login succeeded
    try {
      await driver.findElement({ css: '.flash.success' });
      console.log('✅ Login successful');

      // Take a screenshot of the success page
      let image = await driver.takeScreenshot();
      fs.writeFileSync('login-success.png', image, 'base64');
      console.log('📸 Screenshot saved: login-success.png');

    } catch (e) {
      console.log('❌ Login failed');

      // Take a screenshot of the failure page
      let image = await driver.takeScreenshot();
      fs.writeFileSync('login-failure.png', image, 'base64');
      console.log('📸 Screenshot saved: login-failure.png');
    }

  } finally {
    // 6. Close the browser
    await driver.quit();
  }
}

loginForm();