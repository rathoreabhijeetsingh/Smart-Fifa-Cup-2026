const app = {
    init() {
        this.setupNavigation();
        this.renderMatches();
        this.setupChatbot();
        this.setupFeedback();
        this.initCharts();
        
        // Setup Map after a short delay or when navigating to map page
        // Leaflet needs container to be visible to render properly
        this.mapInitialized = false;
        
        // Initial render for home page updates
        this.renderHomeUpdates();
    },

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-links li');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const page = e.currentTarget.getAttribute('data-page');
                this.navigateTo(page);
            });
        });
    },

    navigateTo(pageId) {
        // Update active nav link
        document.querySelectorAll('.nav-links li').forEach(link => {
            link.classList.remove('active');
            if(link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            }
        });

        // Update active page
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active-page');
        });
        document.getElementById(`page-${pageId}`).classList.add('active-page');

        // Special handlers for specific pages
        if(pageId === 'navigation' && !this.mapInitialized) {
            setTimeout(() => this.initMap(), 100);
        }
    },

    renderMatches() {
        const container = document.getElementById('matches-container');
        if(!container) return;

        let html = '';
        mockMatches.forEach(match => {
            html += `
                <div class="match-card glassmorphism">
                    <div class="match-header">
                        <span>${match.date}</span>
                        <span class="text-green">${match.status}</span>
                    </div>
                    <div class="match-teams">
                        <div class="team"><span>${match.team1Flag}</span> ${match.team1}</div>
                        <span class="vs">VS</span>
                        <div class="team">${match.team2} <span>${match.team2Flag}</span></div>
                    </div>
                    <div class="match-footer">
                        <span class="material-icons-outlined">location_on</span>
                        <span>${match.stadium}</span>
                    </div>
                    <div class="match-footer" style="margin-top: 5px;">
                        <span class="material-icons-outlined">schedule</span>
                        <span>${match.time}</span>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;

        // Setup search
        const searchInput = document.getElementById('search-matches');
        if(searchInput) {
            searchInput.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase();
                const cards = container.querySelectorAll('.match-card');
                cards.forEach((card, index) => {
                    const matchText = mockMatches[index].team1.toLowerCase() + " " + mockMatches[index].team2.toLowerCase();
                    if(matchText.includes(term)) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        }
    },

    renderHomeUpdates() {
        const container = document.getElementById('home-updates-container');
        if(!container) return;
        
        const topMatches = mockMatches.slice(0, 2);
        let html = '';
        topMatches.forEach(match => {
            html += `
                <div class="update-card glassmorphism">
                    <h4>${match.team1} vs ${match.team2}</h4>
                    <p>${match.stadium} - ${match.date}</p>
                </div>
            `;
        });
        container.innerHTML = html;
    },

    initMap() {
        // MetLife stadium coordinates as default
        const map = L.map('stadium-map').setView([40.8128, -74.0742], 15);

        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20
        }).addTo(map);

        const stadiumIcon = L.divIcon({
            html: '<span class="material-icons-round" style="color: var(--primary); font-size: 32px; filter: drop-shadow(0 0 10px var(--primary));">stadium</span>',
            className: 'custom-map-icon',
            iconSize: [32, 32],
            iconAnchor: [16, 32]
        });

        L.marker([40.8128, -74.0742], {icon: stadiumIcon}).addTo(map)
            .bindPopup('<b style="color: #000;">MetLife Stadium</b><br><span style="color: #333;">Match: ARG vs FRA</span>')
            .openPopup();
            
        // Simulated heatmap circle
        L.circle([40.8118, -74.0752], {
            color: 'red',
            fillColor: '#f03',
            fillOpacity: 0.5,
            radius: 200
        }).addTo(map).bindPopup('<b style="color:#000;">High Crowd Density Area</b>');
        
        L.circle([40.8148, -74.0722], {
            color: 'green',
            fillColor: '#0f3',
            fillOpacity: 0.5,
            radius: 150
        }).addTo(map).bindPopup('<b style="color:#000;">Low Crowd Density Area (Gate 4)</b>');

        this.mapInitialized = true;
    },

    initCharts() {
        const crowdCtx = document.getElementById('crowdChart');
        const ticketCtx = document.getElementById('ticketChart');

        if(crowdCtx) {
            new Chart(crowdCtx, {
                type: 'line',
                data: {
                    labels: ['12:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
                    datasets: [{
                        label: 'Crowd Density (Thousands)',
                        data: [12, 19, 35, 50, 75, 82],
                        borderColor: '#00d2ff',
                        backgroundColor: 'rgba(0, 210, 255, 0.2)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    plugins: { legend: { labels: { color: '#fff' } } },
                    scales: {
                        y: { ticks: { color: '#a0a5b5' }, grid: { color: 'rgba(255,255,255,0.1)' } },
                        x: { ticks: { color: '#a0a5b5' }, grid: { color: 'rgba(255,255,255,0.1)' } }
                    }
                }
            });
        }

        if(ticketCtx) {
            new Chart(ticketCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Scanned', 'Pending', 'Issues'],
                    datasets: [{
                        data: [65, 30, 5],
                        backgroundColor: ['#00e676', '#ffb300', '#ff1744'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    plugins: { legend: { position: 'bottom', labels: { color: '#fff' } } }
                }
            });
        }
    },

    setupFeedback() {
        const openBtn = document.getElementById('open-feedback');
        const modal = document.getElementById('feedback-modal');
        const closeBtn = document.getElementById('close-feedback');
        const form = document.getElementById('feedback-form');

        if(openBtn) {
            openBtn.addEventListener('click', () => {
                modal.classList.add('active');
            });
        }
        if(closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.classList.remove('active');
            });
        }
        if(form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Thank you! Your feedback has been securely submitted to the organizers.');
                modal.classList.remove('active');
                form.reset();
            });
        }
    },

    setupChatbot() {
        const toggleBtn = document.getElementById('ai-toggle');
        const chatWindow = document.getElementById('chat-window');
        const closeBtn = document.getElementById('ai-close');
        const sendBtn = document.getElementById('send-btn');
        const input = document.getElementById('chat-input');
        const voiceBtn = document.getElementById('voice-btn');
        const messagesContainer = document.getElementById('chat-messages');

        toggleBtn.addEventListener('click', () => {
            chatWindow.style.display = chatWindow.style.display === 'none' ? 'flex' : 'none';
        });

        closeBtn.addEventListener('click', () => {
            chatWindow.style.display = 'none';
        });

        const addMessage = (text, sender) => {
            const msgDiv = document.createElement('div');
            msgDiv.className = `message ${sender}`;
            const p = document.createElement('p');
            p.textContent = text; // Fix XSS: use textContent instead of innerHTML
            msgDiv.appendChild(p);
            messagesContainer.appendChild(msgDiv);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        };

        const handleSend = async () => {
            const text = input.value.trim();
            if(!text) return;

            addMessage(text, 'user');
            input.value = '';

            // Show typing indicator
            const typingDiv = document.createElement('div');
            typingDiv.className = 'message ai';
            typingDiv.innerHTML = `<p class="typing-indicator">Analyzing...</p>`;
            messagesContainer.appendChild(typingDiv);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;

            let aiResponseText = "Sorry, I am having trouble connecting to my AI brain right now.";
            try {
                const apiKey = "AQ.Ab8RN6IOlRQchgK1Bu2VA2Bb9UkLsCYEASENdqyWjTbh8AY_ew";
                const apiURL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
                
                const response = await fetch(apiURL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{
                            parts: [{
                                text: `You are an AI assistant for the Smart FIFA 2026 application. You help users with match schedules, navigation, stadium info, and general World Cup questions. Keep your answers concise and helpful. The user asked: ${text}`
                            }]
                        }]
                    })
                });
                
                const data = await response.json();
                if (data && data.candidates && data.candidates.length > 0) {
                    aiResponseText = data.candidates[0].content.parts[0].text;
                }
            } catch (error) {
                console.error("Error fetching AI response:", error);
            }
            
            // Remove typing indicator
            messagesContainer.removeChild(typingDiv);
            addMessage(aiResponseText, 'ai');
        };

        sendBtn.addEventListener('click', handleSend);
        input.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') handleSend();
        });

        voiceBtn.addEventListener('click', () => {
            voiceBtn.classList.toggle('recording');
            if(voiceBtn.classList.contains('recording')) {
                input.placeholder = "Listening...";
                setTimeout(() => {
                    voiceBtn.classList.remove('recording');
                    input.placeholder = "Ask about routes, matches...";
                    input.value = "Where is the best gate to enter?";
                    handleSend();
                }, 2000);
            }
        });
    }
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
