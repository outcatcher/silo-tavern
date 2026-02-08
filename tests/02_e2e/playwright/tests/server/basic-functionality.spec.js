// @ts-check
const { test, expect } = require('@playwright/test');

test('browser starts and basic functionality works', async ({ page }) => {
  // Set basic content to verify browser functionality
  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>SiloTavern Test</title>
    </head>
    <body>
        <h1>Welcome to SiloTavern</h1>
        <p>This is a test page for E2E testing.</p>
        <button id="test-button">Click Me</button>
        <div id="result"></div>
        
        <script>
            document.getElementById('test-button').addEventListener('click', function() {
                document.getElementById('result').innerText = 'Button clicked!';
            });
        </script>
    </body>
    </html>
  `);
  
  // Verify the page loaded correctly
  await expect(page).toHaveTitle('SiloTavern Test');
  await expect(page.getByText('Welcome to SiloTavern')).toBeVisible();
  
  // Test basic interaction
  await page.click('#test-button');
  await expect(page.locator('#result')).toHaveText('Button clicked!');
});