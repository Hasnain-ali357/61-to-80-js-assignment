
// Task 1: Student Profile Card

let student = {
    name: "M Hasnain Qadri",
    course: "Web Development",
    city: "Karachi"
};

document.getElementById("profileBtn").onclick = function() {

    console.log(student.name);
    console.log(student["course"]);
    console.log(student.city);

    document.getElementById("profile").innerHTML =
        "Name: " + student.name +
        "<br>Course: " + student.course +
        "<br>City: " + student.city;

};


// Task 2: Simple Method

student.greet = function() {
    return "Hi, I am " + this.name;
};

document.getElementById("greetBtn").onclick = function() {

    console.log(student.greet());

    document.getElementById("greeting").innerHTML =
        student.greet();

};


// Task 3: Book Constructor

function Book(title, author) {
    this.title = title;
    this.author = author;
}

let book1 = new Book("JavaScript Basics", "John");
let book2 = new Book("HTML Guide", "David");

document.getElementById("booksBtn").onclick = function() {

    console.log(book1);
    console.log(book2);

    document.getElementById("books").innerHTML =
        "Book 1: " + book1.title +
        "<br>Author: " + book1.author +
        "<br><br>Book 2: " + book2.title +
        "<br>Author: " + book2.author;

};


// Task 4: Edit and Delete

document.getElementById("editBtn").onclick = function() {

    book1.author = "Ali";
    book1.pages = 200;

    delete book1.title;

    console.log(book1);

    document.getElementById("bookEdit").innerHTML =
        "Updated Author: " + book1.author +
        "<br>Pages: " + book1.pages +
        "<br>Title Exists: " + ("title" in book1);

};


// Task 5: Safe Check

let phone = {
    brand: "Infinix",

    ring() {
        return "Ring!";
    }
};

document.getElementById("phoneBtn").onclick = function() {

    console.log("battery" in phone);

    if (typeof phone.ring === "function") {

        console.log(phone.ring());

        document.getElementById("phoneResult").innerHTML =
            "Brand: " + phone.brand +
            "<br>Battery Exists: " + ("battery" in phone) +
            "<br>Ring Method: " + phone.ring();

    }

};


// Task 6: URL Reader

document.getElementById("urlBtn").onclick = function() {

    document.getElementById("output").innerHTML =
        "Full URL: " + location.href +
        "<br>Pathname: " + location.pathname;

};


// Task 7: Reload and Redirect

document.getElementById("reloadBtn").addEventListener("click", function() {
    window.location.reload();
});

document.getElementById("exampleBtn").onclick = function() {

    location.assign("https://example.com");

};


// Task 8: Back Button

document.getElementById("backBtn").onclick = function() {

    history.back();

};


// Task 9: Popup Note

document.getElementById("noteBtn").onclick = function() {

    let newWindow = window.open("", "", "width=360,height=220");

    if (newWindow) {

        newWindow.document.write("<h3>Batch 24 Note</h3>");

        newWindow.document.close();

    } else {

        console.log("Popup blocked");

    }

};
