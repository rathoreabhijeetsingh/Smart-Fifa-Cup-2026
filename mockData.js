const mockMatches = [
    {
        id: 1,
        team1: "USA",
        team1Flag: "🇺🇸",
        team2: "Mexico",
        team2Flag: "🇲🇽",
        date: "2026-06-15",
        time: "18:00 Local",
        stadium: "Azteca Stadium, Mexico City",
        status: "Upcoming"
    },
    {
        id: 2,
        team1: "Canada",
        team1Flag: "🇨🇦",
        team2: "Brazil",
        team2Flag: "🇧🇷",
        date: "2026-06-16",
        time: "20:00 Local",
        stadium: "BMO Field, Toronto",
        status: "Upcoming"
    },
    {
        id: 3,
        team1: "Argentina",
        team1Flag: "🇦🇷",
        team2: "France",
        team2Flag: "🇫🇷",
        date: "2026-06-18",
        time: "16:00 Local",
        stadium: "MetLife Stadium, New York/New Jersey",
        status: "Upcoming"
    },
    {
        id: 4,
        team1: "Spain",
        team1Flag: "🇪🇸",
        team2: "Germany",
        team2Flag: "🇩🇪",
        date: "2026-06-19",
        time: "19:30 Local",
        stadium: "SoFi Stadium, Los Angeles",
        status: "Upcoming"
    }
];

const aiKnowledgeBase = [
    {
        keywords: ["match", "schedule", "when", "game"],
        response: "The next big match is USA vs Mexico on June 15, 2026 at Azteca Stadium. Would you like me to show you the route there?"
    },
    {
        keywords: ["route", "navigate", "stadium", "go"],
        response: "I can help you navigate! Please switch to the Navigation tab to see the fastest route using public transport to avoid traffic."
    },
    {
        keywords: ["food", "eat", "hungry", "stalls"],
        response: "There are great food options! Food Court B currently has a 15% discount on vegan meals and is only a 3-minute walk from Gate 4."
    },
    {
        keywords: ["gate", "enter", "entry", "crowd"],
        response: "Based on real-time heatmaps, Gate 4 (North) is the least crowded right now with an estimated wait time of 2 minutes."
    },
    {
        keywords: ["translate", "spanish", "hola", "mexico"],
        response: "¡Hola! Bienvenido al Mundial 2026. (Hello! Welcome to the 2026 World Cup.) How can I assist you further?"
    }
];

function getMockAiResponse(query) {
    query = query.toLowerCase();
    
    // Simulate thinking delay
    return new Promise((resolve) => {
        setTimeout(() => {
            for (const item of aiKnowledgeBase) {
                if (item.keywords.some(kw => query.includes(kw))) {
                    resolve(item.response);
                    return;
                }
            }
            resolve("I'm not sure about that. I can help you with match schedules, stadium navigation, food stalls, and crowd density. Try asking 'Where is the food?' or 'When is the next match?'");
        }, 1000);
    });
}
