import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const routes = [
  '/', '/engineering', '/research', '/research/quantum-computing', '/research/astrophysics',
  '/research/artificial-intelligence', '/research/computational-science', '/lab',
  '/lab/quantum-circuit-explorer', '/lab/orbital-mechanics', '/lab/neural-network-visualizer',
  '/lab/scientific-data-explorer', '/expertise', '/writing', '/engineering/categories/case-studies',
  '/writing/categories/notes', '/about', '/contact', '/resume', '/privacy',
]

for (const route of routes) test(`public route ${route} responds and has main content`, async ({ page }) => {
  const response = await page.goto(route)
  expect(response?.status()).toBe(200)
  await expect(page.locator('main')).toBeVisible()
})

test('homepage sidebar exposes nested mobile navigation and theme control', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.screenshot({ path: '../work/homepage-mobile.png', fullPage: true })
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible()
  await expect(page.getByRole('button', { name: /Switch to/ })).toBeVisible()
  await page.getByRole('button', { name: /Switch to/ }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
})

test('homepage desktop layout fits without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/')
  await expect(page.locator('.sidebar')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  await page.screenshot({ path: '../work/homepage-desktop.png', fullPage: true })
})

test('homepage has no axe WCAG 2.2 A/AA violations', async ({ page }) => {
  await page.goto('/')
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
  expect(results.violations).toEqual([])
})

test('unknown paths show the not-found page', async ({ page }) => {
  const response = await page.goto('/this-route-does-not-exist')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'Page not found.' })).toBeVisible()
})
