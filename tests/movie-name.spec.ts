import { test, expect } from '@playwright/test';

test('submits and displays the movie name', async ({ page }) => {
  await page.goto('https://qaplayground.com/practice/input-fields');

  await page.getByRole('textbox', { name: 'Movie name' }).fill('Avengers');
  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.getByText('You entered: Avengers')).toBeVisible();
  await page.waitForTimeout(10_000);
});

