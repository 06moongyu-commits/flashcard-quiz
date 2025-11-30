// [로컬 저장소 추가] Local Storage에서 데이터를 불러오거나, 없으면 기본 데이터로 초기화
let flashcards = JSON.parse(localStorage.getItem('flashcards')) || [
    { id: 1, question: "대한민국의 수도는?", answer: "서울", isFlipped: false },
    { id: 2, question: "물 분자의 화학식은?", answer: "H2O", isFlipped: false },
    { id: 3, question: "지구에서 가장 높은 산은?", answer: "에베레스트 산", isFlipped: false }
];

const container = document.getElementById('flashcard-container');
let isRandomMode = false;

// [로컬 저장소 추가] 데이터를 Local Storage에 저장하는 함수
function saveCards() {
    localStorage.setItem('flashcards', JSON.stringify(flashcards));
}

// 1. 화면에 카드를 그리는 함수
function renderCards(cardsToRender) {
    container.innerHTML = ''; 
    
    cardsToRender.forEach(card => {
        const cardElement = document.createElement('div');
        cardElement.className = `flashcard ${card.isFlipped ? 'flipped' : ''}`;
        cardElement.dataset.cardId = card.id;

        cardElement.innerHTML = `
            <div class="card-inner">
                <div class="card-face card-front">${card.question}</div>
                <div class="card-face card-back">${card.answer}</div>
            </div>
        `;
        
        // 카드 클릭 시 뒤집기 로직
        cardElement.addEventListener('click', () => {
            const targetCard = flashcards.find(c => c.id == card.id);
            if (targetCard) {
                targetCard.isFlipped = !targetCard.isFlipped; 
                saveCards(); // [로컬 저장소 추가] 상태 변경 시 저장
            }
            if (isRandomMode) {
                renderCards(cardsToRender);
            } else {
                renderCards(flashcards); 
            }
        });
        
        container.appendChild(cardElement);
    });
}

// 2. 페이지 로드 시 카드 표시
document.addEventListener('DOMContentLoaded', () => {
    // [로컬 저장소 추가] 로드 시 저장된 카드가 있으면 초기 데이터 대신 사용됨
    renderCards(flashcards);
});

// 3. 카드 등록 기능
document.getElementById('add-card-btn').addEventListener('click', () => {
    const question = prompt("퀴즈 문제를 입력하세요:");
    if (!question) return; 

    const answer = prompt("정답을 입력하세요:");
    if (!answer) return;

    const newCard = {
        id: Date.now(), 
        question: question,
        answer: answer,
        isFlipped: false
    };

    flashcards.push(newCard); 
    saveCards(); // [로컬 저장소 추가] 카드 추가 시 저장
    renderCards(flashcards); 
    alert(`"${question}" 카드가 등록되었습니다.`);
});

// 4. 랜덤 테스트 기능 (이전과 동일)
document.getElementById('random-test-btn').addEventListener('click', () => {
    if (flashcards.length === 0) {
        alert("등록된 퀴즈 카드가 없습니다.");
        return;
    }

    isRandomMode = !isRandomMode;
    const button = document.getElementById('random-test-btn');

    if (isRandomMode) {
        button.textContent = "🔄 전체 카드 보기";
        showRandomCard();
    } else {
        button.textContent = "🎲 랜덤 테스트 시작";
        renderCards(flashcards); 
    }
});

function showRandomCard() {
    flashcards.forEach(card => card.isFlipped = false);
    const shuffledCards = [...flashcards].sort(() => Math.random() - 0.5);
    renderCards([shuffledCards[0]]);
}

// 5. 통계 기능 (이전과 동일)
document.getElementById('show-stat-btn').addEventListener('click', () => {
    const totalCount = flashcards.length;
    alert(`📚 현재 등록된 퀴즈 카드 수: ${totalCount}개 입니다.`);
});