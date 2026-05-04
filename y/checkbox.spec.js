import {test,expect} from '@playwright/test'
test("checkbox", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

     await page.locator('//input[@id="friday"]').check()
     await expect(page.locator('//input[@id="friday"]')).toBeChecked()
     await page.pause()
});