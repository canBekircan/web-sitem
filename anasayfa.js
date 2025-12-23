
        const translations = {
            tr: {
                nav_home: "Ana Sayfa", nav_edu: "Eğitim", nav_about: "Hakkımda", nav_contact: "İletişim",
                hero_title: "Merhaba, Ben Bekircan",
                hero_desc: "14 yaşından beri yazılıma büyük bir ilgi duyuyorum. C#, Java, Python ve modern Web Teknolojileri ile güvenilir, ölçeklenebilir ve kullanıcı dostu çözümler üretiyorum. Teknolojiye olan tutkumla her gün yeni şeyler öğreniyorum.",
                btn_about: "Hakkımda", btn_contact: "Bana Ulaşın",
                chat_title: "Asistan", chat_welcome: "Merhaba! Ben Bekircan'ın sanal asistanıyım. Size nasıl yardımcı olabilirim?", chat_ph: "Bir şeyler yazın...",
                footer_text: "Copyright &copy; 2025 Bekircan Pınardağ | Tüm Hakları Saklıdır.",
                type_texts: ["Front-End Geliştirici", "Back-End Geliştirici", "Full Stack Geliştirici", "Yazılım Geliştirici"]
            },
            en: {
                nav_home: "Home", nav_edu: "Education", nav_about: "About Me", nav_contact: "Contact",
                hero_title: "Hello, I'm Bekircan",
                hero_desc: "I have been interested in software since I was 14. I create reliable, scalable, and user-friendly solutions using C#, Java, Python, and modern Web Technologies. I learn new things every day with my passion for technology.",
                btn_about: "About Me", btn_contact: "Contact Me",
                chat_title: "Assistant", chat_welcome: "Hello! I am Bekircan's virtual assistant. How can I help you?", chat_ph: "Type something...",
                footer_text: "Copyright &copy; 2025 Bekircan Pınardağ | All Rights Reserved.",
                type_texts: ["Front-End Developer", "Back-End Developer", "Full Stack Developer", "Software Developer"]
            }
        };

        let currentLang = localStorage.getItem('selectedLang') || 'tr';

        function updateLanguage() {
            document.getElementById('langText').textContent = currentLang === 'tr' ? 'EN' : 'TR';
            document.querySelectorAll('[data-lang]').forEach(el => {
                const key = el.getAttribute('data-lang');
                if (translations[currentLang][key]) el.innerHTML = translations[currentLang][key];
            });
            document.querySelectorAll('[data-lang-placeholder]').forEach(el => {
                const key = el.getAttribute('data-lang-placeholder');
                if (translations[currentLang][key]) el.placeholder = translations[currentLang][key];
            });
            
            textArray = translations[currentLang].type_texts;
            textArrayIndex = 0; charIndex = 0;
            const span = document.querySelector('.auto-type');
            if(span) span.textContent = '';
            
            if(isSpeaking) toggleVoice();
        }

        function toggleLanguage() {
            currentLang = currentLang === 'tr' ? 'en' : 'tr';
            localStorage.setItem('selectedLang', currentLang);
            updateLanguage();
        }

        let isSpeaking = false;
        let utterance = null;

        function toggleVoice() {
            const voiceIcon = document.getElementById('voiceIcon');
            const voiceControl = document.querySelector('.voice-control');

            if (isSpeaking) {
 
                window.speechSynthesis.cancel();
                isSpeaking = false;
                voiceIcon.className = 'bx bx-volume-full';
                voiceControl.classList.remove('speaking');
            } else {

                const title = document.querySelector('[data-lang="hero_title"]').textContent;
                const desc = document.querySelector('[data-lang="hero_desc"]').textContent;
    
                const textToRead = `${title}. ${desc}`;

                utterance = new SpeechSynthesisUtterance(textToRead);
        
                utterance.lang = currentLang === 'tr' ? 'tr-TR' : 'en-US';
                utterance.rate = 1.0;
                utterance.pitch = 1.0; 

                utterance.onend = () => {
                    isSpeaking = false;
                    voiceIcon.className = 'bx bx-volume-full';
                    voiceControl.classList.remove('speaking');
                };

                window.speechSynthesis.speak(utterance);
                isSpeaking = true;
                voiceIcon.className = 'bx bx-stop-circle';
                voiceControl.classList.add('speaking');
            }
        }


        const typedTextSpan = document.querySelector('.auto-type');
        let textArray = translations[currentLang].type_texts;
        let textArrayIndex = 0;
        let charIndex = 0;

        function type() {
            if (charIndex < textArray[textArrayIndex].length) {
                typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, 100);
            } else {
                setTimeout(erase, 2000);
            }
        }

        function erase() {
            if (charIndex > 0) {
                typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, 50);
            } else {
                textArrayIndex++;
                if(textArrayIndex >= textArray.length) textArrayIndex = 0;
                setTimeout(type, 500);
            }
        }

        window.addEventListener('load', () => {
            const preloader = document.getElementById('preloader');
            preloader.style.opacity = '0';
            setTimeout(() => { preloader.style.visibility = 'hidden'; }, 500);
            updateLanguage();
            setTimeout(type, 1000);
        });


        const menuIcon = document.getElementById("menu-icon");
        const navbar = document.querySelector(".navbar");
        menuIcon.onclick = () => { menuIcon.classList.toggle('bx-x'); navbar.classList.toggle('active'); }
        
        document.addEventListener("mousemove", (e) => {
            const layers = document.querySelectorAll(".parallax-layer");
            const x = (window.innerWidth - e.pageX * 2) / 100;
            const y = (window.innerHeight - e.pageY * 2) / 100;
            layers.forEach(layer => { layer.style.transform = `translateX(${x}px) translateY(${y}px)`; });
            
            const spotlight = document.querySelector('.cursor-spotlight');
            if (spotlight) { spotlight.style.left = e.pageX + 'px'; spotlight.style.top = e.pageY + 'px'; }

            const img = document.querySelector('.home-img img');
            if (img) {
                const moveX = (window.innerWidth / 2 - e.pageX) / 30; 
                const moveY = (window.innerHeight / 2 - e.pageY) / 30;
                img.style.transform = `translate(${moveX}px, ${moveY}px)`;
            }
        });


        const chatIcon = document.getElementById('chatIcon');
        const chatWindow = document.getElementById('chatWindow');
        const closeChat = document.getElementById('closeChat');
        const sendBtn = document.getElementById('sendBtn');
        const chatInput = document.getElementById('chatInput');
        const chatBody = document.getElementById('chatBody');
        chatIcon.addEventListener('click', () => { chatWindow.classList.add('active'); chatIcon.style.display = 'none'; });
        closeChat.addEventListener('click', () => { chatWindow.classList.remove('active'); chatIcon.style.display = 'flex'; });
        sendBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => { if(e.key === 'Enter') sendMessage(); });

        function sendMessage() {
            const text = chatInput.value.trim();
            if(!text) return;
            addMessage(text, 'user');
            chatInput.value = '';
            setTimeout(() => {
                let response = currentLang === 'tr' ? "Mesajınız alındı! Sitenin diğer bölümlerine göz atmayı unutmayın." : "Message received! Don't forget to check out the other sections.";
                if(text.toLowerCase().includes('merhaba') || text.toLowerCase().includes('hello')) 
                    response = currentLang === 'tr' ? "Merhaba! Nasıl yardımcı olabilirim?" : "Hello! How can I help you?";
                addMessage(response, 'bot');
            }, 1000);
        }
        function addMessage(text, sender) {
            const wrapper = document.createElement('div'); wrapper.classList.add('message-wrapper', sender);
            const avatar = document.createElement('div'); avatar.classList.add('chat-avatar');
            avatar.innerHTML = sender === 'bot' ? "<i class='bx bxs-bot'></i>" : "<i class='bx bxs-user'></i>";
            const content = document.createElement('div'); content.classList.add('message-content'); content.textContent = text;
            wrapper.appendChild(avatar); wrapper.appendChild(content); chatBody.appendChild(wrapper); chatBody.scrollTop = chatBody.scrollHeight;
        }