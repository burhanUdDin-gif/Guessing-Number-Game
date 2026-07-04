
let randomValue = Math.floor(Math.random() * 101);
let attemtLeft = 10;
let attemptmade = 0;

document.querySelector('.click-button').addEventListener('click', () => {
    processFunction();
})

document.getElementById('message').addEventListener('keydown', (event) => {
    if(event.key === 'Enter') {
        processFunction()
    }
})


document.querySelector('.new-game-button').addEventListener('click', () => {
    cleanScreen();
})


function processFunction() {
    const inputTag = Number(document.getElementById('message').value);
    if(document.getElementById('message').value.trim() === '' || isNaN(inputTag) || inputTag < 1 || inputTag > 100) {
        document.querySelector('.feedback-message').innerHTML = 'Please enter a valid number between 1 and 100.';
        return;
    }

    attemtLeft--;
    let bestRange = ++attemptmade;
    
    if(attemtLeft <= 0) {
        document.querySelector('.feedback-message')
        .innerHTML=`Game Over! The number was ${randomValue}`;
        document.getElementById('message').value = '';
        document.getElementById('message').disabled = true;
        return;
    }


    if(inputTag === randomValue) {
        document.querySelector('.feedback-message')
        .innerHTML = `Congrats You Won the Game Number is: ${inputTag}`;
        document.querySelector('.score-result-js')
            .innerHTML = bestRange;
        
        document.getElementById('message').disabled = true;
        return;
    }else if(inputTag < randomValue) {
        document.querySelector('.feedback-message')
        .innerHTML = `Too Low! Attempt left: ${attemtLeft}`;
    }else if(inputTag > randomValue) {
        document.querySelector('.feedback-message')
        .innerHTML = `Too High! Attempt left: ${attemtLeft}`;
    }

    let attemptResult = document.querySelector('.attemp-result-js');
    attemptResult.innerHTML = attemptmade;
    document.getElementById('message').value = '';
    
    
}

function cleanScreen() {

    randomValue = Math.floor(Math.random() * 101);
    attemtLeft = 10;
    attemptmade = 0;
    document.getElementById('message').value = '';
    document.querySelector('.score-result-js').innerHTML = '-';
    document.querySelector('.attemp-result-js').innerHTML = 0;
    document.querySelector('.feedback-message').innerHTML = ''
    document.getElementById('message').disabled = false;
    
}