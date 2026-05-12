// --- FILTRO ANTI-VIRUS E ANTI-INJECTION ---

// Funzione per pulire il testo da caratteri sospetti (Sanitizzazione)
function sanitize(text) {
    const temp = document.createElement('div');
    temp.textContent = text;
    return temp.innerHTML; // Trasforma i simboli pericolosi in testo innocuo
}

// Modifica alla funzione di invio chat
function sendChat() {
    const input = document.getElementById('chat-input');
    const senderId = document.getElementById('chat-sender').value;
    const sender = systemData.members.find(m => m.id == senderId);
    
    if (!input.value || !sender) return;

    // PULIZIA DEL TESTO: Rimuove eventuali script malevoli
    const cleanText = sanitize(input.value);

    const channel = systemData.channels.find(c => c.id === systemData.activeChannelId);
    channel.messages.push({
        name: sanitize(sender.name),
        text: cleanText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    input.value = "";
    saveToDisk();
}