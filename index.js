const textInput = document.getElementById('text');
const voiceSelect = document.getElementById('voice');
const rateInput = document.getElementById('rate');
const pitchInput = document.getElementById('pitch');
const speakBtn = document.getElementById('speakBtn');
const wave = document.getElementById('wave');

let voices = [];

function loadVoices() {
  voices = speechSynthesis.getVoices();
  voiceSelect.innerHTML = '';
  voices.forEach((voice, i) => {
    const option = document.createElement('option');
    option.value = i;
    option.textContent = `${voice.name} (${voice.lang})`;
    voiceSelect.appendChild(option);
  });
}

loadVoices();
if (speechSynthesis.onvoiceschanged !== undefined) {
  speechSynthesis.onvoiceschanged = loadVoices;
}

speakBtn.addEventListener('click', () => {
  const text = textInput.value.trim();

  if (!text) {
    textInput.style.border = '2px solid #ff4d4d';
    textInput.placeholder = 'Escreve algo antes de falar!';
    textInput.classList.add('shake');

    setTimeout(() => {
      textInput.style.border = 'none';
      textInput.placeholder = 'Escreve aqui e ouve a voz...';
      textInput.classList.remove('shake');
    }, 2000);

    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = voices[voiceSelect.value];
  utterance.rate = rateInput.value;
  utterance.pitch = pitchInput.value;

  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);

  wave.classList.remove('paused');

  utterance.onend = () => {
    wave.classList.add('paused');
  };
});
