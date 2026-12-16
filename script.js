
// Display welcome message
function showWelcome() {
    alert("Welcome to Kavya's Resume and Bio-data Website!");
}

// Display current year automatically
const year = new Date().getFullYear();

console.log("Website loaded successfully in " + year);

// jQuery Show/Hide Personal Details
$(document).ready(function () {
    $("#toggleDetails").click(function () {
        $("#personalDetails").slideToggle();

        if ($(this).text().trim() === "Hide Personal Details") {
            $(this).text("Show Personal Details");
        } else {
            $(this).text("Hide Personal Details");
        }
    });
});