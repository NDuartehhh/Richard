// Script básico original
document.addEventListener('DOMContentLoaded', function() {
    const textInput = document.getElementById('textInput');
    const charCounter = document.getElementById('charCounter');
    const generateBtn = document.getElementById('generateBtn');
    
    if (textInput && charCounter && generateBtn) {
        textInput.addEventListener('input', function() {
            const count = this.value.length;
            charCounter.textContent = `${count} caracteres`;
            generateBtn.disabled = count === 0;
        });
    }
});