const textInput = document.getElementById("text-input");
const speakButton = document.getElementById("speak-button");
const voiceSelect = document.getElementById("voice-select");

const startButton = document.getElementById("start-recognition");
const stopButton = document.getElementById("stop-recognition");
const outputDiv = document.getElementById("output-text");

let voices = [];

/* ==========================
   Load Available Voices
========================== */

function loadVoices() {
  voices = window.speechSynthesis.getVoices();

  voiceSelect.innerHTML = "";

  voices.forEach((voice, index) => {
    const option = document.createElement("option");

    option.value = index;

    option.textContent = `${voice.name} (${voice.lang})`;

    voiceSelect.appendChild(option);
  });
}

loadVoices();

if (speechSynthesis.onvoiceschanged !== undefined) {
  speechSynthesis.onvoiceschanged = loadVoices;
}

/* ==========================
   Text To Speech
========================== */

speakButton.addEventListener("click", () => {
  const text = textInput.value.trim();

  if (!text) {
    alert("Please enter some text.");
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);

  const selectedVoice = voices[voiceSelect.value];

  if (selectedVoice) {
    utterance.voice = selectedVoice;
  }

  utterance.rate = 1;
  utterance.pitch = 1;
  utterance.volume = 1;

  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
});

/* ==========================
   Speech Recognition
========================== */

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();

  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = "en-US";

  recognition.onresult = (event) => {
    let finalTranscript = "";
    let interimTranscript = "";

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;

      if (event.results[i].isFinal) {
        finalTranscript += transcript + " ";
      } else {
        interimTranscript += transcript;
      }
    }

    

    outputDiv.textContent = finalTranscript + interimTranscript;
  };

  recognition.onerror = (event) => {
    console.error("Recognition Error:", event.error);
  };

  startButton.addEventListener("click", () => {
    recognition.start();

    startButton.disabled = true;
    stopButton.disabled = false;
  });

  stopButton.addEventListener("click", () => {
    recognition.stop();

    startButton.disabled = false;
    stopButton.disabled = true;
  });
} else {
  alert("Speech Recognition is not supported in this browser.");
}

const textarea = document.querySelector("textarea");

textarea.addEventListener("input", function () {
  this.style.height = "auto";
  this.style.height = this.scrollHeight + "px";
});
