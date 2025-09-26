
function createNameDiv(firstName, lastName) {
    const divElement = document.createElement('div');
    divElement.className = 'name-card';
    

    const firstParagraph = document.createElement('p');
    firstParagraph.textContent = firstName;
    firstParagraph.className = 'first-name';
    

    const secondParagraph = document.createElement('p');
    secondParagraph.textContent = lastName;
    secondParagraph.className = 'last-name';
    

    divElement.appendChild(firstParagraph);
    divElement.appendChild(secondParagraph);
    
  
    const displayArea = document.getElementById('names-display') || document.body;
    

    displayArea.appendChild(divElement);
    

    console.log(`נוסף שם חדש: ${firstName} ${lastName}`);
    

    return divElement;
}


function clearAllNames() {
    const displayArea = document.getElementById('names-display');
    if (displayArea) {
   
        const nameCards = displayArea.querySelectorAll('.name-card');
        nameCards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('removing');
                setTimeout(() => {
                    if (card.parentNode) {
                        card.parentNode.removeChild(card);
                    }
                }, 300);
            }, index * 100);
        });
    }
    
    console.log('כל השמות נוקו');
}


function countNameCards() {
    const displayArea = document.getElementById('names-display');
    if (displayArea) {
        const count = displayArea.querySelectorAll('.name-card').length;
        console.log(`כמות כרטיסי השמות: ${count}`);
        return count;
    }
    return 0;
}


const examples = {

    createExamples: function() {
        createNameDiv('דוגמה', 'ראשונה');
        setTimeout(() => createNameDiv('דוגמה', 'שנייה'), 200);
        setTimeout(() => createNameDiv('דוגמה', 'שלישית'), 400);
    },
    
    createSequence: function(names) {
        names.forEach((name, index) => {
            setTimeout(() => {
                createNameDiv(name.first, name.last);
            }, index * 500);
        });
    }
};

