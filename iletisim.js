
        const translations = {
            tr: {
                nav_home: "Ana Sayfa", nav_edu: "Eğitim", nav_about: "Hakkımda", nav_contact: "İletişim",
                contact_title: "İletişime Geçin", contact_desc: "Projeleriniz, iş birlikleriniz veya sadece bir merhaba demek için aşağıdaki formu kullanabilir veya iletişim bilgilerimden bana ulaşabilirsiniz.",
                card_email: "E-Posta", card_loc: "Konum",
                form_title: "Bana Mesaj Gönderin", ph_name: "Adınız Soyadınız", ph_email: "E-posta Adresiniz", ph_subject: "Konu (Örn: İş Teklifi, Freelance)", ph_msg: "Mesajınız...", btn_send: "Gönder",
                social_text: "Beni Sosyal Medyada Takip Edin",
                chat_title: "Asistan", chat_welcome: "Merhaba! İletişim, proje veya teklifleriniz için hızlıca sorabilirsiniz.", chat_ph: "Bir şeyler yazın...",
                footer_text: "Copyright &copy; 2025 Bekircan Pınardağ | Tüm Hakları Saklıdır.",
                btn_sending: "Gönderiliyor...", btn_sent: "Mesaj İletildi!"
            },
            en: {
                nav_home: "Home", nav_edu: "Education", nav_about: "About Me", nav_contact: "Contact",
                contact_title: "Get in Touch", contact_desc: "You can use the form below for your projects, collaborations or just to say hello, or contact me via my contact information.",
                card_email: "Email", card_loc: "Location",
                form_title: "Send Me a Message", ph_name: "Your Name", ph_email: "Your Email Address", ph_subject: "Subject (e.g. Job Offer, Freelance)", ph_msg: "Your Message...", btn_send: "Send",
                social_text: "Follow Me on Social Media",
                chat_title: "Assistant", chat_welcome: "Hello! You can quickly ask for contact, projects or offers.", chat_ph: "Type something...",
                footer_text: "Copyright &copy; 2025 Bekircan Pınardağ | All Rights Reserved.",
                btn_sending: "Sending...", btn_sent: "Message Sent!"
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

                const title = document.querySelector('[data-lang="contact_title"]').textContent;
                const desc = document.querySelector('[data-lang="contact_desc"]').textContent;
                const email = "bekircanpinardag275@gmail.com"; 
                const loc = "Gebze, Kocaeli"; 
                
                const textToRead = `${title}. ${desc}. Email: ${email}. Location: ${loc}.`;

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


        function iletisimGonder(e) {
            e.preventDefault();
            const btn = document.getElementById('submitButton');
            const span = btn.querySelector('span');
            

            const originalText = translations[currentLang].btn_send;
            

            span.innerHTML = translations[currentLang].btn_sending;
            btn.innerHTML = `<span>${translations[currentLang].btn_sending}</span> <i class='bx bx-loader-alt bx-spin'></i>`;
            btn.style.opacity = "0.8";

            setTimeout(() => {

                btn.innerHTML = `<span>${translations[currentLang].btn_sent}</span> <i class='bx bx-check'></i>`;
                btn.style.backgroundColor = "#00cca4"; 
                btn.style.color = "#000";
                
                e.target.reset();

                setTimeout(() => {

                    btn.innerHTML = `<span>${translations[currentLang].btn_send}</span> <i class='bx bxs-paper-plane'></i>`;
                    btn.style.backgroundColor = "#000"; 
                    btn.style.color = "var(--main-color)"; 
                    btn.style.opacity = "1";
                }, 3000);
            }, 2000);
        }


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
                let response = currentLang === 'tr' ? "Mesajınız alındı! Formu doldurursanız size daha hızlı ulaşabilirim." : "Message received! If you fill out the form, I can reach you faster.";
                if(text.toLowerCase().includes('merhaba') || text.toLowerCase().includes('hello')) 
                    response = currentLang === 'tr' ? "Merhaba! İletişim formuyla ilgili sorunuz mu var?" : "Hello! Do you have a question about the contact form?";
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