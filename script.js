window.addEventListener("load", () => {
    setTimeout(() => {
        const popup = document.getElementById("welcomePopup");
        if (popup) {
            popup.style.display = "none";
        }
    }, 2000); // popup disappears after 2 seconds
});