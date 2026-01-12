import{test, expect} from '@playwright/test'

test('login page test', async({page})=>{
   await page.goto('https://practicetestautomation.com/practice-test-login/')
   await page.locator('#username').fill('student')
   await page.locator('#password').fill('Password123')
   await page.locator('#submit').click()

   const validationMessage = page.locator("//strong[contains(text(),'Congratulations student. You successfully logged in!')]")
   await expect(validationMessage).toHaveText('Congratulations student. You successfully logged in!')
   await page.goBack()
   
})
