import {test,expect} from '@playwright/test';

test('Loginpage',async ({page})=>{
     const email = process.env.STARHUB_USR!;
     const password = process.env.STARHUB_PSW!;
     await page.goto('https://www.starhub.com/personal.html');
     await page.getByRole('button',{name:'Got it'}).click();
     await page.getByText('My Account').click();
     await page.locator('xpath=(//input[@class="form-control"])[1]').fill(email);
     await page.locator('xpath=(//input[@class="form-control"])[2]').fill(password);
     await page.getByRole('button',{name:'Login'}).click();
     await page.context().storageState({ path: 'playwright/.auth/user.json' });

})