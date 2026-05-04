import {test,expect} from '@playwright/test'

test("assertion", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    
    await expect(page).toHaveURL("https://testautomationpractice.blogspot.com/")

    await expect(page).toHaveTitle("Automation Testing Practice")

    await expect(page.locator('//span[contains(text(),"Playwright")]')).toBeVisible()
    await expect(page.locator('//span[contains(text(),"Playwright")]')).toHaveText("For Selenium, Cypress & Playwright")
    await expect(page.locator('//span[contains(text(),"Playwright")]')).toContainText('Playwright')

    await expect(page.locator('//input[@id="name"]')).toBeEmpty()
    await page.locator('//input[@id="name"]').fill("Playwright")
    await expect(page.locator('//input[@id="name"]')).toHaveValue('')

    //await expect(page.locator('//input[@id="name"]')).toBeEmpty()
})