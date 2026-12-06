document.addEventListener('DOMContentLoaded', () => {
    console.log("Скрипт запущен!"); // Проверка

    const heroTitle = document.querySelector('.hero h1');

    if (heroTitle) {
        console.log("Заголовок найден. Начинаю печатать.");
        
        const text = heroTitle.textContent; 
        heroTitle.textContent = ''; // Очищаем заголовок
        
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50); 
            }
        }
        
        typeWriter();
    } else {
        console.log("Заголовок не найден на этой странице.");
    }
});