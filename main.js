const menuBtn = document.querySelector("#menuBtn")
const menu = document.querySelector("nav")
const imageContainer = document.querySelector("#imageContainer")
const mainContainer = document.querySelector("main")

const hanziBtn = document.querySelector("#hanziBtn")
const hanziList = document.querySelector("#hanziList")
const infoText = document.querySelector("#info")

const title = document.querySelector("#title")
const modeLearn = document.querySelector("#modeLearn")
const modePractice = document.querySelector("#modePractice")

const helpOpenBtn = document.querySelector("#helpOpenBtn")
const helpCloseBtn = document.querySelector("#helpCloseBtn")
const helpContainer = document.querySelector("#help")
const background = document.querySelector("#background")

const itemsList = document.querySelectorAll("area")
const outlineImage = document.querySelector("#outlineImage")
const popUp = document.querySelector("#popUp")
const pinyin = document.querySelector("#pinyinText")
const hanzi = document.querySelector("#hanziText")
const def = document.querySelector("#defText")
const tracing = document.querySelector("#tracing")
const accuracyText = document.querySelector("#accuracy")

const cmdClear = document.querySelector(".cmdClear")

const formContainer = document.querySelector("form")
const inputBox = document.querySelector("#questionNum")
const submit = document.querySelector("#submit")
const nextBtn = document.querySelector("#nextQuestion")

// takes the element to open, the button meant to open it, and if it is open
function open(container, btn, isOpen){
    if (isOpen){
        container.style.display = "none";
    }

    else{
        container.style.display = "flex";
    }
}

// repositions image container when nav bar is closed
function moveImage(openBool){
    if (!openBool){
        mainContainer.style.alignItems = "start";
        mainContainer.style.marginLeft = "3%";
    }
    else{
        mainContainer.style.alignItems = "center";
        mainContainer.style.marginLeft = "0";
    }
}

// makes the pop up size larger when nav is closed
function resizeDrawing(openBool){
    if (!openBool){
        popUp.style.width = "31vw";
    }
    else{
        popUp.style.width = "17vw";
    }
}

// navigation (hanzi and mode) menu
let menuOpen = true;
menuBtn.addEventListener("click", () => {
    open(menu, menuBtn, menuOpen)
    if (menuOpen){
        menuOpen = false;
    }

    else{
        menuOpen = true;
    }
    moveImage(menuOpen);
    resizeDrawing(menuOpen);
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

helpOpenBtn.addEventListener("click", () => {
    helpContainer.style.display = "flex";
    background.style.display = "flex";
})

helpCloseBtn.addEventListener("click", () => {
    helpContainer.style.display = "none";
    background.style.display = "none";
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
            title.textContent += "卧室";
        }
    }
}

// switch to learn mode
modeLearn.addEventListener("click", () => {
    switchMode(modeLearn, modePractice);
    pinyinText.textContent = "Click on an area in the image.";
    hanziText.textContent = "";
    defText.textContent = "Then, draw the character it shows.";
    learning = false;
    tracing.src = "";
    outlineImage.src = "";
    accuracyText.textContent = "";
    formContainer.style.display = "none";
    hanziText.style.fontSize = "7rem";
    hanziText.style.margin = "3rem 0 1.5rem 0";
})

function practiceMode(){
    pinyinText.textContent = "Questions will appear here.";
    hanziText.textContent = "";
    defText.textContent = "Write the answer in the box.";
    learning = false;
    tracing.src = "";
    outlineImage.src = "";
    accuracyText.textContent = "How many practice questions to answer?";
    formContainer.style.display = "flex";
    hanziText.style.fontSize = "3.5rem";
    hanziText.style.margin = "2rem 0 1rem 0";
}

// switch to practice mode and begin new setup
modePractice.addEventListener("click", () => {
    switchMode(modePractice, modeLearn);
    practiceMode();
})

const allVocab = new Map
let userVocab = new Map
// userVocab.set("star", ["Xīng", "星", 0])
// english word, [pinyin, hanzi, number of times practiced]

allVocab.set("bed", ["Chuáng", "床"])
allVocab.set("window", ["Chuāng", "窗"])
allVocab.set("desk", ["Zhuō", "桌"])
allVocab.set("chair", ["Yǐ", "椅"])
allVocab.set("wardrobe", ["Guì", "柜"])
allVocab.set("shelf", ["Jià", "架"])
allVocab.set("lamp", ["Dēng", "灯"])
allVocab.set("cabinet", ["Chú", "橱"])

// sets an image from the folder
function setImage(container, folder, item){
    path = folder + "/" + item + ".png";
    container.src = path;
}

// when an area is pressed, fill the texts with the correct pinyin, hanzi, and def
// also, allows popup with canvas to be drawn
let learning = false;
itemsList.forEach((item) =>{
    item.addEventListener("click", () =>{
        accuracyText.textContent = "";
        if (currentMode == "Learn"){
            pinyinText.textContent = allVocab.get(item.alt)[0];
            hanziText.textContent = allVocab.get(item.alt)[1];

            defText.textContent = item.alt;
            popUp.style.display = "flex";

            setImage(tracing, "hanziTracing", item.alt);
            setImage(outlineImage, "imageOutlines", item.alt);

            learning = true;
        }
    })

    item.addEventListener("mouseover", ()=>{
        if (currentMode == "Learn"){
            item.style.cursor = "pointer";
            setImage(outlineImage, "imageOutlines", item.alt);
        }

        else{
            item.style.cursor = "default";
        }
    })

    item.addEventListener("mouseleave", ()=>{
        if (currentMode == "Learn"){
            if (!learning){
                outlineImage.src = "";
            }
            else{
                setImage(outlineImage, "imageOutlines", defText.textContent);
            }
        }
    })
})

// clears accuracy text
cmdClear.addEventListener("click", () =>{
    accuracyText.textContent = "";
})

// clears accuracy text and closes popup
// popUpCloseBtn.addEventListener("click", ()=>{
//     popUp.style.display = "none";
//     accuracyText.textContent = "";
// })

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
    if (userVocab.size() >=1){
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

        userVocab.set(defText.textContent, [pinyin, hanzi, 0])
    }

    // otherwise, do not duplicate
    else{
        accuracyText.textContent = "Already learned.";
    }

    removeInfoText();
}

const questions = new Map

questions.set("What is this?", ["Zhè shì shénme?", "这是什么?"])
questions.set("How do you write this?", ["Zhège zěnme xiě?", "这个怎么写?"])
questions.set("That has what meaning?", ["Ná shì shénme yìsi?", "拿什么意思?"])

let currentIndex = 0;
let maxIndex;
let allQuestions;

function resetValues(){
    currentIndex = 0;
    maxIndex = 0;
    allQuestions = [];
    nextBtn.textContent = "Next";
}

// gets number of questions from input box
// sets up the popup for the module
function startPractice(){
    resetValues();
    questionNum = inputBox.value; //number of questions
    maxIndex = questionNum;
    inputBox.value = "";
    accuracyText.textContent = "";
    pinyinText.textContent = "";
    defText.textContent = "";
    formContainer.style.display = "none";
    questionList = makeQuestion(questionNum); // [[questionIndex, wordIndex],[questionIndex, wordIndex]...]
    allQuestions = questionList
    setQuestion(allQuestions[currentIndex][0], allQuestions[currentIndex][1]);
}

// makes questions for practice mode
function makeQuestion(number){

    if (number <= userVocab.size()){ //if the number of quesitons is less than or equal to the number of hanzi
        questionList = [];
        for (i=0; i <= number; i++){
        questionIndex = Math.floor(Math.random()*questions.size);
        wordIndex = i;
        questionList.push([questionIndex, wordIndex]);
        }
    }

    else{
        questionList = [];
        for (i=0; i <= number; i++){
            questionIndex = Math.floor(Math.random()*questions.size);
            wordIndex = Math.floor(Math.random()*userVocab.size());
            questionList.push([questionIndex, wordIndex]);
        }
    }
    return questionList;
}

// sets the text values to the proper question (one at a time)
// updates image outlines too
let currentAnswer = "";

function setQuestion(indexQ, indexW){
    var question;
    var word;
    var image;
    var iteratorQ = questions.values();
    var iteratorW = userVocab.entries();

    if (currentIndex == maxIndex-1){
        nextBtn.textContent = "Finish";
    }

    for (i=0;i<=indexQ;i++){
        question = iteratorQ.next().value;
    }

    for (i=0;i<=indexW;i++){
        word = iteratorW.next().value;
    }

    question = question[1];

    setImage(outlineImage, "imageOutlines", word[0]);
    word = word[1]; //pinyin
    word = word[1]; //hanzi
    currentAnswer = word;

    hanziText.textContent = question;
    pinyinText.textContent = (currentIndex+1) + "/" + maxIndex;

    currentIndex+=1;
}

function seeAnswer(){
    answer = currentAnswer;
    return answer;
}

nextBtn.addEventListener("click", () =>{
    nextBtn.style.display = "none";
    accuracyText.textContent = "";
    if (currentIndex != maxIndex){
        setQuestion(allQuestions[currentIndex][0], allQuestions[currentIndex][1]);
    }
    else{
        practiceMode();
    }
})

submit.addEventListener("click", ()=>{
    startPractice();
})