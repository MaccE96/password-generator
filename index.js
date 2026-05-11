const passwordDisplay = document.getElementById('password')
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const uppercase = document.getElementById('uppercase');
const lowercase = document.getElementById('lowercase');
const numbers = document.getElementById('numbers');
const symbols = document.getElementById('symbols');

lengthSlider.addEventListener("input", function () {
  lengthValue.textContent = lengthSlider.value;
});

const generateButton = document.getElementById('generateButton');
generateButton.addEventListener('click', generatePassword);

generateButton.addEventListener('click', function () {
    console.log('uppercase:', uppercase.checked);
    console.log('lowercase:', lowercase.checked);
    console.log('numbers:', numbers.checked);
    console.log('symbols:', symbols.checked);
});

document.querySelectorAll('input[type="checkbox"]').forEach(box => {
  box.addEventListener('change', () => {
    console.log(`${box.name} → ${box.checked}`);
    
    const length = parseInt(document.getElementById('length').value);
    const includeUpper = document.getElementById('uppercase').checked;
    const includeLower = document.getElementById('lowercase').checked;
    const includeNumbers = document.getElementById('numbers').checked;
    const includeSymbols = document.getElementById('symbols').checked;
    const strength = calculatePasswordStrength(includeUpper, includeLower, includeNumbers, includeSymbols);
    updateStrengthIndicator(strength);
    
  });
});

function generatePassword() {
    const length = parseInt(document.getElementById('length').value);
    const includeUpper = document.getElementById('uppercase').checked;
    const includeLower = document.getElementById('lowercase').checked;
    const includeNumbers = document.getElementById('numbers').checked;
    const includeSymbols = document.getElementById('symbols').checked;

    const upperChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+[]{}<>?/|';

    let chars = '';
    if (includeUpper) chars += upperChars;
    if (includeLower) chars += lowerChars;
    if (includeNumbers) chars += numberChars;
    if (includeSymbols) chars += symbolChars;

    if (chars === '') {
        alert("Välj minst en teckenuppsättning.");
        return;
    }

    if (length < 6) {
        alert("Ditt lösenord är för kort, du behöver ha minst 6 karaktärer")
        return;
    }

    let password = '';
    for (let i = 0; i < length; i++) {
        const index = Math.floor(Math.random() * chars.length);
        password += chars[index];
    }

    document.getElementById('password').textContent = password;

}

const copyIcon = document.getElementById('copyIcon');

copyIcon.addEventListener('click', function () {
    const password = document.getElementById('password').textContent;

    if (password && password !== 'Ditt lösenord visas här') {
        navigator.clipboard.writeText(password)
            .then(() => {
                alert('Lösenord kopierat till urklipp!');
            })
            .catch(err => {
                alert('Misslyckades att kopiera:', err);
            });
    } else {
        alert('Generera ett lösenord först!');
    }
});

function calculatePasswordStrength(upper, lower, numbers, symbols) {
    let strength = 0;

    if (upper) strength++;
    if (lower) strength++;
    if (numbers) strength++;
    if (symbols) strength++;

    return Math.min(strength, 4);
}

function updateStrengthIndicator(strength) {
    const bar1 = document.querySelector('.bar1');
    const bar2 = document.querySelector('.bar2');
    const bar3 = document.querySelector('.bar3');
    const bar4 = document.querySelector('.bar4');

    const bars = [bar1, bar2, bar3, bar4];
    
    bars.forEach(bar => {
    bar.style.backgroundColor = 'transparent';
    });
    const strengthText = document.getElementById('strengthText');
    

    if (strength >= 1) bar1.style.backgroundColor = 'red';
    if (strength >= 2) bar2.style.backgroundColor = 'orange';
    if (strength >= 3) bar3.style.backgroundColor = 'limegreen';
    if (strength >= 4) bar4.style.backgroundColor = 'limegreen';

    switch (strength) {
        case 1:
            strengthText.textContent = 'Very Weak';
            break;
        case 2:
            strengthText.textContent = 'Weak';
            break;
        case 3:
            strengthText.textContent = 'Strong';
            break;
        case 4:
            strengthText.textContent = 'Unhackable';
            break;
        default:
            strengthText.textContent = '';
    }

}

function initStrengthBars() {
  const length = parseInt(document.getElementById('length').value);
  const upper = document.getElementById('uppercase').checked;
  const lower = document.getElementById('lowercase').checked;
  const numbers = document.getElementById('numbers').checked;
  const symbols = document.getElementById('symbols').checked;

  const strength = calculatePasswordStrength(length, upper, lower, numbers, symbols);
  updateStrengthIndicator(strength);
}

document.addEventListener('DOMContentLoaded', initStrengthBars);

