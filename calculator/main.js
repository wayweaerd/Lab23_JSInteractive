const form = document.getElementById('profileForm');
const clearBtn = document.getElementById('clearBtn');
const resultCard = document.getElementById('result');

const resName = document.getElementById('resName');
const resAge = document.getElementById('resAge');
const resCity = document.getElementById('resCity');
const resHobby = document.getElementById('resHobby');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const inputs = [
        document.getElementById('name'),
        document.getElementById('age'),
        document.getElementById('city'),
        document.getElementById('hobby')
    ];

    inputs.forEach(input => input.classList.remove('error'));

    let isValid = true;
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        }
    });

    if (isValid) {
        resName.textContent = inputs[0].value.trim();
        resAge.textContent = inputs[1].value.trim();
        resCity.textContent = inputs[2].value.trim();
        resHobby.textContent = inputs[3].value.trim();
        resultCard.classList.remove('hidden');
    } else {
        resultCard.classList.add('hidden');
        alert('Пожалуйста, заполните все поля!');
    }
});

clearBtn.addEventListener('click', () => {
    form.reset();
    resultCard.classList.add('hidden');
    document.querySelectorAll('input').forEach(input => input.classList.remove('error'));
});