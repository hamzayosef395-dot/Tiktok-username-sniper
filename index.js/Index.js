
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default {
  async fetch(request) {
    const headers = {
      ...corsHeaders,
      "Content-Type": "application/json",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers });
    }

    const url = new URL(request.url);

    if (url.pathname === "/") {
      return Response.json({
        name: "TikTok Username Sniper",
        status: "online",
        version: "1.0.0",
      }, { headers });
    }

    if (url.pathname === "/check" && request.method === "POST") {
      try {
        const body = await request.json();
        const usernames = body.usernames;

        if (!Array.isArray(usernames) || usernames.length > 100) {
          return Response.json({
            error: "Provide up to 100 usernames"
          }, { status: 400, headers });
        }

        const results = usernames.map(username => {
          const name = String(username).replace(/^@/, "");

          const valid = /^[a-zA-Z0-9._]{2,24}$/.test(name);

          return {
            username: name,
            valid,
            status: valid ? "unverified" : "invalid",
            available: null
          };
        });

        return Response.json({
          results,
          message: "Availability requires an external verification source."
        }, { headers });

      } catch {
        return Response.json({
          error: "Invalid request"
        }, { status: 400, headers });
      }
    }

    return Response.json({
      error: "Not found"
    }, { status: 404, headers });
  }
};
