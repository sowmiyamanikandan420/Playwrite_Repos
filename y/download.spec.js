import { test, expect } from '@playwright/test'
  test.only("download file",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/download")

     const [download] =await promiseHooks.all([
        page.waitForEvent('download'),
        page.locator('//a[text()="sample.pdf"]').click()
     ])

      const file ="C:\Users\Surya Mol\Downloads\CUSTOMER_Report (8)"
      await download.saveAs(file)
  })