function validateRegister() {
    var name = document.getElementById("fullName").value;
    var id = document.getElementById("studentId").value;
    var email = document.getElementById("email").value;
    var eventSelect = document.getElementById("event").value;

    if (name === "" || id === "") {
        window.alert("Please enter your Full Name and Student ID.");
        return false;
    }

    var hasAt = false;
    var i;

    for (i = 0; i < email.length; i++) {
        if (email.charAt(i) === "@") {
            hasAt = true;
        }
    }

    if (hasAt === false) {
        window.alert("Please enter a valid email address.");
        return false;
    }

    if (eventSelect === "") {
        window.alert("Please select a training session.");
        return false;
    }
    
    window.alert("Registration Successful for " + name + "!");
    return false;
}  

function validateContact() {
    var name = document.getElementById("cname").value;
    var email = document.getElementById("cemail").value;
    var message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        window.alert("Please fill out all contact fields.");
        return false;
    }
    window.alert("Thank you, " + name + "! Your message has been sent to our instructors.");
    return false;
}

function showDetails(id) {
    var element = document.getElementById(id);
    if (element.style.display === "block") {
        element.style.display = "none";
    } 
    
    else {
        element.style.display = "block";
    }
}

function hideDetails(id) {
    var element = document.getElementById(id);
    element.style.display = "none";
}

function likeEvent(id) {
    var element = document.getElementById(id);
    if (element.style.color === "yellow") {
        element.style.color = "";
    } else {
        element.style.color = "yellow";
    }
}

function filterEvents() {
    var searchVal = document.getElementById("searchInput").value;
    searchVal = searchVal.toLowerCase();
    
    var event1 = document.getElementById("event1");
    var event2 = document.getElementById("event2");
    var event3 = document.getElementById("event3");
    var event4 = document.getElementById("event4");
    
    var text1 = event1.innerHTML;
    var text2 = event2.innerHTML;
    var text3 = event3.innerHTML;
    var text4 = event4.innerHTML;

    text1 = text1.toLowerCase();
    text2 = text2.toLowerCase();
    text3 = text3.toLowerCase();
    text4 = text4.toLowerCase();

    var found1 = false;
    var j;
    for (j = 0; j < text1.length; j++) {
        if (text1.substring(j, j + searchVal.length) === searchVal) {
            found1 = true;
        }
    }

    if (found1 === true) {
        event1.style.display = "block";
    } else {
        event1.style.display = "none";
    }
    
    var found2 = false;
    var k;

    for (k = 0; k < text2.length; k++) {
        if (text2.substring(k, k + searchVal.length) === searchVal) {
            found2 = true;
        }
    }

    if (found2 === true) {
        event2.style.display = "block";
    } else {
        event2.style.display = "none";
    }
    
    var found3 = false;
    var m;
    for (m = 0; m < text3.length; m++) {
        if (text3.substring(m, m + searchVal.length) === searchVal) {
            found3 = true;
        }
    }

    if (found3 === true) {
        event3.style.display = "block";
    } else {
        event3.style.display = "none";
    }
    
    var found4 = false;
    var n;

    for (n = 0; n < text4.length; n++) {
        if (text4.substring(n, n + searchVal.length) === searchVal) {
            found4 = true;
        }
    }

    if (found4 === true) {
        event4.style.display = "block";
    } else {
        event4.style.display = "none";
    }
}

