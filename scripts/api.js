export async function sendToMiddleware(payload) {

    const endpoint = game.settings.get(
        "ocursed-llama",
        "middlewareEndpoint"
    );

    const response = await fetch(endpoint, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        throw new Error(
            `Middleware request failed: ${response.status}`
        );
    }

    return await response.json();
}