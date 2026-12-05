const form = document.getElementById("join-form");
const message = document.getElementById("join-message");

if (form instanceof HTMLFormElement && message instanceof HTMLElement) {
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        const formData = new FormData(form);
        const firstName = String(formData.get("firstname") || "Trainer").trim();
        const playerLevel = String(formData.get("playerLevel") || "").trim();
        let confirmation = "This page does not transmit or save your information.";

        try {
            const response = await fetch("join-response.json");
            if (response.ok) {
                const result = await response.json();
                if (typeof result.message === "string") {
                    confirmation = result.message;
                }
            }
        } catch (error) {
            // Keep the local preview working when opened directly from a file.
        }

        message.textContent = "Thanks, " + firstName + "! Your level " + playerLevel + " sign-up preview is ready. " + confirmation + " Use the official BYUH registration link on this page to complete your club registration.";
        form.reset();
    });
}
