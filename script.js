
    <!-- ==================== JAVASCRIPT ==================== -->

    <script src="script.js"></script>
    <!-- Connects the HTML document to a JavaScript file.

         src specifies the location of the JavaScript file.

         JavaScript will control:
         - Switching between pages
         - Searching for research articles
         - Displaying article information
         - Generating debate cards
         - Copying completed cards
         - Clearing input fields

         It is placed at the bottom so that the HTML elements
         are loaded before JavaScript tries to access them -->
    <script>
        
// Creates a function called showPage.
// A function is a block of code that performs a task.
// The parameter "page" tells the function which page to open.

function showPage(page) {

    // document.getElementById finds an HTML element
    // using its unique ID.

    // style.display = "none" hides an HTML element.

    document.getElementById("homePage").style.display = "none";

    document.getElementById("searchPage").style.display = "none";

    document.getElementById("cutterPage").style.display = "none";


    // style.display = "block" makes an element visible.

    // This displays the page that the user clicked on.

    document.getElementById(page).style.display = "block";

}
    
    </script>
<script src="script.js"></script>
/* connects file to HTML */

