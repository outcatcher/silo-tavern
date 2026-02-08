// @ts-check
const { test, expect } = require('@playwright/test');
const { spawn } = require('child_process');
const http = require('http');

// Function to get a random port
function getRandomPort() {
  return Math.floor(Math.random() * (65535 - 1024) + 1024);
}

// Function to check if a port is ready
async function waitForPort(port, timeout = 30000) {
  const startTime = Date.now();
  while (Date.now() - startTime < timeout) {
    try {
      const result = await new Promise((resolve) => {
        const req = http.get(`http://localhost:${port}`, (res) => {
          resolve(true);
        });
        req.on('error', () => {
          resolve(false);
        });
        req.setTimeout(1000, () => {
          req.destroy();
          resolve(false);
        });
      });
      if (result) return true;
    } catch (error) {
      // Continue trying
    }
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  return false;
}

test('server list page loads successfully', async ({ page }) => {
  // Get a random port for the test
  const port = getRandomPort();
  console.log(`Starting Flutter web server on port ${port}`);
  
  // Start the Flutter web server
  const flutterProcess = spawn('flutter', [
    'run',
    '-d', 'web-server',
    '--release',
    '--web-port', port.toString(),
    '--no-dds',
    '--use-test-fonts'
  ], {
    cwd: '../../../' // Run from project root
  });

  let serverError = '';

  // Capture stderr for error logging
  flutterProcess.stderr.on('data', (data) => {
    serverError += data.toString();
  });

  try {
    // Wait for server to be ready
    console.log('Waiting for server to be ready...');
    const isReady = await waitForPort(port, 30000);
    
    if (!isReady) {
      throw new Error(`Flutter web server failed to start on port ${port} within 30 seconds. Error: ${serverError}`);
    }

    console.log(`Server is ready on port ${port}`);
    
    // Navigate to the SiloTavern app
    const url = `http://localhost:${port}/#/servers`;
    console.log(`Navigating to ${url}`);
    await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
    
    // Verify we're on the server list page
    await expect(page).toHaveURL(/.*\/servers/);
    
    // Verify the page title
    await expect(page).toHaveTitle('SiloTavern');
    
    // Check that the page loaded without errors
    const body = page.locator('body');
    await expect(body).toBeVisible();
    
    console.log('Test completed successfully');
  } finally {
    // Kill the Flutter process
    console.log('Stopping Flutter web server');
    if (flutterProcess.pid) {
      process.kill(flutterProcess.pid, 'SIGTERM');
    }
    // Give it a moment to shut down gracefully
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
});