 // DOM Elements
        const textInput = document.querySelector('.text-input');
        const voiceSelect = document.querySelector('.voice-select');
        const rateSlider = document.getElementById('rate');
        const pitchSlider = document.getElementById('pitch');
        const rateValue = document.getElementById('rate-value');
        const pitchValue = document.getElementById('pitch-value');
        const speakBtn = document.getElementById('speak');
        const pauseBtn = document.getElementById('pause');
        const resumeBtn = document.getElementById('resume');
        const stopBtn = document.getElementById('stop');
        const statusDiv = document.getElementById('status');
        const sampleBtns = document.querySelectorAll('.sample-btn');

        // Speech Synthesis
        const synth = window.speechSynthesis;
        let voices = [];
        let currentUtterance = null;

        // Initialize the app
        function init() {
            // Load available voices
            loadVoices();
            
            // Update voice list when voices change
            if (speechSynthesis.onvoiceschanged !== undefined) {
                speechSynthesis.onvoiceschanged = loadVoices;
            }
            
            // Update slider values display
            rateSlider.addEventListener('input', () => {
                rateValue.textContent = rateSlider.value;
            });
            
            pitchSlider.addEventListener('input', () => {
                pitchValue.textContent = pitchSlider.value;
            });
            
            // Button event listeners
            speakBtn.addEventListener('click', speakText);
            pauseBtn.addEventListener('click', pauseSpeech);
            resumeBtn.addEventListener('click', resumeSpeech);
            stopBtn.addEventListener('click', stopSpeech);
            
            // Sample text buttons
            sampleBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    textInput.value = btn.getAttribute('data-text');
                });
            });
            
            // Update status when speech starts/ends
            synth.addEventListener('start', () => {
                statusDiv.textContent = 'Speaking...';
                statusDiv.className = 'status speaking';
            });
            
            synth.addEventListener('end', () => {
                statusDiv.textContent = 'Speech ended';
                statusDiv.className = 'status stopped';
            });
            
            synth.addEventListener('pause', () => {
                statusDiv.textContent = 'Speech paused';
                statusDiv.className = 'status paused';
            });
            
            synth.addEventListener('resume', () => {
                statusDiv.textContent = 'Speaking...';
                statusDiv.className = 'status speaking';
            });
        }

        // Load available voices
        function loadVoices() {
            voices = synth.getVoices();
            voiceSelect.innerHTML = '';
            
            voices.forEach(voice => {
                const option = document.createElement('option');
                option.value = voice.name;
                option.textContent = `${voice.name} ${voice.lang}`;
                voiceSelect.appendChild(option);
            });
            
            // Try to set a default voice
            const defaultVoice = voices.find(voice => 
                voice.lang.startsWith('en') && voice.name.includes('Google')
            ) || voices.find(voice => voice.lang.startsWith('en'));
            
            if (defaultVoice) {
                voiceSelect.value = defaultVoice.name;
            }
        }

        // Speak the text
        function speakText() {
            // Stop any ongoing speech
            stopSpeech();
            
            const text = textInput.value.trim();
            if (text === '') {
                statusDiv.textContent = 'Please enter some text';
                statusDiv.className = 'status stopped';
                return;
            }
            
            // Create a new utterance
            currentUtterance = new SpeechSynthesisUtterance(text);
            
            // Set voice
            const selectedVoice = voices.find(voice => voice.name === voiceSelect.value);
            if (selectedVoice) {
                currentUtterance.voice = selectedVoice;
            }
            
            // Set rate and pitch
            currentUtterance.rate = parseFloat(rateSlider.value);
            currentUtterance.pitch = parseFloat(pitchSlider.value);
            
            // Speak the text
            synth.speak(currentUtterance);
        }

        // Pause speech
        function pauseSpeech() {
            if (synth.speaking && !synth.paused) {
                synth.pause();
            }
        }

        // Resume speech
        function resumeSpeech() {
            if (synth.speaking && synth.paused) {
                synth.resume();
            }
        }

        // Stop speech
        function stopSpeech() {
            synth.cancel();
            statusDiv.textContent = 'Speech stopped';
            statusDiv.className = 'status stopped';
        }

        // Initialize the app when the page loads
        window.addEventListener('DOMContentLoaded', init);