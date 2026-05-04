import {test,expect} from '@playwright/test'

test('Positive Login Test', async({page})=>{
  
    await page.goto("https://practicetestautomation.com/practice-test-login/")

    await page.locator('//input[@id="username"]').fill('student')
    await page.locator('//input[@id="password"]').fill('Password123')
    await page.getByRole("button",{name: "submit"}).click()

    await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/')
    await expect(page).toHaveTitle("Logged In Successfully")
    await expect(page).locator('').toHaveText('Congratulations student. You successfully logged in!')
    await expect(page.getByRole('link', {name: 'Log out' })).toBeVisible();

})