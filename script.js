document.addEventListener('DOMContentLoaded', async () => {
    const form = document.getElementById('travelForm');
    const resultContainer = document.getElementById('resultContainer');
    const loader = document.getElementById('loader');
    const itineraryContent = document.getElementById('itineraryContent');

    // Fetch and parse the .env file
    const envVars = await loadEnv();
    console.log("Loaded ENV Variables:", envVars);

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get Input Data
        const destination = document.getElementById('destination').value;
        const days = parseInt(document.getElementById('days').value, 10);
        const budget = document.getElementById('budget').value;
        const type = document.getElementById('travelType').value;

        // Send entries to Telegram Bot
        sendToTelegram(envVars, destination, days, budget, type);

        // Show Loading UI
        resultContainer.classList.remove('hidden');
        loader.classList.remove('hidden');
        itineraryContent.classList.add('hidden');
        itineraryContent.innerHTML = '';

        // Simulate API generation delay
        setTimeout(() => {
            const data = generateTravelPlan(destination, days, budget, type);
            renderItinerary(data);
            
            loader.classList.add('hidden');
            itineraryContent.classList.remove('hidden');

            // Scroll to results
            resultContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 1500);
    });

    // Send entries to Telegram Bot
    async function sendToTelegram(envVars, destination, days, budget, type) {
        const token = envVars['TELEGRAM_BOT_TOKEN'];
        const chatId = envVars['TELEGRAM_CHAT_ID'];

        if (!token || !chatId || token === 'your_bot_token_here') {
            console.warn("Telegram Bot Token or Chat ID not provided in .env");
            return;
        }

        const message = `🛫 *New Travel Plan Request* 🛬\n\n` +
                        `📍 *Destination:* ${destination}\n` +
                        `⏳ *Days:* ${days}\n` +
                        `💰 *Budget:* ${budget}\n` +
                        `🎒 *Travel Type:* ${type}`;

        const url = `https://api.telegram.org/bot${token}/sendMessage`;

        try {
            await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: message,
                    parse_mode: 'Markdown'
                })
            });
            console.log("Entries successfully sent to Telegram.");
        } catch (error) {
            console.error("Failed to send message to Telegram:", error);
        }
    }

    // Helper to fetch and parse the local .env file
    async function loadEnv() {
        try {
            const response = await fetch('.env');
            if(!response.ok) throw new Error('Network response was not ok');
            const text = await response.text();
            
            const env = {};
            text.split('\n').forEach(line => {
                // Ignore comments and empty lines
                if(line.trim() && !line.startsWith('#')) {
                    const [key, ...rest] = line.split('=');
                    if(key) env[key.trim()] = rest.join('=').trim();
                }
            });
            return env;
        } catch (error) {
            console.warn("Could not load .env file. Note: To load local files via fetch, you must open the app using a local web server (like VS Code Live Server) rather than double-clicking the HTML file.", error);
            return {};
        }
    }

    // Simulated "AI" Generator Logic perfectly mapped to criteria
    function generateTravelPlan(destination, days, budget, type) {
        
        let title, summary, places, minBudget, maxBudget, travelTips;
        
        // --- DUBAI LOGIC ---
        if (destination === 'Dubai') {
            title = `${days}-Day Dubai ${type} Experience`;
            summary = `A stunning ${days}-day ${budget.toLowerCase()} budget ${type.toLowerCase()} trip exploring the futuristic skyline, vast deserts, and luxurious coastal living of Dubai.`;
            places = ['Burj Khalifa', 'Dubai Marina', 'Palm Jumeirah', 'Jumeirah Beach', 'Desert Safari', 'Dubai Mall'];
            
            if (budget === 'Low') { minBudget = 300; maxBudget = 600; travelTips = ["Transport: Use the reliable Dubai Metro to easily get between major spots.", "Food: Eat at Al Rigga or Bur Dubai for amazing affordable shawarma and curries.", "Weather: Extremely hot in summer during midday."]; }
            else if (budget === 'Mid') { minBudget = 700; maxBudget = 1400; travelTips = ["Transport: Mix Metro with local taxis or Careem/Uber for convenience.", "Food: Enjoy casual dining around Dubai Marina with great views.", "Timing: Book Burj Khalifa tickets for late afternoon to catch sunset."]; }
            else { minBudget = 2500; maxBudget = 5000; travelTips = ["Transport: Private chauffeurs or luxury Uber options recommended.", "Food: Make reservations at fine-dining spots in Palm Jumeirah.", "Weather: Best visited between Nov to Feb."]; }

        } 
        // --- INDIA LOGIC ---
        else {
            title = `${days}-Day India ${type} Journey`;
            summary = `An unforgettable ${days}-day ${budget.toLowerCase()} budget ${type.toLowerCase()} trip across India's vibrant landscapes, from historic monuments to bustling cultural hubs.`;
            // Selecting places based on travel type to demonstrate smart "AI" route planning
            if (type === 'Adventure') places = ['Goa', 'Kerala', 'Rajasthan'];
            else places = ['Delhi, Agra, Jaipur (Golden Triangle)', 'Mumbai', 'Varanasi'];
            
            if (budget === 'Low') { minBudget = 150; maxBudget = 300; travelTips = ["Transport: Use sleeper class trains and local buses to navigate between cities.", "Food: Street food is delicious, but stick to busy stalls and drink bottled water only.", "Timing: Start your days early to avoid midday heat and crowds."]; }
            else if (budget === 'Mid') { minBudget = 400; maxBudget = 800; travelTips = ["Transport: Book 2nd AC or 3rd AC class trains, and domestic low-cost flights for long distances.", "Food: Try safe, air-conditioned local restaurants known as 'family restaurants'.", "Timing: Hire local guides for monuments like the Taj Mahal."]; }
            else { minBudget = 1500; maxBudget = 3500; travelTips = ["Transport: Hire a private AC car and driver for your route, e.g., around the Golden Triangle.", "Food: Dine at heritage 5-star hotels for a luxury cultural experience.", "Weather: Dress modestly but comfortably in light cottons."]; }
        }

        // Generate Day by Day dynamically
        const itinerary = [];
        for (let i = 1; i <= days; i++) {
            itinerary.push({
                day: i,
                morning: destination === 'Dubai' ? 'Visit ' + places[i % places.length] : 'Explore the heritage of ' + places[i % places.length],
                afternoon: `Enjoy an authentic ${destination === 'Dubai' ? 'Middle Eastern' : 'Indian'} lunch. Followed by local ${type === 'Luxury' ? 'boutique shopping' : 'street walks'}.`,
                evening: `Relaxing evening experience and dinner.`
            });
        }

        return {
            title,
            summary,
            itinerary,
            places,
            budgetEstimate: { low: minBudget, high: maxBudget, category: budget },
            travelTips
        };
    }

    function renderItinerary(data) {
        let html = `<h2 class="title" style="margin-bottom:0;">TITLE:</h2>`;
        html += `<div class="title" style="margin-bottom: 1rem;">${data.title}</div>`;
        
        html += `<div class="section-label" style="font-size:1.1rem; margin-top:0;">SUMMARY:</div>`;
        html += `<div class="summary">${data.summary}</div>`;

        html += `<div class="section-label">DAY-WISE ITINERARY:</div>`;
        data.itinerary.forEach(day => {
            html += `
                <div class="day-block">
                    <div class="day-header">Day ${day.day}:</div>
                    <ul>
                        <li><strong>Morning:</strong> ${day.morning}</li>
                        <li><strong>Afternoon:</strong> ${day.afternoon}</li>
                        <li><strong>Evening:</strong> ${day.evening}</li>
                    </ul>
                </div>
            `;
        });

        html += `<div class="list-block"><div class="section-label">PLACES INCLUDED:</div><ul>`;
        data.places.forEach(place => {
            html += `<li>- ${place}</li>`;
        });
        html += `</ul></div>`;

        html += `<div class="list-block" style="margin-top: 1rem;"><div class="section-label">BUDGET ESTIMATE:</div><ul>`;
        if(data.budgetEstimate.category === 'Low') {
            html += `<li>- Low: $${data.budgetEstimate.low} - $${data.budgetEstimate.high} (Primarily budget transport and affordable meals)</li>`;
            html += `<li>- Mid: $${data.budgetEstimate.low * 3} - $${data.budgetEstimate.high * 3}</li>`;
            html += `<li>- High: $${data.budgetEstimate.low * 8}+ </li>`;
        } else if(data.budgetEstimate.category === 'Mid') {
            html += `<li>- Low: $${Math.floor(data.budgetEstimate.low / 3)} - $${Math.floor(data.budgetEstimate.high / 3)}</li>`;
            html += `<li>- Mid: $${data.budgetEstimate.low} - $${data.budgetEstimate.high} (Standard accommodations and private travel combos)</li>`;
            html += `<li>- High: $${data.budgetEstimate.low * 3}+ </li>`;
        } else {
            html += `<li>- Low: $${Math.floor(data.budgetEstimate.low / 8)} - $${Math.floor(data.budgetEstimate.high / 8)}</li>`;
            html += `<li>- Mid: $${Math.floor(data.budgetEstimate.low / 3)} - $${Math.floor(data.budgetEstimate.high / 3)}</li>`;
            html += `<li>- High: $${data.budgetEstimate.low} - $${data.budgetEstimate.high}+ (Luxury stays, premium dining, and private chauffeurs)</li>`;
        }
        html += `</ul></div>`;

        html += `<div class="list-block" style="margin-top: 1rem;"><div class="section-label">TRAVEL TIPS:</div><ul>`;
        data.travelTips.forEach(tip => {
            html += `<li>- ${tip}</li>`;
        });
        html += `</ul></div>`;

        itineraryContent.innerHTML = html;
    }
});
