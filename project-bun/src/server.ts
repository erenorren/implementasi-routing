const server = Bun.serve({
  port: 3001,
  async fetch(request) {
    const startTime = Date.now();
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    const users = [
      { id: 1, name: "Alice" },
      { id: 2, name: "Bob" },
    ];
    const products = [
      { id: 1, name: "Laptop", price: 1000 },
      { id: 2, name: "Mouse", price: 20 },
    ];

    const sendResponse = (body, status = 200, contentType = "text/html") => {
      const duration = Date.now() - startTime;
      console.log(`[${new Date().toLocaleTimeString()}] ${method} ${path} - ${duration}ms`);
      let responseBody;
      let headers = { "Content-Type": contentType };
      if (typeof body === "object") {
        responseBody = JSON.stringify(body);
        headers["Content-Type"] = "application/json";
      } else {
        responseBody = body;
      }
      return new Response(responseBody, { status, headers });
    };

    if (path === "/" && method === "GET") {
      return sendResponse("<h1> Halaman Utama (Bun)</h1><p>Selamat datang di server Bun + TypeScript!</p>");
    }
    else if (path === "/about" && method === "GET") {
      return sendResponse("<h1>📄 Tentang Kami (Bun)</h1><p>Routing manual dengan Bun sangat mudah!</p>");
    }
    else if (path === "/api/users" && method === "GET") {
      return sendResponse(users, 200, "application/json");
    }
    else if (path === "/api/users" && method === "POST") {
      return sendResponse({ message: "User berhasil dibuat (Bun)" }, 201, "application/json");
    }
    else if (path === "/products" && method === "GET") {
      return sendResponse(products, 200, "application/json");
    }
    else if (path === "/products" && method === "POST") {
      return sendResponse({ message: "Produk berhasil dibuat (simulasi)" }, 201, "application/json");
    }
    else if (path.startsWith("/users/") && method === "GET") {
      const id = parseInt(path.split("/")[2]);
      const user = users.find(u => u.id === id);
      if (user) {
        return sendResponse(user, 200, "application/json");
      } else {
        return sendResponse({ error: "User tidak ditemukan" }, 404, "application/json");
      }
    }
    else {
      return sendResponse("<h1>❌ 404 - Halaman Tidak Ditemukan (Bun)</h1>", 404);
    }
  },
});

console.log(`🚀 Server Bun berjalan di http://localhost:${server.port}`);