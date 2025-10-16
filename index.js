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
      if (!text) return;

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