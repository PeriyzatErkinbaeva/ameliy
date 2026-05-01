const mainCircle = document.getElementById('main-circle');
const inputContainer = document.getElementById('input-container');
const input1 = document.getElementById('input1');
const input2 = document.getElementById('input2');
const sendBtn = document.getElementById('send-btn');

// "Ustin bas" degende inputlardı shıǵarıw
mainCircle.addEventListener('click', () => {
    mainCircle.classList.add('hidden');
    inputContainer.classList.remove('hidden');
});

// Kirgiziwlerdi tekseriw funkciyası
function checkInputs() {
    const val1 = input1.value.toLowerCase().trim();
    const val2 = input2.value.toLowerCase().trim();

    // 1-sóz "hello", 2-sóz "world" bolǵanda samolyot shıǵadı
    if (val1 === 'hello' && val2 === 'world') {
        sendBtn.classList.remove('hidden');
    } else {
        sendBtn.classList.add('hidden');
    }
}

// Hár bir háripti jazǵanda tekserip turıw
input1.addEventListener('input', checkInputs);
input2.addEventListener('input', checkInputs);

// Samolyot basılǵanda hámme zat Telegramdagıday joq bolıp ketiwi
sendBtn.addEventListener('click', () => {
    inputContainer.style.opacity = '0';
    inputContainer.style.transform = 'scale(0)';
    inputContainer.style.transition = 'all 0.5s ease';
    
    setTimeout(() => {
        alert("Xabar jiberildi!");
        location.reload(); // Betni qayta júklew (basına qaytıw ushın)
    }, 500);
});