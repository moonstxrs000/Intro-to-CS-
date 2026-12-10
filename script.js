
// ==================== PAGE NAVIGATION ====================

function showPage(page) {

    // Hides all three sections of the website.

    document.getElementById("homePage").style.display = "none";
    document.getElementById("searchPage").style.display = "none";
    document.getElementById("cutterPage").style.display = "none";

    // Displays the section selected by the user.

    document.getElementById(page).style.display = "block";
}


// ==================== GENERATE CARD ====================

function generateCard() {

    // Retrieves information from each input field.

    let author = document.getElementById("author").value;
    let date = document.getElementById("date").value;
    let title = document.getElementById("title").value;
    let publication = document.getElementById("publication").value;
    let url = document.getElementById("url").value;
    let tagline = document.getElementById("tagline").value;
    let card = document.getElementById("card").value;

    // Combines the information.
    // \n creates a new line.

    let finished =
        tagline + "\n\n" +
        author + " (" + date + "). " +
        title + ". " +
        publication + ". " +
        url + "\n\n" +
        card;

    // Displays the completed debate card.

    document.getElementById("finishedCard").value = finished;
}


// ==================== COPY CARD ====================

function copyCard() {

    // Generates the latest version of the card.

    generateCard();

    let text = document.getElementById("finishedCard").value;

    // Copies the finished card to the clipboard.

    navigator.clipboard.writeText(text).then(function() {

        alert("Card copied!");

    }).catch(function() {

        alert("Please copy the card manually.");

    });
}


// ==================== CLEAR CARD ====================

function clearCard() {

    // Removes text from every input field.

    document.getElementById("author").value = "";
    document.getElementById("date").value = "";
    document.getElementById("title").value = "";
    document.getElementById("publication").value = "";
    document.getElementById("url").value = "";
    document.getElementById("tagline").value = "";
    document.getElementById("card").value = "";
    document.getElementById("finishedCard").value = "";
}


// ==================== CARD SEARCH ====================

function searchArticles() {

    // Temporary message until the research API is added.

    document.getElementById("status").textContent =
        "The research search engine is coming soon.";
}
