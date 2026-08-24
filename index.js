let cards = []
let sum = 0
let hasblackjack = false
let isalive = false
let message = ''
//to get a cursor on multiple lines select a word and do ctrl+d
let messageEL = document.getElementById('message_el')
let sumEL = document.getElementById('sum_el')
let cardsEL = document.getElementById('cards_el')
//we can use querySelector in the place of getelementbyid but we need to use # to specify id
//let sumEl = document.querySelector("#sum_el")

//creation of objects . they use {}
let player = {
    name: 'Bindhu',
    chips: 150
}


let playerEL = document.getElementById('player_el')
playerEL.textContent = player.name + ' $ ' + player.chips

function getrandomcard() {
    //we gonna treat JQK as 10 and usually ace can be 1 or 11 but for simplicity we gonna choose it as 11
    let number = Math.floor(Math.random() * 13) + 1
    if (number > 10) return 10
    else if (number === 1) return 11
    else return number
}

function startgame() {
    //resetting the game 
    cards = [];
    sum = 0;
    hasblackjack = false;
    isalive = true;

    //starting the new game
    let firstcard = getrandomcard()
    let secondcard = getrandomcard()
    cards.push(firstcard)
    cards.push(secondcard)
    sum = firstcard + secondcard
    isalive = true
    rendergame()
}


function rendergame() {
    cardsEL.textContent = "Cards: "

    for (let i = 0; i < cards.length; i++) {
        cardsEL.textContent += cards[i] + ' '
    }
    sumEL.textContent = 'Sum: ' + sum
    if (sum <= 20) {
        message = 'do u wanna draw a new card ?'
    }
    else if (sum === 21) {
        message = "You've got Black jack!"
        hasblackjack = true
    }
    else {
        message = 'you are out of the game'
        isalive = false
    }
    messageEL.textContent = message
}

let card = 0
function newcard() {
    if (isalive == true && hasblackjack == false) {
        card = getrandomcard()
        sum += card
        cards.push(card)
        rendergame()
    }
    else console.log('You are out of the game try again')
}

//console.log(hasblackjack)
//console.log(isalive)


