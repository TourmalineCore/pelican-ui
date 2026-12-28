import { expect, test } from '@playwright/test';
import { AppRoute } from '@/src/common/enum';

const MAP_PAGE_TITLE = `Интерактивная карта Челябинского зоопарка`;
const MAP_PAGE_DESCRIPTION = `Найдите любимых животных, павильоны, кафе и зоны отдыха на карте Челябинского зоопарка. Спланируйте прогулку с учётом доступности территории.`;
const MAP_PAGE_KEYWORDS = [
  `карта Челябинского зоопарка`,
  `интерактивная карта Челябинского зоопарка`,
  `схема Челябинского зоопарка`,
  `план Челябинского зоопарка`,
  `карта Челябинского зоопарка с животными`,
  `расположение животных`,
  `расположение вольеров`,
  `павильоны Челябинского зоопарка`,
  `навигация по Челябинскому зоопарку`,
  `территория Челябинского зоопарка`,
  `доступная среда в Челябинском зоопарке`,
].join(`, `);

const MAP_PAGE_PREVIEW_IMAGE = `${process.env.FRONTEND_URL}/images/map/map-preview-v2.jpg`;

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
    .toHaveAttribute(`content`, MAP_PAGE_PREVIEW_IMAGE);
});
