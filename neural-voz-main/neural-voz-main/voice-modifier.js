// Voice Modifier JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const fileInput = document.getElementById('audioFile');
    const uploadBtn = document.querySelector('.upload-btn');
    const uploadArea = document.querySelector('.upload-area');
    const audioPlayerSection = document.getElementById('audioPlayerSection');
    const processBtn = document.getElementById('processBtn');
    
    // Sliders
    const stabilitySlider = document.getElementById('stabilitySlider');
    const similaritySlider = document.getElementById('similaritySlider');
    
    // Controls
    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const stopBtn = document.getElementById('stopBtn');
    const resetBtn = document.getElementById('resetBtn');
    
    // Audio context
    let audioContext;
    let audioBuffer;
    let source;
    let isPlaying = false;
    
    // File upload handling
    uploadBtn.addEventListener('click', () => fileInput.click());
    
    uploadArea.addEventListener('click', () => fileInput.click());
    
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#3182ce';
        uploadArea.style.backgroundColor = '#ebf8ff';
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = '#cbd5e0';
        uploadArea.style.backgroundColor = '#f7fafc';
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#cbd5e0';
        uploadArea.style.backgroundColor = '#f7fafc';
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileUpload(files[0]);
        }
    });
    
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileUpload(e.target.files[0]);
        }
    });
    
    // Handle file upload
    function handleFileUpload(file) {
        if (!file.type.startsWith('audio/')) {
            alert('Por favor, selecione um arquivo de áudio válido.');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            loadAudio(e.target.result);
        };
        reader.readAsArrayBuffer(file);
        
        // Show audio player section
        audioPlayerSection.classList.remove('hidden');
        processBtn.disabled = false;
    }
    
    // Load audio
    async function loadAudio(arrayBuffer) {
        try {
            if (!audioContext) {
                audioContext = new (window.AudioContext || window.webkitAudioContext)();
            }
            
            audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
            drawWaveform();
            updateTimeDisplay();
        } catch (error) {
            console.error('Erro ao carregar áudio:', error);
            alert('Erro ao carregar o arquivo de áudio.');
        }
    }
    
    // Draw waveform
    function drawWaveform() {
        const canvas = document.getElementById('waveform');
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        
        ctx.clearRect(0, 0, width, height);
        
        if (!audioBuffer) return;
        
        const data = audioBuffer.getChannelData(0);
        const step = Math.ceil(data.length / width);
        const amp = height / 2;
        
        ctx.fillStyle = '#3182ce';
        ctx.beginPath();
        
        for (let i = 0; i < width; i++) {
            let min = 1.0;
            let max = -1.0;
            
            for (let j = 0; j < step; j++) {
                const datum = data[(i * step) + j];
                if (datum < min) min = datum;
                if (datum > max) max = datum;
            }
            
            ctx.fillRect(i, (1 + min) * amp, 1, Math.max(1, (max - min) * amp));
        }
    }
    
    // Audio controls
    playBtn.addEventListener('click', playAudio);
    pauseBtn.addEventListener('click', pauseAudio);
    stopBtn.addEventListener('click', stopAudio);
    
    function playAudio() {
        if (!audioBuffer || !audioContext) return;
        
        if (audioContext.state === 'suspended') {
            audioContext.resume();
        }
        
        source = audioContext.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioContext.destination);
        source.start();
        
        isPlaying = true;
        playBtn.style.display = 'none';
        pauseBtn.style.display = 'flex';
        
        source.onended = () => {
            isPlaying = false;
            playBtn.style.display = 'flex';
            pauseBtn.style.display = 'none';
        };
    }
    
    function pauseAudio() {
        if (source && isPlaying) {
            source.stop();
            isPlaying = false;
            playBtn.style.display = 'flex';
            pauseBtn.style.display = 'none';
        }
    }
    
    function stopAudio() {
        if (source) {
            source.stop();
            isPlaying = false;
            playBtn.style.display = 'flex';
            pauseBtn.style.display = 'none';
        }
    }
    
    // Update time display
    function updateTimeDisplay() {
        const timeDisplay = document.querySelector('.time-display');
        if (audioBuffer) {
            const duration = audioBuffer.duration;
            const minutes = Math.floor(duration / 60);
            const seconds = Math.floor(duration % 60);
            timeDisplay.textContent = `00:00 / ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
    }
    
    // Slider handling
    function updateSliderValue(slider) {
        const value = slider.value;
        const valueDisplay = slider.parentElement.nextElementSibling;
        if (valueDisplay && valueDisplay.classList.contains('slider-value')) {
            valueDisplay.textContent = value + '%';
        }
    }
    
    stabilitySlider.addEventListener('input', function() {
        updateSliderValue(this);
    });
    
    similaritySlider.addEventListener('input', function() {
        updateSliderValue(this);
    });
    
    // Reset button
    resetBtn.addEventListener('click', function() {
        // Reset sliders
        stabilitySlider.value = 50;
        similaritySlider.value = 100;
        updateSliderValue(stabilitySlider);
        updateSliderValue(similaritySlider);
        
        // Reset radio buttons
        document.querySelector('input[name="style"][value="none"]').checked = true;
        
        // Reset checkboxes
        document.getElementById('noiseRemoval').checked = false;
        document.getElementById('volumeBoost').checked = false;
        
        console.log('Configurações redefinidas para valores padrão');
    });
    
    // Process audio button
    processBtn.addEventListener('click', function() {
        if (!audioBuffer) {
            alert('Por favor, carregue um arquivo de áudio primeiro.');
            return;
        }
        
        const settings = {
            stability: stabilitySlider.value,
            similarity: similaritySlider.value,
            style: document.querySelector('input[name="style"]:checked').value,
            noiseRemoval: document.getElementById('noiseRemoval').checked,
            volumeBoost: document.getElementById('volumeBoost').checked
        };
        
        console.log('Processando áudio com configurações:', settings);
        
        // Simulate processing
        this.disabled = true;
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processando...';
        
        setTimeout(() => {
            this.disabled = false;
            this.innerHTML = '<i class="fas fa-magic"></i> Processar Áudio';
            alert('Áudio processado com sucesso!');
        }, 3000);
    });
    
    // Settings tabs
    const settingsTabs = document.querySelectorAll('.settings-tab');
    settingsTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            settingsTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Here you would switch content based on tab
            if (this.textContent === 'Histórico') {
                console.log('Mostrar histórico');
            } else {
                console.log('Mostrar configurações');
            }
        });
    });
    
    // Close experimental card
    const closeBtn = document.querySelector('.experimental-card .close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            this.parentElement.style.display = 'none';
        });
    }
    
    // Initialize pause button as hidden
    if (pauseBtn) {
        pauseBtn.style.display = 'none';
    }
});