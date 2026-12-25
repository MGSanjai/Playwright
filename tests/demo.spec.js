 import {test } from '@playwright/test'

 test('learning', async({page}) => {

    await page.goto("https://www.flipkart.com/");
})