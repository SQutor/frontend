import { chromium } from 'playwright'
const base = 'http://localhost:5192'
const shotDir = 'C:/Users/kacpe/AppData/Local/Temp/claude/c--Users-kacpe-Documents-SQutor/6290d2b5-ad0b-4946-8a55-c31687872455/scratchpad'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1400, height: 950 } })
const errors = []
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message))
page.on('console', (msg) => { if (msg.type() === 'error') errors.push('console: ' + msg.text()) })

async function shot(name) {
  await page.waitForTimeout(400)
  await page.screenshot({ path: `${shotDir}/${name}.png` })
}

await page.goto(base, { waitUntil: 'networkidle' })
await shot('squtor-01-home-logo')

await page.goto(`${base}/signup`, { waitUntil: 'networkidle' })
await shot('squtor-02-signup-logo')
await page.fill('input[placeholder="Pick a username"]', 'squtor_tester')
await page.fill('input[placeholder="At least 6 characters"]', 'password123')
await page.fill('input[placeholder="Re-enter your password"]', 'password123')
await page.click('button:has-text("Create account")')
await page.waitForSelector('text=Squtor', { timeout: 5000 })
await shot('squtor-03-welcome-greet')

await page.click('button:has-text("Let\'s go")')
await page.waitForTimeout(300)
await shot('squtor-04-welcome-thinking')

await page.click('text=Higher')
await page.click('button:has-text("Continue")')
await page.waitForTimeout(300)
await shot('squtor-05-welcome-curious')

await page.click('text=Maths')
await page.click('button:has-text("Continue")')
await page.waitForTimeout(300)
await shot('squtor-06-welcome-celebrating')

await page.click('button:has-text("Take me to my dashboard")')
await page.waitForSelector('text=Ready for today', { timeout: 5000 })
await shot('squtor-07-dashboard-sidebar-logo')

// Answer a question to see the mascot reaction on MarkingResults
await page.goto(`${base}/papers`, { waitUntil: 'networkidle' })
await page.click('a[href^="/papers/"] >> nth=0')
await page.waitForSelector('text=Back to library')
await page.click('text=Answer this question')
await page.waitForSelector('text=Exit workspace')
await page.click('text=+ Paragraph')
await page.fill('textarea', 'A full worked answer with the correct formula and final numeric result shown clearly.')
await page.click('text=Submit answer')
await page.waitForSelector('text=Marking breakdown', { timeout: 5000 })
await shot('squtor-08-marking-results')

console.log('ERRORS:', JSON.stringify(errors, null, 2))
await browser.close()
