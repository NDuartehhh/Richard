// Aplicação principal unificada
class ElevenLabsApp {
    constructor() {
        this.currentAudio = null;
        this.isPlaying = false;
        this.init();
    }

    init() {
        document.addEventListener('DOMContentLoaded', () => {
            this.setupNavigation();
            this.setupTTS();
            this.setupUI();
        });
    }

    setupNavigation() {
        const sidebarItems = document.querySelectorAll('.sidebar-item[data-page]');
        const mainContent = document.getElementById('mainContent');
        
        if (!mainContent || !sidebarItems.length) return;
        
        const originalContent = mainContent.innerHTML;
        
        sidebarItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const pageKey = item.dataset.page;
                
                sidebarItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                
                this.navigate(pageKey, mainContent, originalContent);
            });
        });
    }

    navigate(pageKey, mainContent, originalContent) {
        if (pageKey === 'texto-para-fala') {
            mainContent.innerHTML = originalContent;
            this.setupTTS();
            this.setupUI();
        } else if (pageKey === 'modificador-de-voz') {
            window.location.href = 'modificador-de-voz.html';
        } else {
            mainContent.innerHTML = this.getPageContent(pageKey);
        }
    }

    getPageContent(pageKey) {
        const pages = {
            'inicio': '<div class=\"page-content\"><h2>Bem-vindo à ElevenLabs</h2><p>Plataforma de síntese de voz com IA</p></div>',
            'vozes': '<div class=\"page-content\"><h2>Gerenciamento de Vozes</h2><p>Configure e gerencie suas vozes</p></div>',
            'efeitos-sonoros': '<div class=\"page-content\"><h2>Efeitos Sonoros</h2><p>Adicione efeitos aos seus áudios</p></div>',
            'isolador-de-voz': '<div class=\"page-content\"><h2>Isolador de Voz</h2><p>Isole vozes de áudios complexos</p></div>',
            'estudio': '<div class=\"page-content\"><h2>Estúdio</h2><p>Ambiente completo de edição</p></div>',
            'musica': '<div class=\"page-content\"><h2>Música</h2><p>Geração e edição musical</p></div>',
            'dublagem': '<div class=\"page-content\"><h2>Dublagem</h2><p>Ferramentas de dublagem profissional</p></div>',
            'fala-para-texto': '<div class=\"page-content\"><h2>Fala para Texto</h2><p>Transcrição de áudio para texto</p></div>',
            'audio-nativo': '<div class=\"page-content\"><h2>Áudio Nativo</h2><p>Processamento de áudio nativo</p></div>',
            'producoes': '<div class=\"page-content\"><h2>Produções</h2><p>Funcionalidades em desenvolvimento</p></div>',
            'desenvolvedores': '<div class=\"page-content\"><h2>Desenvolvedores</h2><p>API e documentação técnica</p></div>',
            'notificacoes': '<div class=\"page-content\"><h2>Notificações</h2><p>Central de notificações</p></div>'
        };
        
        return pages[pageKey] || '<div class=\"page-content\"><h2>Página não encontrada</h2></div>';
    }

    setupTTS() {
        const textInput = document.getElementById('textInput');
        const charCounter = document.getElementById('charCounter');
        const generateBtn = document.getElementById('generateBtn');
        const playPauseBtn = document.getElementById('playPauseBtn');
        const downloadBtn = document.getElementById('downloadBtn');

        if (textInput && charCounter && generateBtn) {
            textInput.addEventListener('input', () => {
                const count = textInput.value.length;
                charCounter.textContent = `${count} caracteres`;
                generateBtn.disabled = count === 0;
            });

            generateBtn.addEventListener('click', () => {
                const text = textInput.value.trim();
                if (text) this.generateAudio(text);
            });
        }

        if (playPauseBtn) {
            playPauseBtn.addEventListener('click', () => this.toggleAudio());
        }

        if (downloadBtn) {
            downloadBtn.addEventListener('click', () => {
                this.showToast('Funcionalidade de download em desenvolvimento.', 'info');
            });
        }
    }

    setupUI() {
        // Voice options
        const voiceOptions = document.querySelectorAll('.voice-option');
        voiceOptions.forEach(option => {
            option.addEventListener('click', () => {
                voiceOptions.forEach(v => v.classList.remove('selected'));
                option.classList.add('selected');
            });
        });

        // Close buttons
        const closeBtns = document.querySelectorAll('.close-btn');
        closeBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const target = e.target.closest('.explore-section, .experimental-card');
                if (target) target.style.display = 'none';
            });
        });
    }

    async generateAudio(text) {
        const loadingOverlay = document.getElementById('loadingOverlay');
        const audioPlayer = document.getElementById('audioPlayer');

        try {
            if (loadingOverlay) loadingOverlay.classList.remove('hidden');

            // Simular delay de API
            await new Promise(resolve => setTimeout(resolve, 1500));

            if (loadingOverlay) loadingOverlay.classList.add('hidden');
            if (audioPlayer) audioPlayer.classList.remove('hidden');

            this.speakText(text);
            this.showToast('Áudio gerado com sucesso!', 'success');

        } catch (error) {
            console.error('Erro ao gerar áudio:', error);
            this.showToast('Erro ao gerar áudio. Tente novamente.', 'error');
            if (loadingOverlay) loadingOverlay.classList.add('hidden');
        }
    }

    speakText(text) {
        if (!('speechSynthesis' in window)) {
            this.showToast('Síntese de voz não suportada neste navegador.', 'error');
            return;
        }

        speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        const voices = speechSynthesis.getVoices();
        const ptVoice = voices.find(voice => voice.lang.includes('pt'));

        if (ptVoice) utterance.voice = ptVoice;

        utterance.onstart = () => this.updatePlayButton(true);
        utterance.onend = () => this.updatePlayButton(false);
        utterance.onerror = () => {
            this.updatePlayButton(false);
            this.showToast('Erro na síntese de voz.', 'error');
        };

        speechSynthesis.speak(utterance);
        this.currentAudio = utterance;
    }

    toggleAudio() {
        const textInput = document.getElementById('textInput');
        const playPauseBtn = document.getElementById('playPauseBtn');
        
        if (!playPauseBtn) return;

        const icon = playPauseBtn.querySelector('i');
        if (!icon) return;

        if (icon.classList.contains('fa-play')) {
            const text = textInput ? textInput.value.trim() : '';
            if (text) this.speakText(text);
        } else {
            speechSynthesis.cancel();
            this.updatePlayButton(false);
        }
    }

    updatePlayButton(isPlaying) {
        const playPauseBtn = document.getElementById('playPauseBtn');
        if (!playPauseBtn) return;

        const icon = playPauseBtn.querySelector('i');
        if (icon) {
            icon.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
        }
        this.isPlaying = isPlaying;
    }

    showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toastContainer');
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<span>${message}</span>`;

        toastContainer.appendChild(toast);

        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 3000);
    }
}

// Inicializar aplicação
new ElevenLabsApp();