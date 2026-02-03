function triggerNetworkErrors() {
    const endpoints = [
        "https://api.gateway.internal/v2/stream",
        "https://cdn.static-assets.net/main.8392.js",
        "wss://socket.relay.io/channel/1",
        "https://analytics.tracker.bad/event",
        "https://auth.provider.local/.well-known/openid-configuration"
    ];

    endpoints.forEach(url => {
        console.error(`NetworkError: Failed to fetch ${url}`);
        fetch(url, { mode: 'no-cors' }).catch(e => {
        });
    });

    console.error("Access to fetch at 'https://api.external.com/data' from origin 'http://localhost' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.");
    console.error("Mixed Content: The page at 'https://secure.site/' was loaded over HTTPS, but requested an insecure resource 'http://insecure.api/data'. This request has been blocked; the content must be served over HTTPS.");

    console.error("ERR_CERT_COMMON_NAME_INVALID: Hostname mismatch");
    console.error("ERR_SSL_PROTOCOL_ERROR: The client and server cannot communicate, because they do not possess a common algorithm.");

    setTimeout(() => {
        throw new Error("NetworkTimeout: Request took longer than 30000ms");
    }, 100);
}
