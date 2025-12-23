import { test, expect } from "../src/fixtures/baseFixture";

test.describe("chat", { tag: "@positive" }, () => {
  test("Join a group", async ({ request }) => {
    const inviteId = "dfhjk3ui2399823";

    const response = await request.post(`/chats/requests/${inviteId}`);
    expect(response.ok()).toBeTruthy();

    test.step("validate response structure", async () => {
      expect(await response.json()).toEqual(
        expect.objectContaining({
          acceptedAt: expect.any(String),
          role: expect.any(Object),
          status: expect.any(Object),
          userName: "test",
        })
      );
    });
  });
});

test.describe("chat", { tag: "@negative" }, () => {
  test("Join a group unauthorized", async ({ request }) => {
    const inviteId = "1233";

    const response = await request.post(`/chats/requests/${inviteId}`, {
      headers: { Authorization: "Bearer" },
    });
    expect(response.status()).toBe(401);
  });
});
