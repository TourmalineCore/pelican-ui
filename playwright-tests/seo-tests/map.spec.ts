import { expect, test } from '@playwright/test';
import {
  MAP_PAGE_DESCRIPTION,
  MAP_PAGE_KEYWORDS,
  MAP_PAGE_PREVIEW_IMAGE,
  MAP_PAGE_TITLE,
} from '@/src/common/constants';
import { AppRoute } from '@/src/common/enum';

test(`MapPageSeoTest`, async ({
  page,
}) => {
  await page.goto(AppRoute.MAP, {
    waitUntil: `domcontentloaded`,
  });

  await expect(page)
    .toHaveTitle(MAP_PAGE_TITLE);

  await expect(page.locator(`h1`))
    .toHaveText(MAP_PAGE_TITLE);

  await expect(page.locator(`meta[name="description"]`))
    .toHaveAttribute(`content`, MAP_PAGE_DESCRIPTION);

  await expect(page.locator(`meta[name="keywords"]`))
    .toHaveAttribute(`content`, MAP_PAGE_KEYWORDS);

  await expect(page.locator(`meta[property="og:title"]`))
    .toHaveAttribute(`content`, MAP_PAGE_TITLE);

  await expect(page.locator(`meta[property="og:description"]`))
    .toHaveAttribute(`content`, MAP_PAGE_DESCRIPTION);

  await expect(page.locator(`meta[property="og:image"]`))
    .toHaveAttribute(`content`, MAP_PAGE_PREVIEW_IMAGE.src);
});
