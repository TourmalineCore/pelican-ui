import { AppRoute, Breakpoint } from "@/src/common/enum";
import {
  CustomTestFixtures,
  expect,
  Page,
  test,
} from "../custom-test";

// Regression tests
test.describe(`Scroll behavior`, () => {
  test.describe(`Navigation`, resetsScrollOnNavigation);
  test.describe(`Mobile menu`, keepsScrollPositionWhenMobileMenuToggles);
});

async function resetsScrollOnNavigation() {
  test(`
    GIVEN main page
    WHEN user scrolls to footer
    AND clicks on a link to go to news page
    SHOULD return scroll to the top after redirect to news page
  `, async ({
    goto,
    page,
    setViewportSize,
  }: {
    goto: CustomTestFixtures['goto'];
    page: Page;
    setViewportSize: CustomTestFixtures['setViewportSize'];
  }) => {
    setViewportSize({
      width: Breakpoint.DESKTOP,
    });
    await goto(AppRoute.HOME);

    await expect(await getScrollY({
      page,
    }))
      .toBe(0);

    const firstFooterOfficialLink = await page.getByTestId(`footer-official-link`)
      .first();

    await firstFooterOfficialLink
      .scrollIntoViewIfNeeded();

    await expect(await getScrollY({
      page,
    }))
      .not
      .toBe(0);

    const currentUrl = page.url();

    await page.getByTestId(`header-navigation-link`)
      .filter({
        hasText: `Новости`,
        visible: true,
      })
      .click();

    await page.waitForURL((url) => url.toString() !== currentUrl, {
      waitUntil: `networkidle`,
    });

    await expect(page.getByTestId(`news-list`))
      .toBeVisible();

    await expect(await getScrollY({
      page,
    }))
      .toBe(0);
  });
}

async function keepsScrollPositionWhenMobileMenuToggles() {
  test(`
    GIVEN main page on mobile viewport
    WHEN user scrolls to middle of page
    AND opens mobile menu
    AND closes mobile menu
    SHOULD keep scroll position unchanged
  `, async ({
    goto,
    page,
    setViewportSize,
  }) => {
    setViewportSize({
      width: Breakpoint.MOBILE,
    });

    await goto(AppRoute.HOME);

    await page.evaluate(() => window.scrollTo(0, Math.floor(document.body.scrollHeight / 2)));

    const scrollYBeforeOpen = await getScrollY({
      page,
    });

    expect(scrollYBeforeOpen)
      .toBeGreaterThan(0);

    await page
      .getByTestId(`header-popup-button`)
      .click();

    await expect(page.getByTestId(`header-popup`))
      .toBeVisible();

    expect(await getScrollY({
      page,
    }))
      .toBe(scrollYBeforeOpen);

    await page
      .getByTestId(`header-popup-button`)
      .click();

    expect(await getScrollY({
      page,
    }))
      .toBe(scrollYBeforeOpen);
  });
}

async function getScrollY({
  page,
}: {
  page: Page;
}) {
  return page.evaluate(() => window.scrollY);
}
