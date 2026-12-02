import {test,expect} from '@playwright/test';

test('Loginpage',async ({page})=>{
     await page.goto('https://www.starhub.com/personal.html');
     await page.getByRole('button',{name:'Got it'}).click();
     await page.getByText('My Account').click();
     await page.locator('xpath=(//input[@class="form-control"])[1]').fill('kyathamumeshchandra43@gmail.com');
     await page.locator('xpath=(//input[@class="form-control"])[2]').fill('Hanuman@12345678');
     await page.getByRole('button',{name:'Login'}).click();
     await page.context().storageState({ path: 'playwright/.auth/user.json' });

})