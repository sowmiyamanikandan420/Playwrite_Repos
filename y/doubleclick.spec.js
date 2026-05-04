import {test,expect} from '@playwright/test'

 test("double click",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.fill('//input[@id="field1"]',"Playwright")
    await page.locator('//button[text()="Copy Text"]').dblclick()
    await expect(page.locator('//input[@id="field2"]')).toHaveValue("Playwright")
    await page.pause()

 })  
