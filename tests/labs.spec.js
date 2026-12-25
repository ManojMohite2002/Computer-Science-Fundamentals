import {test,expect} from '@playwright/test';

test.beforeEach(async ({page}) => { await page.goto('/'); });

for (const [policy, wait, order] of [[0,'6.67','A'],[1,'2.67','C']]) {
  test('Schedule policy ' + policy, async ({page}) => {
    await page.getByLabel('Policy').selectOption({index:policy});
    await page.getByRole('button',{name:'Schedule'}).click();
    await expect(page.locator('.timeline b').first()).toContainText(order);
    await expect(page.locator('#cpu .trace')).toContainText(wait + ' ms · Finish 14 ms');
  });
}

test('Reject zero duration', async ({page}) => {
  await page.getByLabel('Job durations').fill('4,0');
  await page.getByRole('button',{name:'Schedule'}).click();
  await expect(page.locator('#cpu .trace')).toContainText('positive');
});

for (const [id,path] of [[108,'Found · 112 → 103 → 108'],[112,'Found · 112'],[124,'Absent · 112 → 120 → 125']]) {
  test('Search ' + id, async ({page}) => {
    await page.getByLabel('Order ID').fill(String(id));
    await page.getByRole('button',{name:'Search'}).click();
    await expect(page.locator('#search .trace')).toHaveText(path);
  });
}

for (const [q,result] of [[0,'reject'],[1,'accept'],[1.5,'reject'],[9,'accept'],[10,'accept'],[11,'reject']]) {
  test('Quantity ' + q, async ({page}) => {
    const trace = page.locator('#testing .trace');
    await expect(trace).toContainText('FAIL');
    await page.getByLabel('Quantity').fill(String(q));
    await page.getByLabel('Implementation').selectOption({index:1});
    await page.getByRole('button',{name:'Check'}).click();
    await expect(trace).toHaveText('PASS · Expected ' + result + ' · Observed ' + result);
  });
}

for (const width of [360,1280]) {
  test('Viewport ' + width, async ({page}) => {
    await page.setViewportSize({width,height:800});
    await expect(page.locator('section')).toHaveCount(3);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

for (const [index,end] of ['pending none','faults 5','2 · 4 · 6 · 8','Queue [C]','Terminated'].entries()) {
  test('Walkthrough '+index, async ({page}) => {
    await page.locator('#model').selectOption({index});
    for (let i=0;i<12 && await page.locator('#next').isEnabled();i++) await page.locator('#next').click();
    await expect(page.locator('#frame')).toContainText(end);
    await page.locator('#reset').click();
    await expect(page.locator('#back')).toBeDisabled();
  });
}
