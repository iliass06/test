// Simulation de réponse chatbot simple
const input = document.getElementById('chat-input');
const box = document.getElementById('chat-box');

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const msg = input.value;
        box.innerHTML += `<div><b>Vous:</b> ${msg}</div>`;
        input.value = '';
        
        setTimeout(() => {
            box.innerHTML += `<div><b>Bot:</b> Je simule une réponse pour "${msg}"...</div>`;
        }, 500);
    }
});

// Simulation de compte à rebours
function updateTimer() {
    const now = new Date().toLocaleTimeString();
    document.getElementById('countdown').innerText = now;
}
setInterval(updateTimer, 1000);
