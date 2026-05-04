import {test,expect} from '@playwright/test'
test("mouse hover",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('//button[@class="dropbtn"]').hover()
    await page.pause()
})