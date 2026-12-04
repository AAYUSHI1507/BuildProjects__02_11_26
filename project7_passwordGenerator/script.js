const passwordLengthInp = document.getElementById('passwordLength');
const passGenForm = document.getElementById('passwordGenerate');
const resultInp = document.getElementById('generatedPasswordResult');
const lengthLabel = document.getElementById('LengthOfPass');
const copyBtn = document.getElementById('copy-btn');
const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');

const CHAR_SETS = {
    includeUpperCase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    includeLowercase: 'abcdefghijklmnopqrstuvwxyz',
    includeNumbers: '0123456789',
    includeSymbols: '$#@!%^&*+=_-',
};

passwordLengthInp.addEventListener('input', updateLengthLabel);
passGenForm.addEventListener('submit', generatePasswordFunction);
copyBtn.addEventListener('click', copyPassword);

function updateLengthLabel() {
    lengthLabel.textContent = passwordLengthInp.value;
}

// Cryptographically secure random integer in [0, max)
function secureRandomInt(max) {
    const limit = Math.floor(0x100000000 / max) * max; // avoid modulo bias
    const buf = new Uint32Array(1);
    do {
        crypto.getRandomValues(buf);
    } while (buf[0] >= limit);
    return buf[0] % max;
}

function generatePasswordFunction(eve) {
    eve.preventDefault();

    const selectedSets = Object.keys(CHAR_SETS)
        .filter((name) => passGenForm.elements[name].checked)
        .map((name) => CHAR_SETS[name]);

    if (selectedSets.length === 0) {
        alert('Please select at least one option.');
        return;
    }

    const length = Math.max(Number(passwordLengthInp.value), selectedSets.length);
    const allChars = selectedSets.join('');

    // Guarantee at least one character from every selected set
    const chars = selectedSets.map((set) => set[secureRandomInt(set.length)]);
    while (chars.length < length) {
        chars.push(allChars[secureRandomInt(allChars.length)]);
    }

    // Fisher-Yates shuffle so the guaranteed characters aren't always first
    for (let i = chars.length - 1; i > 0; i--) {
        const j = secureRandomInt(i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
    }

    resultInp.value = chars.join('');
    resetCopyIcon();
    updateStrength(chars.length, allChars.length);
}

// Estimate strength from entropy: length * log2(pool size)
function updateStrength(length, poolSize) {
    const bits = length * Math.log2(poolSize);
    let level = 'weak';
    if (bits >= 70) level = 'strong';
    else if (bits >= 45) level = 'medium';

    strengthFill.className = level;
    strengthText.textContent = level.charAt(0).toUpperCase() + level.slice(1);
}

async function copyPassword() {
    const password = resultInp.value;
    if (!password) {
        alert('Generate a password first.');
        return;
    }
    try {
        await navigator.clipboard.writeText(password);
    } catch (err) {
        // Fallback for non-secure contexts (e.g. file://)
        resultInp.select();
        document.execCommand('copy');
        window.getSelection().removeAllRanges();
    }
    showCopied();
}

let copyTimer;
function showCopied() {
    const icon = copyBtn.querySelector('i');
    icon.className = 'fa-solid fa-check';
    copyBtn.title = 'Copied!';
    clearTimeout(copyTimer);
    copyTimer = setTimeout(resetCopyIcon, 1500);
}

function resetCopyIcon() {
    copyBtn.querySelector('i').className = 'far fa-copy';
    copyBtn.title = 'Copy password';
}

updateLengthLabel();
