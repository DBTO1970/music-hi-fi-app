const audioContext = new (window.AudioContext || window.webkitAudioContext)();
const audioElement = new Audio('your-music-file.mp3');
const track = audioContext.createMediaElementSource(audioElement);

// Create a filter to simulate vintage 'warmth' (Low Pass)
const warmthFilter = audioContext.createBiquadFilter();
warmthFilter.type = "lowpass";
warmthFilter.frequency.value = 1000; // Starts at 1kHz

// Connect: Source -> Filter -> Destination (Speakers)
track.connect(warmthFilter).connect(audioContext.destination);

// Logic to handle the 'Tone' knob
const toneKnob = document.getElementById('toneKnob');
toneKnob.addEventListener('input', (e) => {
    // Mapping the slider to a frequency range (200Hz to 5000Hz)
    const freq = e.target.value * 4800 + 200;
    warmthFilter.frequency.value = freq;
});

// Play/Pause logic
const playButton = document.getElementById('playButton');
playButton.addEventListener('click', () => {
    if (audioContext.state === 'suspended') audioContext.resume();
    audioElement.play();
});