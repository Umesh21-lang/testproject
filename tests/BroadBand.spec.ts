import { test,expect } from "@playwright/test";

test('planpurchase',async({page})=>{
    await page.goto('https://www.starhub.com/personal.html');
    await page.getByText('Broadband').hover();
    await page.getByRole('button',{name:'Broadband Plans'}).click();

})