const menuBtn = document.querySelector("#menuBtn")
const menu = document.querySelector('nav')

const hanziBtn = document.querySelector("#hanziBtn")
const hanzi = document.querySelector("#hanzi")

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
    open(hanzi, hanziBtn, hanziOpen)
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



const allVocab = new Map
let userVocab = new Map

allVocab.set("bed", ["Chuáng", "床"])
allVocab.set("window", ["Chuāng", "窗"])
allVocab.set("desk", ["Zhuō", "桌"])
allVocab.set("chair", ["Yǐ", "椅"])
allVocab.set("wardrobe", ["Guì", "柜"])
allVocab.set("shelf", ["Chuāng", "窗"])
allVocab.set("lamp", ["Dēng", "灯"])
allVocab.set("endTable", ["Chú", "橱"])

const questions = new Map

questions.set("What is this?", ["Zhè shì shénme?", "这是什么？"])
questions.set("How do you write this?", ["Zhège zěnme xiě?", "这个怎么写？"])