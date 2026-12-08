
// ==================== PAGE NAVIGATION ====================

function showPage(page) {

    // Hides all three pages.
    document.getElementById("homePage").style.display = "none";
    document.getElementById("searchPage").style.display = "none";
    document.getElementById("cutterPage").style.display = "none";

    // Opens the selected page.
    document.getElementById(page).style.display = "block";
}


// ==================== GENERATE CARD ====================

function generateCard() {

    // Collects information from the input fields.

    let author = document.getElementById("author").value;
    let date = document.getElementById("date").value;
    let title = document.getElementById("title").value;
    let publication = document.getElementById("publication").value;
    let url = document.getElementById("url").value;
    let tagline = document.getElementById("tagline").value;
    let card = document.getElementById("card").value;

    // Combines the information into a formatted card.
    // \n creates a new line.

    let finished =
        tagline + "\n\n" +
        author + " (" + date + "). " +
        title + ". " +
        publication + ". " +
        url + "\n\n" +
        card;

    // Displays the finished card.

    document.getElementById("finishedCard").value = finished;
}


// ==================== COPY CARD ====================

function copyCard() {

    let card = document.getElementById("finishedCard").value;

    navigator.clipboard.writeText(card).then(function() {
        alert("Card copied!");
    }).catch(function() {
        alert("Please copy the card manually.");
    });
}


// ==================== CLEAR CARD ====================

function clearCard() {

    // Clears all input fields.

    document.getElementById("author").value = "";
    document.getElementById("date").value = "";
    document.getElementById("title").value = "";
    document.getElementById("publication").value = "";
    document.getElementById("url").value = "";
    document.getElementById("tagline").value = "";
    document.getElementById("card").value = "";
    document.getElementById("finishedCard").value = "";
}

// ==================== PAGE NAVIGATION ====================

// This function controls which page is displayed.

function showPage(page) {

    // Hides all three pages.

    document.getElementById("homePage").style.display = "none";
    document.getElementById("searchPage").style.display = "none";
    document.getElementById("cutterPage").style.display = "none";

    // Displays the page selected by the user.

    document.getElementById(page).style.display = "block";
}


// ==================== GENERATE CARD ====================

function generateCard() {

    // Retrieves the information entered by the user.
    // "let" creates a variable.
    // ".value" retrieves the content of an input field.

    let author = document.getElementById("author").value;
    let date = document.getElementById("date").value;
    let title = document.getElementById("title").value;
    let publication = document.getElementById("publication").value;
    let url = document.getElementById("url").value;
    let tagline = document.getElementById("tagline").value;
    let card = document.getElementById("card").value;

    // Checks whether the user entered evidence.
    // trim() removes unnecessary spaces.

    if (card.trim() === "") {
        alert("Please enter your evidence.");
        return;
    }

    // Combines the information into a debate card.
    // The + symbol connects strings.
    // \n creates a new line.

    let finishedCard =
        tagline + "\n\n" +
        author + " (" + date + "). " +
        '"' + title + '" ' +
        publication + ". " +
        url + "\n\n" +
        card;

    // Displays the completed card.

    document.getElementById("finishedCard").value = finishedCard;
}


// ==================== COPY CARD ====================

function copyCard() {

    // Retrieves the completed card.

    let card = document.getElementById("finishedCard").value;

    // Checks whether a card has been generated.

    if (card.trim() === "") {
        alert("Please generate a card first.");
        return;
    }

    // Copies the card to the clipboard.

    navigator.clipboard.writeText(card).then(function() {

        alert("Card copied successfully!");

    }).catch(function() {

        alert("Please copy the card manually.");

    });
}


// ==================== CLEAR CARD ====================

function clearCard() {

    // Removes the information from every input field.
    // "" represents an empty string.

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

    // Temporary message until the search engine is added.

    document.getElementById("status").textContent =
        "The research search engine is coming soon.";
}
