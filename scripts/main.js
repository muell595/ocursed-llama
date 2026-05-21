import "./hooks.js";

Hooks.once("init", async () => {

    console.log("Ocursed Llama | Initializing");

    game.settings.register(
        "ocursed-llama",
        "middlewareEndpoint",
        {
            name: "Middleware Endpoint",
            hint: "URL to the middleware API",
            scope: "world",
            config: true,
            type: String,
            default: "https://ocursed.muellervault.net/api/weapon-chat"
        }
    );
});

Hooks.once("ready", async () => {

    console.log("Ocursed Llama | Ready");
});