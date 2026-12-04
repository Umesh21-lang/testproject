import { test,expect } from "@playwright/test";

test('planpurchase',async({page})=>{
    await page.goto('https://www.starhub.com/personal.html');
    await page.locator('xpath=//h5[text()="Mobile"]').hover({force:true});
    await page.locator('xpath=(//a[text()="Unlimited+"])[1]').click();
    await page.locator('xpath=(//span[text()="Select plan"])[1]').click();
    await page.getByRole('button',{name:'Next'}).click();
})
test('add on purchase',async ({page})=>{
    await page.goto('https://www.starhub.com/personal.html');
    await page.locator('xpath=//h5[text()="Mobile"]').hover();
    await page.locator('xpath=(//a[text()="Device Trade-in"])[1]').click();
})
test('buynow pay later',async ({page})=>{
    await page.goto('https://www.starhub.com/personal.html');
    await page.locator('xpath=//h5[text()="Mobile"]').hover();
    await page.locator('xpath=(//a[text()="Buy Now Pay Later"])[1]').click();
    
})