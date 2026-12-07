const menuBtn = document.querySelector("#menuBtn")
const menu = document.querySelector("nav")

const hanziBtn = document.querySelector("#hanziBtn")
const hanziList = document.querySelector("#hanziList")

const title = document.querySelector("h1")
const modeLearn = document.querySelector("#modeLearn")
const modePractice = document.querySelector("#modePractice")

const popUp = document.querySelector("#popUp")
const popUpCloseBtn = document.querySelector("#popUpCloseBtn")
const itemsList = document.querySelectorAll("area")
const pinyin = document.querySelector("#pinyinText")
const hanzi = document.querySelector("#hanziText")
const def = document.querySelector("#defText")

function open(container, btn, isOpen){
    if (isOpen){
        container.style.display = "none";
    }

    else{
        container.style.display = "flex";
    }
}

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

let currentMode = "learn"
function switchMode(newBtn, oldBtn){
    newMode = newBtn.textContent;
    console.log(newMode)
    if (newMode != currentMode){
        oldBtn.style.textDecoration = "none";
        newBtn.style.textDecoration = "underline";
        currentMode = newMode;

        if (title.textContent.includes("练")){
            title.textContent = "学习: ";
        }
        else{
            title.textContent = "练习: ";
        }
    }
    checkRoom()
}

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

modePractice.addEventListener("click", () => {
    switchMode(modePractice, modeLearn);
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

itemsList.forEach((item) =>{
    item.addEventListener("click", () =>{
        if (currentMode == "learn"){
            pinyinText.textContent = allVocab.get(item.title)[0];
            hanziText.textContent = allVocab.get(item.title)[1];
            defText.textContent = item.title;
            popUp.style.display = "flex";
        }
    })
})

popUpCloseBtn.addEventListener("click", ()=>{
    popUp.style.display = "none";
})

const questions = new Map

questions.set("What is this?", ["Zhè shì shénme?", "这是什么？"])
questions.set("How do you write this?", ["Zhège zěnme xiě?", "这个怎么写？"])