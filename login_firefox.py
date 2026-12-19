from selenium import webdriver
from selenium.webdriver.common.by import By
import time

driver = webdriver.Firefox()

try:
    driver.get("https://the-internet.herokuapp.com/login")
    
    driver.find_element(By.ID, "username").send_keys("tomsmith")
    driver.find_element(By.ID, "password").send_keys("SuperSecretPassword!")
    
    driver.find_element(By.CSS_SELECTOR, 'button[type="submit"]').click()
    
    time.sleep(2)
    
    try:
        driver.find_element(By.CSS_SELECTOR, ".flash.success")
        print("Login successful")
        
        driver.save_screenshot("login-success.png")
        print("Screenshot saved: login-success.png")
        
    except:
        print("Login failed")
        driver.save_screenshot("login-failure.png")

finally:
    driver.quit()