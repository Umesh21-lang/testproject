import{test,expect} from '@playwright/test';

test('mobile purchase',async ({page})=>{
    await page.goto('https://www.starhub.com/personal.html');
     await page.locator('xpath=//h5[text()="Mobile"]').hover();
     await page.getByRole('button',{name:'Samsung'}).click();
     await page.locator('xpath=(//b[text()="Buy now"])[1]').click();
     await page.getByRole('button',{name:'Next'}).click();
     await page.getByRole('button',{name:'Skip'}).click();
     await page.getByRole('button',{name:'Proceed to checkout'}).click();
     await page.getByRole('button',{name:'Proceed to checkout'}).click();   
})
test('deviceplus plan',async ({page})=>{
    await page.goto('https://www.starhub.com/personal.html');
    await page.locator('xpath=//h5[text()="Mobile"]').hover();
    await page.getByRole('button',{name:'All Phones'}).click();
    await page.getByText('iPhone 18 Pro Max').click();
    await page.getByRole('button',{name:'Next'}).click();
    await page.getByRole('button',{name:'Next'}).click();
    await page.locator('xpath=(//span[text()="Select plan"])[1]').click();
    await page.locator('xpath=(//input[@class="radio-button"])[1]').click();
    await page.getByRole('button',{name:'Next'}).click();
})
test('deviceplusaddon',async ({page})=>{
    await page.goto('https://www.starhub.com/personal.html');
    await page.locator('xpath=//h5[text()="Mobile"]').hover();
    await page.getByRole('button',{name:'All Phones'}).click();
    await page.getByText('iPhone 18 Pro Max').click();
    await page.getByRole('button',{name:'Next'}).click();
    await page.getByRole('button',{name:'Next'}).click();
    await page.locator('xpath=(//span[text()="Select plan"])[1]').click();
    await page.locator('xpath=(//input[@class="radio-button"])[1]').click();
    await page.getByRole('button',{name:'Next'}).click();
    await page.getByText('Online security').click();
})