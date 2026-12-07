const menuBtn = document.querySelector("#menuBtn")
const menu = document.querySelector("nav")

const hanziBtn = document.querySelector("#hanziBtn")
const hanziList = document.querySelector("#hanziList")
const infoText = document.querySelector("#info")

const title = document.querySelector("#title")
const modeLearn = document.querySelector("#modeLearn")
const modePractice = document.querySelector("#modePractice")

const popUp = document.querySelector("#popUp")
const popUpCloseBtn = document.querySelector("#popUpCloseBtn")
const itemsList = document.querySelectorAll("area")
const pinyin = document.querySelector("#pinyinText")
const hanzi = document.querySelector("#hanziText")
const def = document.querySelector("#defText")
const tracing = document.querySelector("#tracing")
const accuracyText = document.querySelector("#accuracy")

const cmdClear = document.querySelector(".cmdClear")

// takes the element to open, the button meant to open it, and if it is open
function open(container, btn, isOpen){
    if (isOpen){
        container.style.display = "none";
    }

    else{
        container.style.display = "flex";
    }
}

// navigation (hanzi and mode) menu
let menuOpen = false;
menuBtn.addEventListener("click", () => {
    open(menu, menuBtn, menuOpen)
    if (menuOpen){
        menuOpen = false;
    }

    else{
        menuOpen = true;
    }
})

// hanzi list up/down menu and formatting the arrow
let hanziOpen = false;
hanziBtn.addEventListener("click", () => {
    open(hanziList, hanziBtn, hanziOpen)
    if (hanziOpen){
        hanziBtn.style.rotate = "0deg";
        hanziBtn.style.padding.top = "0";
        hanziOpen = false;
    }

    else{
        hanziBtn.style.rotate = "180deg";
        hanziBtn.style.padding.top = ".75%";
        hanziOpen = true;
    }
})


// switches the current mode based on what is selected
// sets the title to the correct mode
let currentMode = "Learn"
function switchMode(newBtn, oldBtn){
    newMode = newBtn.textContent;
    if (newMode != currentMode){
        oldBtn.style.textDecoration = "none";
        newBtn.style.textDecoration = "underline";
        currentMode = newMode;

        if (currentMode == "Learn"){
            title.textContent = "学习: ";
        }
        else if (currentMode == "Practice"){
            title.textContent = "练习: ";
        }
    }
    checkRoom()
}

// sets title to correct room
// future will have different rooms to check
let currentRoom = "bedroom"
function checkRoom(){
    if (currentRoom == "bedroom"){
        if (!title.textContent.includes("卧室")){
            title.textContent += "卧室"
        }
    }
}

modeLearn.addEventListener("click", () => {
    switchMode(modeLearn, modePractice);
})

//switch to practice mode and begin new setup
modePractice.addEventListener("click", () => {
    switchMode(modePractice, modeLearn);
    popUp.style.display = "none";
})

const allVocab = new Map
let userVocab = new Map

allVocab.set("bed", ["Chuáng", "床"])
allVocab.set("window", ["Chuāng", "窗"])
allVocab.set("desk", ["Zhuō", "桌"])
allVocab.set("chair", ["Yǐ", "椅"])
allVocab.set("wardrobe", ["Guì", "柜"])
allVocab.set("shelf", ["Jià", "架"])
allVocab.set("lamp", ["Dēng", "灯"])
allVocab.set("cabinet", ["Chú", "橱"])

// when an area is pressed, fill the texts with the correct pinyin, hanzi, and def
// also, allows popup with canvas to be drawn
itemsList.forEach((item) =>{
    item.addEventListener("click", () =>{
        accuracyText.textContent = "";
        if (currentMode == "Learn"){
            pinyinText.textContent = allVocab.get(item.alt)[0];
            hanziText.textContent = allVocab.get(item.alt)[1];
            defText.textContent = item.alt;
            popUp.style.display = "flex";
            path = "hanziTracing/" + item.alt + ".png";
            tracing.src = path;
        }
    })

    item.addEventListener("mouseenter", ()=>{
        if (currentMode == "Learn"){
            item.style.cursor = "pointer";
        }
        else{
            item.style.cursor = "default";
        }
    })
})

// clears accuracy text
cmdClear.addEventListener("click", () =>{
    accuracyText.textContent = "";
})

// clears accuracy text and closes popup
popUpCloseBtn.addEventListener("click", ()=>{
    popUp.style.display = "none";
    accuracyText.textContent = "";
})

// userVocab.set("star", ["Xīng", "星"])

// checks for the character in the userVocab list
function checkUpdateUserVocab(pinyin, hanzi){
    let found = false;
    userVocab.forEach(((value, key) => {
        if ((value[0] == pinyin) && (value[1] == hanzi)){
            found = true;
        }
    }))
    return found;
}

// removes default text after user learns a character
function removeInfoText(){
    if (userVocab.size >=1){
        infoText.style.display = "none";
        hanziList.style.margin.top = "0";
    }
}

// adds the learned character to the nav hanzi list
function createLearned(pinyin, hanzi){
    found = checkUpdateUserVocab(pinyin, hanzi);

    // if not learned yet, add it in
    if (!found){
        const hanziList = document.getElementById("hanziList");
        const newLearned = document.createElement("li");
        newLearned.className = "learned";

        const newPinyin = document.createElement("h3")
        newPinyin.className = "font pinyinTextLearned";
        newPinyin.textContent = pinyin;

        const newHanzi = document.createElement("h1")
        newHanzi.className = "font hanziTextLearned";
        newHanzi.textContent = hanzi;

        hanziList.appendChild(newLearned);
        newLearned.appendChild(newPinyin);
        newLearned.appendChild(newHanzi);

        userVocab.set(defText.textContent, [pinyin, hanzi])
    }

    // otherwise, do not duplicate
    else{
        accuracyText.textContent = "Already learned.";
    }

    removeInfoText();
}

const questions = new Map

questions.set("What is this?", ["Zhè shì shénme?", "这是什么？"])
questions.set("How do you write this?", ["Zhège zěnme xiě?", "这个怎么写？"])