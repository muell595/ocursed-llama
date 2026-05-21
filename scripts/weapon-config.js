export class WeaponConfigApp extends FormApplication {

    constructor(item, options = {}) {
        super(options);

        this.item = item;
    }

    static get defaultOptions() {

        return mergeObject(
            super.defaultOptions,
            {
                id: "weapon-config",
                title: "Sentient Weapon Config",
                template:
                    "modules/ocursed-llama/templates/weapon-config.hbs",
                width: 400
            }
        );
    }

    async getData() {

        const config =
            this.item.getFlag(
                "ocursed-llama",
                "config"
            ) || {};

        return {
            config,
            actors: game.actors.contents
        };
    }

    async _updateObject(event, formData) {

        const config = {
            enabled: formData.enabled,
            actorId: formData.actorId,
            personality: formData.personality
        };

        await this.item.setFlag(
            "ocursed-llama",
            "config",
            config
        );

        ui.notifications.info(
            "Sentient weapon configured."
        );
    }
}