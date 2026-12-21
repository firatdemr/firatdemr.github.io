// Fırat Demir Personal Website - JavaScript

// Side Menu: show or hide the skill list
function showSkills() {
    var list = document.getElementById("SkillList");
    var button = document.getElementById("SkillButton");

    if (list.style.display == "none") {
        list.style.display = "block";
        button.innerHTML = "Hide Skills";
    } else {
        list.style.display = "none";
        button.innerHTML = "Show Skills";
    }
}

// Contact Page: show a thank you message and clear the form
function sendMessage() {
    var name = document.getElementById("txtName").value.trim();
    var result = document.getElementById("Result");

    if (name == "") {
        alert("Please enter your name.");
        return false;
    }

    document.ContactForm.reset();
    // textContent writes plain text, so HTML typed in the form is not run
    result.textContent = "Thank you " + name + ", your message has been sent!";
    result.style.display = "block";
    return false; // the page is not reloaded
}

// Contact Page: "Cancel" button also hides the thank you message
function clearMessage() {
    document.getElementById("Result").style.display = "none";
}
