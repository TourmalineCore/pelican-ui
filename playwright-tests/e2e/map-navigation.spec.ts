import { AppRoute, Breakpoint } from "@/src/common/enum";
import {
  CustomTestFixtures,
  expect,
  Page,
  test,
} from "../custom-test";

// Regression tests
test.describe(`Map navigation`, () => {
  test.describe(`Navigation`, hidesLoaderAfterMapNavigation);
});

async function hidesLoaderAfterMapNavigation() {
  test(`
    GIVEN documents page
    WHEN user navigates to the interactive map over a slow connection
    SHOULD display the map and hide the page loader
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

    await goto(AppRoute.DOCUMENTS);

    const loader = page.getByTestId(`loader`);
    let resumeMapRequest!: () => void;
    const loaderShown = new Promise<void>((resolve) => {
      resumeMapRequest = resolve;
    });

    await page.route(`**/_next/data/**/map.json*`, async (route) => {
      await loaderShown;
      await route.continue();
    });

    await page.getByTestId(`header-navigation-link`)
      .filter({
        hasText: `Интерактивная карта`,
        visible: true,
      })
      .click();

    await expect(loader)
      .toBeAttached();

    resumeMapRequest();

    await expect(page.getByTestId(`amir-map-canvas`))
      .toBeVisible();

    await expect(loader)
      .not
      .toBeAttached();
  });
}
