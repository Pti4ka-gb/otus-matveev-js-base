document.addEventListener('DOMContentLoaded', function() {
    const paragraphsContainer = document.getElementById('paragraphsContainer');
    const textInput = document.getElementById('textInput');
    const addButton = document.getElementById('addButton');

    // Функция для проверки состояния кнопки
    function updateButtonState() {
        addButton.disabled = textInput.value.trim() === '';
    }

    // Функция для добавления нового параграфа
    function addParagraph() {
        const text = textInput.value.trim();
        
        if (text) {
            // Создаем новый параграф
            const newParagraph = document.createElement('p');
            newParagraph.textContent = text;
            
            // Добавляем новый параграф
            paragraphsContainer.appendChild(newParagraph);
            
            // Если параграфов больше 3, удаляем первый
            const allParagraphs = paragraphsContainer.querySelectorAll('p');
            if (allParagraphs.length > 3)  {
                paragraphsContainer.removeChild(allParagraphs[0]);
            }
            
            // Очищаем поле ввода
            textInput.value = '';
            updateButtonState();
            
            // Фокусируемся на поле ввода для удобства
            textInput.focus();
        }
    }

    // Обработчики событий
    textInput.addEventListener('input', updateButtonState);
    textInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter' && !addButton.disabled) {
            addParagraph();
        }
    });
    
    addButton.addEventListener('click', addParagraph);

    // Инициализация состояния кнопки
    updateButtonState();
});