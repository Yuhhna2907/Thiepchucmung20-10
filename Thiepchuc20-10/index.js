// Cấu hình mặc định
const defaultConfig = {
    cover_title: "Chúc Mừng Ngày Nhà Giáo Việt Nam",
    page1_message: "Kính chúc thầy cô sức khỏe dồi dào, hạnh phúc và thành công trong sự nghiệp giáo dục. Cảm ơn thầy cô đã tận tâm dạy dỗ và truyền đạt kiến thức quý báu cho chúng em.",
    page2_message: "Cảm ơn thầy cô đã dạy dỗ chúng em không chỉ kiến thức mà còn cả những bài học về cuộc sống. Thầy cô là ngọn đèn sáng dẫn đường cho chúng em đi đến tương lai tươi sáng.",
    page3_message: "Những bài học thầy cô dạy không chỉ là kiến thức trong sách vở mà còn là những bài học quý giá về đạo đức, về cách làm người. Chúng em sẽ mãi ghi nhớ và trân trọng những gì thầy cô đã truyền đạt.",
    page4_message: "Chúng em hứa sẽ luôn cố gắng học tập thật tốt, không phụ lòng thầy cô đã dạy dỗ. Chúng em sẽ mang những kiến thức và phẩm chất tốt đẹp mà thầy cô truyền đạt để xây dựng tương lai.",
    page5_message: "Một lần nữa, chúng em xin chúc thầy cô luôn mạnh khỏe, hạnh phúc và thành công. Cảm ơn thầy cô vì tất cả! Ngày 20/11 này, chúng em dành tặng thầy cô những lời chúc tốt đẹp nhất.",
    sender_name: "Lương Anh Huy 💐",
    primary_color: "#f8bbd9",
    secondary_color: "#f48fb1",
    accent_color: "#fce4ec",
    text_color: "#333333",
    font_family: "Times New Roman",
    font_size: 32
};

// Dữ liệu các trang
const pages = [
    {
        title: "Lời chúc đầu tiên",
        message: "page1_message"
    },
    {
        title: "Lời tri ân",
        message: "page2_message"
    },
    {
        title: "Kỷ niệm đẹp",
        message: "page3_message"
    },
    {
        title: "Lời hứa",
        message: "page4_message"
    },
    {
        title: "🌟 Lời kết 🌟",
        message: "page5_message"
    }
];

// Trạng thái hiện tại
let currentPage = 1;
let isCardOpen = false;
let audioContext;
let hasInteracted = false;

// Các phần tử DOM
const cardClosed = document.getElementById('cardClosed');
const cardOpen = document.getElementById('cardOpen');
const pageNumber = document.getElementById('pageNumber');
const pageTitle = document.getElementById('pageTitle');
const pageMessage = document.getElementById('pageMessage');
const senderInfo = document.getElementById('senderInfo');
const prevButton = document.getElementById('prevButton');
const nextButton = document.getElementById('nextButton');
const toast = document.getElementById('toast');
const music = document.getElementById('backgroundMusic');

// Khởi tạo âm thanh
function initAudio() {
    if (!hasInteracted) return;

    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
        console.log('Audio not supported');
    }
}

// Phát âm thanh mở thiệp
function playOpenSound() {
    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(783.99, audioContext.currentTime + 0.5);

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.8);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.8);
}

// Phát âm thanh lật trang
function playPageSound() {
    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(440, audioContext.currentTime);

    gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
}

// Tạo hiệu ứng hoa bay
function createFloatingFlowers(container) {
    const flowers = ['🌸', '🌺', '🌻', '🌷', '🌹', '💐', '🏵️'];

    for (let i = 0; i < 6; i++) {
        setTimeout(() => {
            const flower = document.createElement('div');
            flower.className = 'flower';
            flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
            flower.style.left = Math.random() * 100 + '%';
            flower.style.animationDelay = Math.random() * 2 + 's';
            flower.style.animationDuration = (3 + Math.random() * 2) + 's';

            container.appendChild(flower);

            setTimeout(() => {
                if (flower.parentNode) {
                    flower.parentNode.removeChild(flower);
                }
            }, 6000);
        }, i * 200);
    }
}

// Tạo hiệu ứng emoji bay vui nhộn
function createFloatingEmojis(container) {
    const emojis = ['😊', '🎉', '🎊', '✨', '🌟', '💖', '🎈', '🎁', '🥳', '😄', '🤗', '💕', '🎵', '🎶', '🌈', '⭐'];

    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.className = 'emoji';
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.left = Math.random() * 100 + '%';
            emoji.style.animationDelay = Math.random() * 2 + 's';
            emoji.style.animationDuration = (3 + Math.random() * 2) + 's';

            container.appendChild(emoji);

            setTimeout(() => {
                if (emoji.parentNode) {
                    emoji.parentNode.removeChild(emoji);
                }
            }, 6000);
        }, i * 300);
    }
}

// Tạo hiệu ứng bong bóng
function createBubbles(container) {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const bubble = document.createElement('div');
            bubble.className = 'bubble';
            const size = 20 + Math.random() * 40;
            bubble.style.width = size + 'px';
            bubble.style.height = size + 'px';
            bubble.style.left = Math.random() * 100 + '%';
            bubble.style.animationDelay = Math.random() * 3 + 's';
            bubble.style.animationDuration = (4 + Math.random() * 3) + 's';

            container.appendChild(bubble);

            setTimeout(() => {
                if (bubble.parentNode) {
                    bubble.parentNode.removeChild(bubble);
                }
            }, 8000);
        }, i * 400);
    }
}

// Tạo hiệu ứng confetti
function createConfetti(container) {
    const colors = ['#ff6b35', '#f7931e', '#ffcc02', '#ff1744', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b'];

    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            piece.style.left = Math.random() * 100 + '%';
            piece.style.animationDelay = Math.random() + 's';
            piece.style.animationDuration = (2 + Math.random() * 2) + 's';

            // Tạo hình dạng ngẫu nhiên
            if (Math.random() > 0.5) {
                piece.style.borderRadius = '50%';
            } else {
                piece.style.transform = 'rotate(45deg)';
            }

            container.appendChild(piece);

            setTimeout(() => {
                if (piece.parentNode) {
                    piece.parentNode.removeChild(piece);
                }
            }, 4000);
        }, i * 100);
    }
}

// Tạo hiệu ứng sóng âm thanh
function createSoundWave(container) {
    const wave = document.createElement('div');
    wave.className = 'sound-wave';
    container.appendChild(wave);

    setTimeout(() => {
        if (wave.parentNode) {
            wave.parentNode.removeChild(wave);
        }
    }, 2000);
}

// Thêm hiệu ứng vui nhộn cho phần tử
function addFunEffect(element, effectType) {
    element.classList.remove('shake-fun', 'bounce-fun', 'spin-fun');

    setTimeout(() => {
        element.classList.add(effectType);

        setTimeout(() => {
            element.classList.remove(effectType);
        }, effectType === 'spin-fun' ? 1000 : effectType === 'bounce-fun' ? 800 : 500);
    }, 10);
}

// Tạo hiệu ứng lấp lánh
function createSparkles(container) {
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animationDelay = Math.random() * 2 + 's';
            sparkle.style.animationDuration = (1.5 + Math.random()) + 's';

            container.appendChild(sparkle);

            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 3000);
        }, i * 150);
    }
}

// Tạo hiệu ứng pháo hoa
function createFireworks() {
    const container = document.getElementById('fireworks');
    const colors = ['#ff6b35', '#f7931e', '#ffcc02', '#ff1744', '#e91e63'];

    for (let i = 0; i < 12; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.className = 'firework';
            firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            firework.style.left = Math.random() * 100 + '%';
            firework.style.top = Math.random() * 100 + '%';
            firework.style.animationDelay = Math.random() * 0.5 + 's';

            container.appendChild(firework);

            setTimeout(() => {
                if (firework.parentNode) {
                    firework.parentNode.removeChild(firework);
                }
            }, 2500);
        }, i * 100);
    }
}

function initMusic() {
    music.volume = 0.5; // chỉnh âm lượng
    music.play().catch(e => console.log("Nhạc bị chặn:", e));
}

// Mở thiệp
function openCard() {
    if (!hasInteracted) {
        hasInteracted = true;
        initMusic()
        initAudio();
    }
    document.getElementById('cardClosed').style.display = 'none';
    document.getElementById('cardOpen').style.display = 'block';

        isCardOpen = true;

        // Thêm hiệu ứng vui nhộn cho thiệp trước khi mở
        addFunEffect(cardClosed, 'bounce-fun');

        setTimeout(() => {
            cardClosed.classList.add('hidden');
            cardOpen.classList.add('visible');

            playOpenSound();
            createFireworks();
            createSoundWave(cardOpen);
            createConfetti(document.getElementById('pageConfetti'));
            createFloatingEmojis(document.getElementById('pageEmojis'));
            createBubbles(document.getElementById('pageBubbles'));
            updatePage();
        }, 400);
    }

// Cập nhật trang hiện tại
function updatePage() {
    const page = pages[currentPage - 1];
    const config = window.elementSdk ? window.elementSdk.config : defaultConfig;

    pageNumber.textContent = `Trang ${currentPage}/5`;
    pageTitle.textContent = page.title;
    pageMessage.textContent = config[page.message] || defaultConfig[page.message];

    // Hiển thị thông tin người gửi ở trang cuối
    if (currentPage === 5) {
        senderInfo.style.display = 'block';
    } else {
        senderInfo.style.display = 'none';
    }

    // Cập nhật nút điều hướng
    prevButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === 5;

    // Cập nhật chỉ báo trang
    document.querySelectorAll('.dot').forEach((dot, index) => {
        if (index + 1 === currentPage) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });

    // Tạo hiệu ứng hoa bay
    createFloatingFlowers(document.getElementById('pageFlowers'));

    // Hiệu ứng pháo hoa ở trang cuối
    if (currentPage === 5) {
        setTimeout(() => {
            createFireworks();
        }, 500);
    }
}

// Trang tiếp theo
function nextPage() {
    if (currentPage < 5) {
        // Thêm hiệu ứng vui nhộn cho nút
        addFunEffect(nextButton, 'spin-fun');

        currentPage++;
        updatePage();
        playPageSound();

        // Tạo hiệu ứng đặc biệt cho trang cuối
        if (currentPage === 5) {
            setTimeout(() => {
                createConfetti(document.getElementById('pageConfetti'));
                createFloatingEmojis(document.getElementById('pageEmojis'));
            }, 500);
        }
    }
}

// Trang trước
function previousPage() {
    if (currentPage > 1) {
        // Thêm hiệu ứng vui nhộn cho nút
        addFunEffect(prevButton, 'shake-fun');

        currentPage--;
        updatePage();
        playPageSound();
    }
}

// Đóng thiệp
function closeCard() {
    isCardOpen = false;
    currentPage = 1;
    cardOpen.classList.remove('visible');
    cardClosed.classList.remove('hidden');

    if (music.paused) {
        music.play().catch(e => console.log("Nhạc bị chặn:", e));
    }

    // Reset về trang đầu
    updatePage();

    // Tạo lại hiệu ứng hoa bay trên bìa
    setTimeout(() => {
        createFloatingFlowers(document.getElementById('floatingFlowers'));
    }, 300);
}

// Chia sẻ thiệp
function shareCard() {
    // Thêm hiệu ứng vui nhộn cho nút chia sẻ
    const shareButton = document.querySelector('.share-button');
    addFunEffect(shareButton, 'bounce-fun');

    const url = window.location.href;
    const title = "Thiệp Ngày Nhà Giáo 20/11";
    const text = "Chúc mừng Ngày Nhà Giáo Việt Nam! Hãy xem thiệp điện tử đặc biệt này.";

    if (navigator.share) {
        navigator.share({
            title: title,
            text: text,
            url: url
        });
    } else {
        navigator.clipboard.writeText(url).then(() => {
            showToast("Link thiệp đã được sao chép! 🎉");
        }).catch(() => {
            showToast("Không thể sao chép link. Hãy sao chép thủ công: " + url);
        });
    }
}

// Hiển thị thông báo
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Hàm cập nhật giao diện
async function onConfigChange(config) {
    const coverTitle = document.getElementById('coverTitle');
    const senderName = document.getElementById('senderName');

    // Cập nhật nội dung văn bản
    coverTitle.textContent = config.cover_title || defaultConfig.cover_title;
    senderName.textContent = config.sender_name || defaultConfig.sender_name;

    // Cập nhật màu sắc
    const primaryColor = config.primary_color || defaultConfig.primary_color;
    const secondaryColor = config.secondary_color || defaultConfig.secondary_color;
    const accentColor = config.accent_color || defaultConfig.accent_color;
    const textColor = config.text_color || defaultConfig.text_color;

    document.body.style.background = `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 50%, ${accentColor} 100%)`;
    cardClosed.style.background = `linear-gradient(45deg, ${primaryColor}, ${secondaryColor})`;
    document.querySelector('.cover-date').style.color = accentColor;
    document.querySelector('.open-button').style.backgroundColor = accentColor;

    const navButtons = document.querySelectorAll('.nav-button');
    navButtons.forEach(btn => {
        btn.style.backgroundColor = primaryColor;
    });

    const pageNumbers = document.querySelectorAll('.page-number');
    pageNumbers.forEach(el => {
        el.style.backgroundColor = primaryColor;
    });

    const activeDots = document.querySelectorAll('.dot.active');
    activeDots.forEach(dot => {
        dot.style.backgroundColor = primaryColor;
    });

    pageMessage.style.color = textColor;

    // Cập nhật font
    const fontFamily = config.font_family || defaultConfig.font_family;
    const fontSize = config.font_size || defaultConfig.font_size;

    document.body.style.fontFamily = `${fontFamily}, serif`;
    coverTitle.style.fontSize = `${fontSize * 1.75}px`;
    pageMessage.style.fontSize = `${fontSize * 1.125}px`;
    senderName.style.fontSize = `${fontSize}px`;

    // Cập nhật nội dung trang hiện tại nếu thiệp đã mở
    if (isCardOpen) {
        updatePage();
    }
}

// Khởi tạo Element SDK
if (window.elementSdk) {
    window.elementSdk.init({
        defaultConfig: defaultConfig,
        onConfigChange: onConfigChange,
        mapToCapabilities: (config) => ({
            recolorables: [
                {
                    get: () => config.primary_color || defaultConfig.primary_color,
                    set: (value) => {
                        config.primary_color = value;
                        window.elementSdk.setConfig({ primary_color: value });
                    }
                },
                {
                    get: () => config.secondary_color || defaultConfig.secondary_color,
                    set: (value) => {
                        config.secondary_color = value;
                        window.elementSdk.setConfig({ secondary_color: value });
                    }
                },
                {
                    get: () => config.accent_color || defaultConfig.accent_color,
                    set: (value) => {
                        config.accent_color = value;
                        window.elementSdk.setConfig({ accent_color: value });
                    }
                },
                {
                    get: () => config.text_color || defaultConfig.text_color,
                    set: (value) => {
                        config.text_color = value;
                        window.elementSdk.setConfig({ text_color: value });
                    }
                }
            ],
            borderables: [],
            fontEditable: {
                get: () => config.font_family || defaultConfig.font_family,
                set: (value) => {
                    config.font_family = value;
                    window.elementSdk.setConfig({ font_family: value });
                }
            },
            fontSizeable: {
                get: () => config.font_size || defaultConfig.font_size,
                set: (value) => {
                    config.font_size = value;
                    window.elementSdk.setConfig({ font_size: value });
                }
            }
        }),
        mapToEditPanelValues: (config) => new Map([
            ["cover_title", config.cover_title || defaultConfig.cover_title],
            ["page1_message", config.page1_message || defaultConfig.page1_message],
            ["page2_message", config.page2_message || defaultConfig.page2_message],
            ["page3_message", config.page3_message || defaultConfig.page3_message],
            ["page4_message", config.page4_message || defaultConfig.page4_message],
            ["page5_message", config.page5_message || defaultConfig.page5_message],
            ["sender_name", config.sender_name || defaultConfig.sender_name]
        ])
    });
}

// Khởi tạo giao diện ban đầu
onConfigChange(defaultConfig);

// Tự động tạo hiệu ứng vui nhộn trên bìa thiệp
setInterval(() => {
    if (!isCardOpen) {
        createFloatingFlowers(document.getElementById('floatingFlowers'));
        createSparkles(document.getElementById('sparkles'));
        createFloatingEmojis(document.getElementById('floatingEmojis'));
        createBubbles(document.getElementById('bubbles'));

        // Thỉnh thoảng tạo confetti
        if (Math.random() > 0.7) {
            createConfetti(document.getElementById('confetti'));
        }
    }
}, 4000);

// Hiệu ứng đặc biệt cho nút mở thiệp
setInterval(() => {
    if (!isCardOpen) {
        const openButton = document.querySelector('.open-button');
        if (Math.random() > 0.6) {
            addFunEffect(openButton, 'bounce-fun');
        }
    }
}, 8000);

// Tạo hiệu ứng ban đầu
createFloatingFlowers(document.getElementById('floatingFlowers'));
createSparkles(document.getElementById('sparkles'));
createFloatingEmojis(document.getElementById('floatingEmojis'));
createBubbles(document.getElementById('bubbles'));