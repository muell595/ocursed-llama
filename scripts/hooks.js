console.log("hooks.js loaded");
import { sendToMiddleware } from "./api.js";
import { WeaponConfigApp } from "./weapon-config.js";

Hooks.on(
    "getItemSheetHeaderButtons",
    (sheet, buttons) => {

        console.log("Item sheet hook fired");

        if (!game.user.isGM) return;

        buttons.unshift({
            label: "Sentient AI",
            class: "sentient-ai",
            icon: "fas fa-skull",

            onclick: () => {

                new WeaponConfigApp(
                    sheet.item
                ).render(true);
            }
        });
    }
);

Hooks.on(
    "createChatMessage",
    async (message) => {

        try {

            if (message.whisper.length > 0) return;

            if (message.blind) return;

            const speaker = message.speaker;

            if (!speaker.actor) return;

            const actor = game.actors.get(
                speaker.actor
            );

            if (!actor) return;

            const weapons = actor.items.filter(
                item => {

                    const config =
                        item.getFlag(
                            "ocursed-llama",
                            "config"
                        );

                    return (
                        config?.enabled &&
                        config.actorId === actor.id
                    );
                }
            );

            if (weapons.length === 0) return;

            for (const weapon of weapons) {

                const config =
                    weapon.getFlag(
                        "ocursed-llama",
                        "config"
                    );

                const payload = {

                    actorName: actor.name,

                    weaponName: weapon.name,

                    personality:
                        config.personality,

                    eventType:
                        message.isRoll
                            ? "roll"
                            : "chat",

                    content:
                        message.content
                };

                console.log(
                    "Sending payload:",
                    payload
                );

                const data =
                    await sendToMiddleware(
                        payload
                    );

                console.log(
                    "Middleware response:",
                    data
                );

                if (!data.success) return;

                await ChatMessage.create({

                    speaker: {
                        alias: weapon.name
                    },

                    content: `
                        <div class="cursed-weapon-response">
                            ${data.response}
                        </div>
                    `
                });
            }

        } catch (err) {

            console.error(
                "Sentient Weapon Error:",
                err
            );
        }
    }
);