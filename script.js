const firebaseConfig = {
    apiKey: "AIzaSyAm4solUU5JpAjyOLeZ3UVDJj3nt92qPdY",
    authDomain: "christmas-tree-a9012.firebaseapp.com",
    databaseURL: "https://christmas-tree-a9012-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "christmas-tree-a9012",
    storageBucket: "christmas-tree-a9012.firebasestorage.app",
    messagingSenderId: "296156843713",
    appId: "1:296156843713:web:c4e07b7580cbf4029b0e40"
};

firebase.initializeApp(firebaseConfig);

const notebook = firebase.database().ref("gifts");

const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");

const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");

const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");

const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");

const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;


// DISPLAY GIFTS ON TREE

function showGift(gift) {

    const image = document.createElement("img");

    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";

    image.addEventListener("click", function(event) {

        event.stopPropagation();

        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;

        readBox.showModal();

    });

    tree.appendChild(image);

    giftCount++;

    count.textContent = "gifts: " + giftCount;
}


// LOAD GIFTS FROM FIREBASE

notebook.on("child_added", function(snapshot) {

    showGift(snapshot.val());

});


// START PLACING GIFT

hangButton.addEventListener("click", function() {

    placing = true;

    tree.classList.add("placing");

    hint.hidden = false;

    hangButton.hidden = true;

    cancelButton.hidden = false;

});


// STOP PLACING GIFT

function stopPlacing() {

    placing = false;

    tree.classList.remove("placing");

    hint.hidden = true;

    hangButton.hidden = false;

    cancelButton.hidden = true;

}

cancelButton.addEventListener("click", stopPlacing);


// SELECT POSITION ON TREE

tree.addEventListener("click", function(event) {

    if (!placing) return;

    if (event.target.closest(".gift")) return;

    const box = tree.getBoundingClientRect();

    tapX = Math.round(
        (event.clientX - box.left) / box.width * 100
    );

    tapY = Math.round(
        (event.clientY - box.top) / box.height * 100
    );

    stopPlacing();

    writeBox.showModal();

});


// SAVE MESSAGE AND HANG GIFT

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const picture = form.querySelector(
        "input[name='gift']:checked"
    ).value;

    const name = nameInput.value.trim();

    const message = messageInput.value.trim();

    if (!name || !message) return;

    notebook.push({

        name: name,

        message: message,

        picture: picture,

        x: tapX,

        y: tapY

    });

    form.reset();

    writeBox.close();

});


// CANCEL WRITING

formCancel.addEventListener("click", function() {

    writeBox.close();

});


// CLOSE MESSAGE

closeButton.addEventListener("click", function() {

    readBox.close();

});

// FALLING SNOW

function createSnow() {

    const snow = document.createElement("div");

    snow.className = "snowflake";
    snow.textContent = "❄";

    snow.style.left = Math.random() * 100 + "vw";

    snow.style.animationDuration =
        (5 + Math.random() * 10) + "s";

    snow.style.opacity = Math.random();

    snow.style.fontSize =
        (8 + Math.random() * 12) + "px";

    document.body.appendChild(snow);

    setTimeout(() => {
        snow.remove();
    }, 15000);

}

setInterval(createSnow, 250);