import { test,expect } from "@playwright/test";

test('planpurchase',async({page})=>{
    await page.goto('https://www.starhub.com/personal.html');
    await page.locator('//div[text()="Mobile"]').hover({force:true});
    await page.getByRole('button',{name:'Unlimited+'}).click();
    await page.locator('xpath=(//span[text()="Select plan"])[1]').click();
    await page.getByRole('button',{name:'Next'}).click();
    await page.locator('xpath=(//input[@class="radio-button"])[1]').click();
    await page.getByRole('button',{name:'Next'}).click();
})
test('add on purchase',async ({page})=>{
    await page.goto('https://www.starhub.com/personal.html');
    await page.locator('//div[text()="Mobile"]').hover();
    await page.getByRole('button',{name:'Device Trade-in'}).click();
    await page.getByText('Trade in now').click();
})
test('buynow pay later',async ({page})=>{
    await page.goto('https://www.starhub.com/personal.html');
    await page.locator('//div[text()="Mobile"]').hover();
    await page.getByRole('button',{name:'Buy Now Pay Later'}).click();
    await page.getByText('Trade in now').click();
    await page.locator('xpath=(//span[text()="Buy now"])[1]').click();
})