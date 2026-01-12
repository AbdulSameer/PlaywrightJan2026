import{test,expect} from '@playwright/test'

test('automation test',async({page})=>{
    //loading the url
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
    const actualTitle = "Let's Shop"
    //verifying the page title
    await expect(page).toHaveTitle(actualTitle)
    //entering emailid and checking the value
    await page.locator('#userEmail').fill('s1@s.com')
    await expect(page.locator('#userEmail')).toHaveValue('s1@s.com')
    //entering password and checking the value
    await page.locator('#userPassword').fill('Test@1234')
    await expect(page.locator('#userPassword')).toHaveValue('Test@1234')
    await page.locator('#login').click()

    //adding the product to the cart
    const addToCartBtn = page.locator('.row .card button.btn.w-10.rounded').first();
    await expect(addToCartBtn).toHaveText('Add To Cart');

    //navigating to the cart page and buying the product
    await page.locator('.row .card button.btn.w-10.rounded').first().click()
    await page.locator('.btn.btn-custom').nth(2).click()
    await page.locator('.btn.btn-primary').nth(2).click()

    //selecting the country and submitting the order
    await page.getByPlaceholder('Select Country').click()
    await page.keyboard.press('i')
    await page.keyboard.press('n')
    await page.keyboard.press('d')
    await page.locator('.ng-star-inserted').nth(6).click()

    //verifying the order confirmation and removing the extra characters from order id and trimming the spaces
    await page.locator('.btnn.action__submit.ng-star-inserted').click()
    const orderGreetings = await page.locator('h1.hero-primary').textContent()
    await expect(orderGreetings).toContain('Thankyou for the order.')
    let orderIdActual = await page.locator('label.ng-star-inserted').innerText()
    orderIdActual = orderIdActual?.replace(/\|/g, '').trim()

    await page.locator('.btn.btn-custom').nth(1).click()
    await page.waitForTimeout(1000)

    //verifying the order id in the orders page and validating the test case
    const countItems = page.locator('table tbody tr th')
    const totalCount = await countItems.count()


    let flag = false
    for(let i=0;i<totalCount;i++){
        const orderIdExpected = await page.locator('table tbody tr th').nth(i).innerText()
        if(orderIdActual===orderIdExpected){
            console.log('test case is passed')
            flag = true
            break
        }
    }
})