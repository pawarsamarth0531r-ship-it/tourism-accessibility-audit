
const http = require("http");

const issues = [
    {
         "id": 1,
    "title": "Largest Contentful Paint",
    "priority": "Medium",
    "status": "Pending"
    },
    {
        id: 2,
        title: "Cumulative Layout Shift",
        priority: "High",
        status: "Pending",
        description: "Page elements move unexpectedly while loading."
    },
    {
        id: 3,
        title: "Keyboard Navigation",
        priority: "Medium",
        status: "Pending",
        description: "Keyboard navigation needs to be verified."
    }
];

const server = http.createServer((req, res) => {

    const url = new URL(req.url, `http://${req.headers.host}`);

    res.setHeader("Content-Type", "application/json");
    res.setHeader("Access-Control-Allow-Origin", "*");

    if (url.pathname === "/api/issues" && req.method === "GET") {

        res.writeHead(200);
        res.end(JSON.stringify(issues));

    } else {

        res.writeHead(404);
        res.end(JSON.stringify({
            message: "Route not found"
        }));

    }
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
