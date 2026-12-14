
const { test } = require("node:test");
const assert = require("node:assert");

const API_URL = "http://localhost:3000/api/issues";

test("API should return all audit issues", async () => {
    const response = await fetch(API_URL);

    assert.strictEqual(response.status, 200);

    const data = await response.json();

    assert.ok(Array.isArray(data));
    assert.strictEqual(data.length, 3);
});

test("API should return correct issue details", async () => {
    const response = await fetch(API_URL);
    const data = await response.json();

    assert.strictEqual(data[0].title, "Largest Contentful Paint");
    assert.strictEqual(data[1].priority, "High");
});

test("API should return 404 for invalid routes", async () => {
    const response = await fetch(
        "http://localhost:3000/api/wrong"
    );

    assert.strictEqual(response.status, 404);
});
