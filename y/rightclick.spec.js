import {test,expect} from '@playwright/test'

 test.only("right click",async({page})=>{
    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html")
    await page.locator('//span[@class="context-menu-one btn btn-neutral"]').click({button:"right"})
    await page.pause()
})