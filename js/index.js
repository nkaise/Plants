let navButton = document.querySelector('#nav-button');
let navList = document.querySelector('#nav');
let navButtonImg = document.querySelector('#nav-img');
let navUrl = document.querySelectorAll('#nav-url');

// Иконка бургер

function close() {
    navList.classList.remove('open');
    navButtonImg.src = './img/header/burger-open.svg';
}

navButton.onclick = () => {
    if (navList.classList.toggle('open')) {
        navButtonImg.src = './img/header/burger-close.svg';
        navList.addEventListener('click', function (event) {
            if(event.target.tagName === "A") close();
          });
    } else {
        navButtonImg.src = './img/header/burger-open.svg';
    }
}

// Блюр эффект блока service

let serviceBtns = document.querySelectorAll('.service-btn');

let gardenBtn = document.querySelector('#gardenBtn');
let lawnBtn = document.querySelector('#lawnBtn');
let plantingBtn = document.querySelector('#plantingBtn');

var gardenCard = document.querySelectorAll('.garden');
var lawnCard = document.querySelectorAll('.lawn');
var plantingCard = document.querySelectorAll('.planting');

var btns = [gardenBtn, lawnBtn, plantingBtn];
var btnsName = ['gardenBtn', 'lawnBtn', 'plantingBtn']
var cards = [gardenCard, lawnCard, plantingCard];

var btnCard = {
    gardenBtn: gardenCard, 
    lawnBtn: lawnCard, 
    plantingBtn: plantingCard
};

function getNeedBlurCard (btnId) {
    let cardList = []
    for (const [key, value] of Object.entries(btnCard)) {
        if (key != btnId) {
            cardList.push(value)
        }
    }
    return cardList
}

var cardState = {
    gardenBtn: false, // не заблюрены
    lawnBtn: false, 
    plantingBtn: false
};

var pushedBtn = [];

function calculateCardState () {
    if (pushedBtn.length == 0) {
        var tmpCardBtn = {
            gardenBtn: false,
            lawnBtn: false, 
            plantingBtn: false
        };
        return tmpCardBtn
    }
    else {
        var tmpCardBtn = {
            gardenBtn: true,
            lawnBtn: true, 
            plantingBtn: true
        };
        for (let i = 0; i < pushedBtn.length; i++) {
            tmpCardBtn[pushedBtn[i]] = false
        }
        return tmpCardBtn
    }
}

function changeCardState (newCardState) {
    for (let i = 0; i < btnsName.length; i++) {
        if (cardState[btnsName[i]] != newCardState[btnsName[i]]) {
            if (cardState[btnsName[i]] == false && newCardState[btnsName[i]] == true) {
                btnCard[btnsName[i]].forEach (elem => {
                    elem.classList.add('blured')
                })
            } else {
                btnCard[btnsName[i]].forEach (elem => {
                        elem.classList.remove('blured')
                })
            }
        }
    }
}

function pushBtn (e) {
    var btnId = e.target.id; // узнаём id кнопки по которой кликнули
    if (e.target.classList.contains('color') == false) {
        if (pushedBtn.length == 0 || pushedBtn.length == 1) {
            btns.forEach (btn => {
                if (btn.id == btnId) {
                    pushedBtn.push(btnId);
                    btn.classList.add('color');
                    var newCardState = calculateCardState();
                    changeCardState(newCardState)
                    cardState = newCardState
                }
            }) // меняем цвет кнопки если кликнули
        }
    }
    else {
        btns.forEach (btn => {
            if (btn.id == btnId) {
                var index = pushedBtn.indexOf(btnId);
                var x = pushedBtn.splice(index, 1);
                btn.classList.remove('color');
                var newCardState = calculateCardState();
                changeCardState(newCardState)
                cardState = newCardState
            }
        }) // меняем цвет кнопки если кликнули
    }
}

Object.keys(btnCard).forEach (btn => {
    addEventListener('click', pushBtn);
})

// price box open

var pricesBoxImg = document.querySelectorAll('.prices-box-img');
var pricesBoxBtn = document.querySelectorAll('.prices-box-btn');
var pricesBoxBlock = document.querySelector('.prices-box');
var openedBox = 0;

var basicBtn = document.querySelector('.basic-btn');
var standBtn = document.querySelector('.stand-btn');
var proBtn = document.querySelector('.pro-btn');
var btnsArray = [basicBtn, standBtn, proBtn];
var clickedBtn = [];

var basicBox = document.querySelector('.basic-box');
var standBox = document.querySelector('.stand-box');
var proBox = document.querySelector('.pro-box');
var boxesArray = [basicBox, standBox, proBox];

for (let i = 0; i < 3; i++) {
    btnsArray[i].addEventListener('click', () => {
        if (clickedBtn.includes(btnsArray[i])) {
            boxesArray[i].classList.remove('open');
            pricesBoxBlock.classList.remove('open');
        }
        if (clickedBtn.length != 0 && (!clickedBtn.includes(btnsArray[i]))) {
            let ind = btnsArray.indexOf(clickedBtn[0]); // узнаём какая кнопка нажата уже (индекс)
            boxesArray[ind].classList.remove('open');
            clickedBtn = [];
            boxesArray[i].classList.add('open');
            pricesBoxBlock.classList.add('open');
            clickedBtn.push(btnsArray[i]);
        }
        if (clickedBtn.length === 0) {
            boxesArray[i].classList.add('open');
            pricesBoxBlock.classList.add('open');
            clickedBtn.push(btnsArray[i]);
        }
    })
}

// Contact open

var btnImg = document.querySelector('.contact-btn-img');
var titleContact = document.querySelector('.contact-btn'); // City кнопка
var cities = document.querySelector('.contact-cities'); // выпадающий список
var contactBtnTitle = document.querySelector('.contact-btn-title'); // сюда записываем название выбранного города
var accordionUp = document.querySelector('.contact-btn-img');
var renderCardCity = document.querySelector('.render-card-city');

var firstCity = document.querySelector('.first');
var secondCity = document.querySelector('.second');
var thirdCity = document.querySelector('.third');
var fourthCity = document.querySelector('.fourth');
var citiesArray = [firstCity, secondCity, thirdCity, fourthCity];
var citiesStringArray = ['firstCity', 'secondCity', 'thirdCity', 'fourthCity'];

var cityInfo = {
    'firstCity': {
        "name-city": "Canandaigua, NY",
        "num-phone": "+1 585 393 0001",
        "full-address": "151 Charlotte Street"
    },
    'secondCity': {
        "name-city": "New York City",
        "num-phone": "+1 212 456 0002",
        "full-address": "9 East 91st Street"
    },
    'thirdCity': {
        "name-city": "Yonkers, NY",
        "num-phone": "+1 914 678 0003",
        "full-address": "511 Warburton Ave"
    },
    'fourthCity': {
        "name-city": "Sherrill, NY",
        "num-phone": "+1 315 908 0004",
        "full-address": "14 WEST Noyes BLVD"
    }
};

var nameCity = document.querySelector('.name-city');
var numPhone = document.querySelector('.num-phone');
var fullAddress = document.querySelector('.full-address');

btnImg.addEventListener('click', () => {
    titleContact.classList.toggle('open');
    cities.classList.toggle('open');
    accordionUp.classList.toggle('open');
    renderCardCity.classList.remove('open');
    contactBtnTitle.textContent = 'City';
})

citiesArray.forEach(city => {
    city.addEventListener('click', () => {
        cities.classList.remove('open');
        renderCardCity.classList.toggle('open');
        let ind = citiesArray.indexOf(city); // индекс города на который нажали
        console.log(cityInfo[citiesStringArray[ind]]['name-city']);
        contactBtnTitle.textContent = cityInfo[citiesStringArray[ind]]['name-city'];
        nameCity.textContent = cityInfo[citiesStringArray[ind]]['name-city'];
        numPhone.textContent = cityInfo[citiesStringArray[ind]]['num-phone'];
        fullAddress.textContent = cityInfo[citiesStringArray[ind]]['full-address'];
    })
})
