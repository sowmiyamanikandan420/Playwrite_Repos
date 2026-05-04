import {test,expect} from '@playwright/test'

 test("login using css",async({page})=>{
    await page.goto("https://www.facebook.com/")

    await page.locator('[name="email"]').fill("example@gmail.com")
    await page.locator("#_R_64qjbjb9pb6amH1_").fill("password")
    await page.locator('[aria-label="Log in"]').click()

 })