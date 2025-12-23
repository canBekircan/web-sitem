
        const translations = {
            tr: {
                nav_home: "Ana Sayfa", nav_edu: "Eğitim", nav_about: "Hakkımda", nav_contact: "İletişim",
                about_title: "Tutkum Kod Satırları Arasında", about_subtitle: "Yazılım Geliştirici & Teknoloji Meraklısı",
                about_bio_1: "Merhaba! Ben Bekircan. Teknolojiye olan ilgim 14 yaşında, ilk 'Hello World' kodumu yazmamla başladı. O günden beri, karmaşık problemleri zarif kod satırlarına dönüştürme fikri beni her zaman büyüledi. Lise eğitimimi Bilişim Teknolojileri üzerine tamamladıktan sonra, şu anda Sinop Üniversitesi'nde İnternet ve Ağ Teknolojileri bölümünde akademik kariyerime devam ediyorum.",
                about_bio_2: "Sadece kod yazmıyorum; kullanıcı deneyimini ön planda tutan, hızlı ve estetik dijital çözümler üretiyorum. Boş zamanlarımda yeni teknolojileri araştırmayı, açık kaynak projelere katkıda bulunmayı ve kahve eşliğinde algoritma çözmeyi seviyorum.",
                stat_exp: "Yıllık Tecrübe", stat_proj: "Tamamlanan Proje", stat_coffee: "Kahve Tüketimi",
                skills_head: "Teknik Yetkinlikler", skills_lang: "Yazılım Dilleri", skills_web: "Web Teknolojileri", skill_db: "SQL / Veritabanı",
                int_opensource: "Açık Kaynak", int_opensource_desc: "GitHub'da proje incelemeyi severim.",
                int_game: "Oyun Geliştirme", int_game_desc: "Oyun mekanikleri üzerine kafa yorarım.",
                int_photo: "Fotoğrafçılık", int_photo_desc: "Anı yakalamak benim için bir hobi.",
                int_coffee: "Kahve Kültürü", int_coffee_desc: "Yeni çekirdekler denemeye bayılırım.",
                chat_title: "Asistan", chat_welcome: "Merhaba! Hakkımda merak ettiğin bir şey var mı?", chat_ph: "Bir şeyler yazın...",
                footer_text: "Copyright &copy; 2025 Bekircan Pınardağ | Tüm Hakları Saklıdır."
            },
            en: {
                nav_home: "Home", nav_edu: "Education", nav_about: "About Me", nav_contact: "Contact",
                about_title: "My Passion Between Lines of Code", about_subtitle: "Software Developer & Tech Enthusiast",
                about_bio_1: "Hello! I'm Bekircan. my interest in technology started at 14 when I wrote my first 'Hello World' code. Since then, the idea of transforming complex problems into elegant lines of code has always fascinated me. After completing high school in IT, I am currently continuing my academic career in Internet and Network Technologies at Sinop University.",
                about_bio_2: "I don't just write code; I create fast and aesthetic digital solutions prioritizing user experience. In my free time, I love researching new technologies, contributing to open source, and solving algorithms with coffee.",
                stat_exp: "Years Experience", stat_proj: "Projects Completed", stat_coffee: "Coffee Consumed",
                skills_head: "Technical Skills", skills_lang: "Software Languages", skills_web: "Web Technologies", skill_db: "SQL / Database",
                int_opensource: "Open Source", int_opensource_desc: "I love reviewing projects on GitHub.",
                int_game: "Game Dev", int_game_desc: "I ponder over game mechanics.",
                int_photo: "Photography", int_photo_desc: "Capturing moments is a hobby of mine.",
                int_coffee: "Coffee Culture", int_coffee_desc: "I love trying new coffee beans.",
                chat_title: "Assistant", chat_welcome: "Hello! Do you have any questions about me?", chat_ph: "Type something...",
                footer_text: "Copyright &copy; 2025 Bekircan Pınardağ | All Rights Reserved."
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
                const title = document.querySelector('[data-lang="about_title"]').textContent;
                const sub = document.querySelector('[data-lang="about_subtitle"]').textContent;
                const bio1 = document.querySelector('[data-lang="about_bio_1"]').textContent;
                const bio2 = document.querySelector('[data-lang="about_bio_2"]').textContent;
                const textToRead = `${title}. ${sub}. ${bio1} ${bio2}`;

                utterance = new SpeechSynthesisUtterance(textToRead);
                utterance.lang = currentLang === 'tr' ? 'tr-TR' : 'en-US';
                utterance.rate = 1.0; 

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

        window.addEventListener('load', () => {
            const preloader = document.getElementById('preloader');
            preloader.style.opacity = '0';
            setTimeout(() => { preloader.style.visibility = 'hidden'; }, 500);
            updateLanguage();

            const bars = document.querySelectorAll('.skill-level');
            bars.forEach(bar => { const width = bar.getAttribute('data-width'); setTimeout(() => { bar.style.width = width; }, 800); });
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
                let response = currentLang === 'tr' ? "Hakkımda daha fazla bilgi için projelerime göz atabilirsiniz." : "Check out my projects for more info about me.";
                if(text.toLowerCase().includes('merhaba') || text.toLowerCase().includes('hello')) 
                    response = currentLang === 'tr' ? "Merhaba! Hangi konuda bilgi almak istersin?" : "Hello! What would you like to know?";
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