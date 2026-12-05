const form = document.getElementById("join-form");
const message = document.getElementById("join-message");

if (!(form instanceof HTMLFormElement) || !(message instanceof HTMLElement)) {
    throw new Error("Join form or confirmation message is missing.");
}

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    if (!form.reportValidity()) {
        return;
    }

    message.textContent = "Submitting...";

    try {
        const response = await fetch("join-response.json");
        if (!response.ok) {
            throw new Error("Could not load the submission response.");
        }

        const result = await response.json();
        if (typeof result.message !== "string") {
            throw new Error("The submission response is invalid.");
        }

        message.textContent = result.message;
        form.reset();
    } catch (error) {
        console.error("Join form submission failed:", error);
        message.textContent = "Could not submit the form. Please try again.";
    }
});
