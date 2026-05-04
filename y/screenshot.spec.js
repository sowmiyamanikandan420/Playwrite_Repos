import {test,expect} from '@playwright/test'
test("Screenshot",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.screenshot({path:"test/screenshot/"+"automation.png"})
    await page.screenshot({path:"test/screenshot/"+"fullpage.png",fullpage:true})
    await page.locator('(//div[@class="foot section"])[1]').screenshot({path:"test/screenshot/"+"form.png"})

})