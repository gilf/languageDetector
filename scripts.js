(function() {
    const output = document.querySelector('#output');
    const btnDetect = document.querySelector('#btnDetect');
    const txtLang = document.querySelector('#txtLang');

    btnDetect.addEventListener('click', async () => {
        output.textContent = '';

        // ai1
        const detector = await LanguageDetector.create({
            expectedInputLanguages: ['en-US', 'de', 'pl', 'it'],
        });
        // ai2
        const results = await detector.detect(txtLang.value);
        results.forEach((result) => {
            const div = document.createElement('li');
            div.textContent = `${result.detectedLanguage}: ${result.confidence}`;
            output.appendChild(div);
        });
    });
}());