// Photo data - Add your image paths here
const photos = {
    1: {
        src: 'images/photo2.jpeg',  // Replace with your actual image path
       // caption: 'Sweet Hello 💑'
    },
    2: {
        src: 'images/photo1.jpeg',
       // caption: 'True Smile 😊'
    },
    3: {
        src: 'images/photo3.jpeg',
       // caption: 'Perfect Day 🌟'
    },
    4: {
        src: 'images/photo4.jpeg',
       // caption: 'Only Us 💕'
    },
    5: {
        src: 'images/photo5.jpeg',
       // caption: 'My Home 🏠'
    },
    6: {
        src: 'images/photo6.jpeg',
        //caption: 'Forever Us 💖'
    }
};

// Open photo in modal
function openPhoto(photoNum) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
   // const caption = document.getElementById('modalCaption');
    
    modal.style.display = 'flex';
    modalImg.src = photos[photoNum].src;
  //  caption.innerHTML = photos[photoNum].caption;
    
    // Add heart burst effect
    createHeartBurst();
}

// Close photo modal
function closePhoto() {
    const modal = document.getElementById('imageModal');
    modal.style.display = 'none';
}

// Close modal when clicking outside the image
window.onclick = function(event) {
    const modal = document.getElementById('imageModal');
    if (event.target == modal) {
        closePhoto();
    }
}

// Create floating hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 4 + 4) + 's';
    heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 400);

// Page navigation
function showPage(pageNum) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById('page' + pageNum).classList.add('active');
}

// Quiz logic
let quizAnswered = false;

function quizAnswer(answer) {
    const resultDiv = document.getElementById('quizResult');
    const options = document.querySelectorAll('.quiz-option');
    const giftBtn = document.getElementById('giftBtn');
    
    if (answer === 2) {
        resultDiv.innerHTML = '❌ Oohh, please try again. 😅';
        options[answer - 1].classList.add('wrong');
        setTimeout(() => {
            options[answer - 1].classList.remove('wrong');
            resultDiv.innerHTML = '';
        }, 2000);
    } else if (answer === 1) {
        resultDiv.innerHTML = '✅ Correct! You\'re absolutely the boss! 👑💕';
        quizAnswered = true;
        giftBtn.style.display = 'inline-block';
        setTimeout(() => {
            createHeartBurst();
        }, 500);
    } else {
        resultDiv.innerHTML = '😂 Nice try! But we both know who the real boss is!';
        options[answer - 1].classList.add('wrong');
        setTimeout(() => {
            options[answer - 1].classList.remove('wrong');
            resultDiv.innerHTML = '';
        }, 2000);
    }
}

// Gift messages
function showGift(giftNum) {
    const messageDiv = document.getElementById('giftMessage');
    const messages = {
        1: '💝 Gift 1: A lifetime of my love and devotion!',
        2: '🎀 Gift 2: Endless hugs, kisses, and cuddles!',
        3: '🌹 Gift 3: My promise to always be there for you!'
    };
    
    messageDiv.innerHTML = '<h3>' + messages[giftNum] + '</h3>';
    messageDiv.style.display = 'block';
    
    createHeartBurst();
}

// Final answers
function yesAnswer() {
    showPage(7);
    // Create lots of hearts!
    for (let i = 0; i < 30; i++) {
        setTimeout(createHeart, i * 100);
    }
}

function noAnswer() {
    showPage(8);
}

// Heart burst effect
function createHeartBurst() {
    for (let i = 0; i < 15; i++) {
        setTimeout(createHeart, i * 50);
    }
}