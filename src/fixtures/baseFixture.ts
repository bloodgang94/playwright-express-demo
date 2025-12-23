import { test as base, request } from "@playwright/test";

export const test = base.extend({
  request: async ({}, use) => {
    const requestAuth = await request.newContext({
      extraHTTPHeaders: {
        Authorization: "Bearer test-token-chat",
      },
    });
    await use(requestAuth);
  },
});

export * from "@playwright/test";
