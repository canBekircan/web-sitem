
        const translations = {
            tr: {
                nav_home: "Ana Sayfa", nav_edu: "Eğitim", nav_about: "Hakkımda", nav_contact: "İletişim",
                edu_title: "Eğitim Yolculuğum",
                edu_primary_title: "İlkokul Eğitimi", edu_primary_desc: "Cahit Arf İlkokulu & Bilgi İlköğretim Okulu",
                edu_middle_title: "Ortaokul Eğitimi", edu_middle_desc: "Gebze Beylikbağı Ortaokulu",
                edu_high_title: "Lise Eğitimi", edu_high_desc: "STFA Mesleki ve Teknik Anadolu Lisesi - Bilişim Teknolojileri",
                edu_uni_title: "Üniversite Eğitimi", edu_uni_desc: "Sinop Üniversitesi - İnternet ve Ağ Teknolojileri",
                edu_uni_date: "2025 - Günümüz",

                tag_basic: "Temel Eğitim", tag_start: "Başlangıç",
                tag_science: "Fen Bilimleri", tag_math: "Matematik",
                tag_web: "Web Tasarım", tag_db: "Veritabanı", tag_algo: "Algoritma",
                tag_cyber: "Siber Güvenlik", tag_net: "Ağ Yönetimi", tag_soft: "Yazılım",

                chat_title: "Asistan", chat_welcome: "Merhaba! Eğitim hayatım hakkında sorularınız varsa buradayım.", chat_ph: "Bir şeyler yazın...",
                footer_text: "Copyright &copy; 2025 Bekircan Pınardağ | Tüm Hakları Saklıdır."
            },
            en: {
                nav_home: "Home", nav_edu: "Education", nav_about: "About Me", nav_contact: "Contact",
                edu_title: "My Education Journey",
                edu_primary_title: "Primary Education", edu_primary_desc: "Cahit Arf Primary School & Bilgi Primary School",
                edu_middle_title: "Middle School Education", edu_middle_desc: "Gebze Beylikbağı Secondary School",
                edu_high_title: "High School Education", edu_high_desc: "STFA Vocational and Technical Anatolian High School - Information Technologies",
                edu_uni_title: "University Education", edu_uni_desc: "Sinop University - Internet and Network Technologies",
                edu_uni_date: "2025 - Present",

                tag_basic: "Basic Edu", tag_start: "Beginning",
                tag_science: "Science", tag_math: "Mathematics",
                tag_web: "Web Design", tag_db: "Databases", tag_algo: "Algorithms",
                tag_cyber: "Cyber Security", tag_net: "Networking", tag_soft: "Software",

                chat_title: "Assistant", chat_welcome: "Hello! I am here if you have questions about my education.", chat_ph: "Type something...",
                footer_text: "Copyright &copy; 2025 Bekircan Pınardağ | All Rights Reserved."
            }
        };

        let currentLang = localStorage.getItem('selectedLang') || 'tr';

        function updateLanguage() {
            document.getElementById('langText').textContent = currentLang === 'tr' ? 'EN' : 'TR';
            document.querySelectorAll('[data-lang]').forEach(el => {
                const key = el.getAttribute('data-lang');
                if (translations[currentLang][key]) {
                    el.innerHTML = translations[currentLang][key]; 
                }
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

                const t = translations[currentLang];
                const textToRead = `${t.edu_title}. 
                                    ${t.edu_primary_title}, ${t.edu_primary_desc}. 
                                    ${t.edu_middle_title}, ${t.edu_middle_desc}. 
                                    ${t.edu_high_title}, ${t.edu_high_desc}. 
                                    ${t.edu_uni_title}, ${t.edu_uni_desc}.`;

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
                let response = currentLang === 'tr' ? "Mesajınız alındı!" : "Message received!";
                if(text.toLowerCase().includes('merhaba') || text.toLowerCase().includes('hello')) 
                    response = currentLang === 'tr' ? "Merhaba! Hangi okullarda okuduğumu merak ediyor musun?" : "Hello! Are you wondering which schools I attended?";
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
