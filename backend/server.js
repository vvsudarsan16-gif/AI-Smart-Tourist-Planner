const express = require('express');
const cors = require('cors');
const citiesData = require('./citiesData');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Helper function to calculate straight line distance in km
function getHaversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
}

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}

// Get all cities
app.get('/api/cities', (req, res) => {
  try {
    const list = Object.keys(citiesData).map(key => {
      const city = citiesData[key];
      return {
        id: city.id,
        name: city.name,
        state: city.state,
        coordinates: city.coordinates,
        hasAirport: city.hasAirport,
        description: city.description,
        recommendedDays: city.recommendedDays,
        bestTimeToVisit: city.bestTimeToVisit
      };
    });
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: "Failed to load cities data" });
  }
});

// Get detailed city info by ID
app.get('/api/cities/:id', (req, res) => {
  const cityId = req.params.id.toLowerCase();
  const city = citiesData[cityId];
  if (!city) {
    return res.status(404).json({ error: `City with ID ${cityId} not found` });
  }
  res.json(city);
});

// Get nearby hotspots
app.get('/api/nearby', (req, res) => {
  const { city } = req.query;
  if (!city) {
    return res.status(400).json({ error: "Parameter 'city' is required" });
  }
  const cityData = citiesData[city.toLowerCase()];
  if (!cityData) {
    return res.status(404).json({ error: "City not found in database" });
  }
  res.json(cityData.nearby);
});

// Get recommendations based on trip category
app.get('/api/suggestions', (req, res) => {
  const { category } = req.query;
  if (!category) {
    return res.status(400).json({ error: "Parameter 'category' is required" });
  }

  const normalizedCategory = category.toLowerCase();
  let recommendedIds = [];

  switch (normalizedCategory) {
    case 'budget':
      recommendedIds = ['vizag', 'kochi'];
      break;
    case 'adventure':
      recommendedIds = ['vizag', 'kochi', 'jaipur'];
      break;
    case 'family':
      recommendedIds = ['jaipur', 'delhi', 'hyd'];
      break;
    case 'solo':
      recommendedIds = ['mumbai', 'bangalore', 'hyd'];
      break;
    case 'weekend':
      recommendedIds = ['bangalore', 'hyd', 'jaipur'];
      break;
    default:
      recommendedIds = ['hyd', 'vizag', 'mumbai', 'delhi'];
  }

  const results = recommendedIds.map(id => {
    const city = citiesData[id];
    return {
      id: city.id,
      name: city.name,
      state: city.state,
      description: city.description,
      recommendedDays: city.recommendedDays,
      bestTimeToVisit: city.bestTimeToVisit,
      coordinates: city.coordinates
    };
  });

  res.json(results);
});

// Calculate route metrics and suggest transport links
app.get('/api/route', (req, res) => {
  const { origin, destination } = req.query;

  if (!origin || !destination) {
    return res.status(400).json({ error: "Parameters 'origin' and 'destination' are required." });
  }

  const originCity = citiesData[origin.toLowerCase()];
  const destCity = citiesData[destination.toLowerCase()];

  if (!originCity || !destCity) {
    return res.status(404).json({ error: "One or both specified cities do not exist in database." });
  }

  if (originCity.id === destCity.id) {
    return res.json({
      distance: 0,
      travelTips: "You are already at your destination! Enjoy exploring the local sights.",
      transports: []
    });
  }

  const straightLineDist = getHaversineDistance(
    originCity.coordinates.lat,
    originCity.coordinates.lng,
    destCity.coordinates.lat,
    destCity.coordinates.lng
  );

  const actualRoadDistance = Math.round(straightLineDist * 1.22);
  const transports = [];

  // Helper formatting for durations
  const formatDuration = (totalHours) => {
    const hours = Math.floor(totalHours);
    const mins = Math.round((totalHours - hours) * 60);
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  // 1. Flight Recommendation
  if (originCity.hasAirport && destCity.hasAirport && straightLineDist > 200) {
    const flightTime = straightLineDist / 700 + 0.75;
    const estCost = 2800 + Math.round(straightLineDist * 3.5);
    transports.push({
      type: "Flight",
      icon: "✈️",
      duration: formatDuration(flightTime),
      daysToReach: "Same day (~0.1 days)",
      estimatedCost: `₹${estCost.toLocaleString('en-IN')}`,
      bookingLink: `https://www.google.com/travel/flights?q=Flights%20from%20${encodeURIComponent(originCity.name)}%20to%20${encodeURIComponent(destCity.name)}`,
      bookingPortal: "Google Flights / Airlines Direct",
      recommendation: "Rapid travel mode. Ideal for saving transit time."
    });
  }

  // 2. Train Recommendation
  const trainTime = actualRoadDistance / 62 + 1;
  const trainCost = Math.round(actualRoadDistance * 1.6);
  const trainDays = Math.ceil((trainTime / 24) * 10) / 10;
  transports.push({
    type: "Train",
    icon: "🚄",
    duration: formatDuration(trainTime),
    daysToReach: trainTime < 11 ? "Same day" : `Overnight (${trainDays} day)`,
    estimatedCost: `₹${trainCost.toLocaleString('en-IN')} (3AC)`,
    bookingLink: "https://www.irctc.co.in/nget/train-search",
    bookingPortal: "IRCTC Ticketing",
    recommendation: "Scenic & relaxing journey. Advance reservation is mandatory."
  });

  // 3. Bus Recommendation
  if (actualRoadDistance < 1000) {
    const busTime = actualRoadDistance / 50 + 1;
    const busCost = Math.round(actualRoadDistance * 1.85);
    transports.push({
      type: "Bus",
      icon: "🚌",
      duration: formatDuration(busTime),
      daysToReach: busTime < 8 ? "Same day" : "Overnight (0.5 days)",
      estimatedCost: `₹${busCost.toLocaleString('en-IN')} (Sleeper AC)`,
      bookingLink: `https://www.redbus.in/bus-tickets/${originCity.name.toLowerCase()}-to-${destCity.name.toLowerCase()}`,
      bookingPortal: "redBus / AbhiBus",
      recommendation: "Convenient sleeper bus overnight schedules."
    });
  }

  // 4. Car Recommendation
  const carTime = actualRoadDistance / 68;
  const carFuelCost = Math.round((actualRoadDistance / 14) * 102);
  transports.push({
    type: "Car",
    icon: "🚗",
    duration: formatDuration(carTime),
    daysToReach: carTime < 10 ? "Same day" : "1 - 1.5 days",
    estimatedCost: `₹${carFuelCost.toLocaleString('en-IN')} (Fuel Only)`,
    bookingLink: "https://www.zoomcar.com/",
    bookingPortal: "Zoomcar / Self-Drive",
    recommendation: "Roadtrip choice. Best for groups. Take breaks every 2-3 hours."
  });

  // 5. Bike Recommendation
  if (actualRoadDistance < 600) {
    const bikeTime = actualRoadDistance / 55;
    const bikeFuelCost = Math.round((actualRoadDistance / 40) * 102);
    transports.push({
      type: "Bike",
      icon: "🏍️",
      duration: formatDuration(bikeTime),
      daysToReach: "Same day",
      estimatedCost: `₹${bikeFuelCost.toLocaleString('en-IN')} (Fuel Only)`,
      bookingLink: "https://www.royalbison.in/",
      bookingPortal: "Local Rentals",
      recommendation: "Solo adventurer route. Ensure proper safety gear and helmet."
    });
  }

  // 6. Cycling Recommendation
  if (actualRoadDistance < 120) {
    const cycleTime = actualRoadDistance / 15;
    transports.push({
      type: "Cycling",
      icon: "🚴",
      duration: formatDuration(cycleTime),
      daysToReach: cycleTime < 8 ? "Same day" : "1 day",
      estimatedCost: "Free",
      bookingLink: "https://www.decathlon.in/",
      bookingPortal: "Self-Powered",
      recommendation: "Eco-friendly fitness trail. Highly demanding physical endurance."
    });
  }

  // 7. Walking Recommendation
  if (actualRoadDistance < 30) {
    const walkTime = actualRoadDistance / 4.5;
    transports.push({
      type: "Walking",
      icon: "🚶",
      duration: formatDuration(walkTime),
      daysToReach: "Same day",
      estimatedCost: "Free",
      bookingLink: "https://www.google.com/maps",
      bookingPortal: "Foot Voyage",
      recommendation: "Historical walking trails. Carry ample water and energy food."
    });
  }

  const genericRequirements = [
    "Verify ticket names match your physical Government-issued ID.",
    "Carry a printed copy of booking confirmations or digital QR codes on your mobile phone.",
    "Keep standard health kits (digestive tablets, rehydration salts, painkillers, motion sickness pills) handy during transit."
  ];

  res.json({
    origin: {
      id: originCity.id,
      name: originCity.name,
      coordinates: originCity.coordinates
    },
    destination: {
      id: destCity.id,
      name: destCity.name,
      coordinates: destCity.coordinates,
      recommendedDays: destCity.recommendedDays,
      bestTimeToVisit: destCity.bestTimeToVisit
    },
    distanceKm: actualRoadDistance,
    straightLineKm: Math.round(straightLineDist),
    transports: transports,
    requirements: [...genericRequirements, ...destCity.requirements],
    safetyTips: destCity.safetyTips
  });
});

// ==========================================
// 🤖 INTELLIGENT AI ITINERARY GENERATOR API
// ==========================================
app.post('/api/ai-itinerary', async (req, res) => {
  const { destination, origin, days, budget, people, tripType } = req.body;

  if (!destination || !days || !budget) {
    return res.status(400).json({ error: "Missing destination, days, or budget parameters." });
  }

  const cityId = destination.toLowerCase();
  const city = citiesData[cityId];
  if (!city) {
    return res.status(404).json({ error: `Destination city ${destination} not found.` });
  }

  const numDays = parseInt(days, 10) || 3;
  const numPeople = parseInt(people, 10) || 1;
  const totalBudget = parseInt(budget, 10) || 15000;
  const focusType = tripType || 'balanced';

  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      // Call real Gemini API
      const promptText = `
        You are an expert AI Travel Planner. Create a highly detailed, realistic, and optimized travel itinerary for visiting ${city.name}, India.
        Constraints:
        - Origin: ${origin || 'Nearby Location'}
        - Duration: ${numDays} Days
        - Travelers: ${numPeople} People
        - Target Budget: ₹${totalBudget} INR
        - Travel Focus: ${focusType} (e.g. Budget, Luxury, Solo, Adventure, Family)

        Local Attractions available: ${JSON.stringify(city.attractions)}
        
        Output MUST be valid JSON format only, with no additional text markdown wrapper (do not include \`\`\`json). The JSON schema must strictly be:
        {
          "days": [
            {
              "dayNumber": 1,
              "activities": [
                {
                  "time": "09:00 AM",
                  "place": "Attraction Name",
                  "description": "Short description of what to do",
                  "cost": 150,
                  "transport": "Metro / Cab"
                }
              ]
            }
          ],
          "estimatedTotalCost": 4500,
          "safetyTip": "Important safety warning regarding context",
          "packingAdvice": ["Warm clothing", "Hydration pack"],
          "optimizationNotes": "Explain how this itinerary was adjusted to fit the budget of ₹${totalBudget}. Suggest saving tips."
        }
      `;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }]
          })
        }
      );

      if (!response.ok) throw new Error("Gemini API call failed");
      const resData = await response.json();
      
      let rawText = resData.candidates[0].content.parts[0].text;
      // Strip out markdown formatting if returned
      rawText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();

      const parsedJSON = JSON.parse(rawText);
      return res.json(parsedJSON);

    } catch (e) {
      console.warn("Failed querying Gemini API. Reverting to local AI planner engine.", e);
    }
  }

  // ==========================================
  // LOCAL AI SIMULATOR ENGINE (FALLBACK / OFFLINE)
  // ==========================================
  // Core cost metrics
  const hotelCostPerNight = focusType === 'budget' ? 1200 : focusType === 'luxury' ? 8000 : 2500;
  const foodCostPerDay = focusType === 'budget' ? 400 : focusType === 'luxury' ? 2000 : 700;
  
  const lodgingTotal = hotelCostPerNight * Math.max(1, numDays - 1) * Math.ceil(numPeople / 3);
  const diningTotal = foodCostPerDay * numDays * numPeople;

  let activityCost = 0;
  const itineraryDays = [];

  // Group city attractions dynamically into Days
  const attractions = city.attractions;
  for (let d = 1; d <= numDays; d++) {
    const dayActivities = [];
    
    // Distribute attractions dynamically
    const attractionsForDay = attractions.filter((_, idx) => (idx % numDays) === (d - 1));
    
    // Standard times for activities
    const timeSlots = ["09:00 AM", "12:00 PM", "03:00 PM", "06:30 PM"];
    
    attractionsForDay.forEach((att, aIdx) => {
      const rawFee = att.fee.match(/₹(\d+)/);
      const feeVal = rawFee ? parseInt(rawFee[1], 10) : 50;
      activityCost += feeVal * numPeople;

      dayActivities.push({
        time: timeSlots[aIdx % timeSlots.length],
        place: att.name,
        description: att.description,
        cost: feeVal * numPeople,
        transport: focusType === 'budget' ? "Metro / Public Bus" : "AC Cab"
      });
    });

    // Add Lunch slot
    dayActivities.splice(Math.min(2, dayActivities.length), 0, {
      time: "01:30 PM",
      place: "Local Delicacy Restaurant",
      description: `Enjoy typical regional cuisine at a local hotspot.`,
      cost: Math.round(foodCostPerDay * 0.4 * numPeople),
      transport: "Walk"
    });

    itineraryDays.push({
      dayNumber: d,
      activities: dayActivities
    });
  }

  const estimatedTotalCost = lodgingTotal + diningTotal + activityCost + Math.round(distanceEstimate(origin, city.id) * 3);

  // Budget Optimizer logic
  let optimizationNotes = `Optimal itinerary structured for a ${focusType} trip.`;
  if (estimatedTotalCost > totalBudget) {
    const exceededAmt = estimatedTotalCost - totalBudget;
    optimizationNotes = `Warning: This itinerary exceeds your target budget by ₹${exceededAmt.toLocaleString('en-IN')}. 
                         Optimization suggestions: 
                         1) Shift to budget hotels (saving ₹${Math.round(lodgingTotal * 0.4)}). 
                         2) Utilize local Metro and bus transits instead of direct AC private cabs. 
                         3) Reduce restaurant dining levels by exploring street food zones.`;
  } else {
    const savedAmt = totalBudget - estimatedTotalCost;
    optimizationNotes = `Great news! This plan is fully optimized within your budget, leaving a buffer of ₹${savedAmt.toLocaleString('en-IN')} for personal shopping.`;
  }

  const packingAdvice = [
    "Comfortable walking shoes for sightseeing",
    "Light cotton fabrics (or rainwear/jackets based on seasonal weather forecast)",
    "Emergency medical tablets",
    "Identity cards & digital tickets screenshots"
  ];

  res.json({
    days: itineraryDays,
    estimatedTotalCost,
    safetyTip: city.safetyTips[0] || "Stay hydrated and avoid isolated spaces late at night.",
    packingAdvice,
    optimizationNotes
  });
});

// Helper for travel cost estimation in simulation
function distanceEstimate(originId, destId) {
  if (!originId) return 100;
  const oCity = citiesData[originId.toLowerCase()];
  const dCity = citiesData[destId.toLowerCase()];
  if (!oCity || !dCity) return 100;
  
  const lat1 = oCity.coordinates.lat;
  const lon1 = oCity.coordinates.lng;
  const lat2 = dCity.coordinates.lat;
  const lon2 = dCity.coordinates.lng;
  return Math.round(getHaversineDistance(lat1, lon1, lat2, lon2) * 1.2);
}

// ==========================================
// 💬 INTERACTIVE AI CONVERSATIONAL CHATBOT API
// ==========================================
app.post('/api/ai-chat', async (req, res) => {
  const { message, destination, chatHistory } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message parameter is required." });
  }

  const activeCity = destination ? citiesData[destination.toLowerCase()] : null;
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      const systemContext = activeCity 
        ? `You are an expert AI travel guide. Help the user with their travel query regarding the destination city: ${activeCity.name}, ${activeCity.state}, India. 
           City details: ${activeCity.description}. 
           Attractions: ${JSON.stringify(activeCity.attractions)}. 
           Nearby Hotels/Restaurants: ${JSON.stringify(activeCity.nearby)}.`
        : `You are an expert travel assistant. Help the user plan their journey, find sightseeing spots, and check transport links.`;

      const promptText = `${systemContext}\nUser asks: ${message}`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }]
          })
        }
      );

      if (response.ok) {
        const resData = await response.json();
        const responseText = resData.candidates[0].content.parts[0].text;
        return res.json({ reply: responseText });
      }
    } catch (e) {
      console.warn("AI Chat API failed. Swapping to local guide chatbot response.");
    }
  }

  // ==========================================
  // LOCAL CHATBOT PARSER (FALLBACK)
  // ==========================================
  const msg = message.toLowerCase();
  let reply = "I am your AI Voyager guide. Ask me about local restaurants, hotels to stay, weather warnings, or tourist ticket bookings!";

  if (activeCity) {
    if (msg.includes('eat') || msg.includes('food') || msg.includes('restaurant') || msg.includes('biryani') || msg.includes('cuisine')) {
      const restList = activeCity.nearby.restaurants.map(r => `• ${r.name} (${r.cuisine}, rating ★${r.rating})`).join('\n');
      reply = `Here are the top food hubs recommended in ${activeCity.name}:\n\n${restList}\n\nMake sure to try typical regional items!`;
    } 
    else if (msg.includes('stay') || msg.includes('hotel') || msg.includes('resort') || msg.includes('room')) {
      const hotList = activeCity.nearby.hotels.map(h => `• ${h.name} (${h.price}, rating ★${h.rating})`).join('\n');
      reply = `Recommended accommodations in ${activeCity.name}:\n\n${hotList}`;
    } 
    else if (msg.includes('visit') || msg.includes('attraction') || msg.includes('place') || msg.includes('see') || msg.includes('monument')) {
      const attList = activeCity.attractions.map(a => `• ${a.name} (Fee: ${a.fee}, Hours: ${a.hours})`).join('\n');
      reply = `Sightseeing locations to visit in ${activeCity.name}:\n\n${attList}`;
    } 
    else if (msg.includes('safe') || msg.includes('safety') || msg.includes('night') || msg.includes('caution')) {
      const safety = activeCity.safetyTips.map(s => `• ${s}`).join('\n');
      reply = `Travel Safety Guideline for ${activeCity.name}:\n\n${safety}`;
    } 
    else if (msg.includes('emergency') || msg.includes('hospital') || msg.includes('police') || msg.includes('sos')) {
      const hosList = activeCity.nearby.hospitals.map(h => `• ${h.name} (Contact: ${h.contact})`).join('\n');
      reply = `Emergency contacts for ${activeCity.name}:\n\n${hosList}\n• Police Control: 100\n• Medical Emergency: 108`;
    }
  } else {
    reply = "Please select a destination city on the map first, and then I will be able to suggest hotels, dining spots, and itinerary details!";
  }

  res.json({ reply });
});

// ==========================================
// 📊 ADMINISTRATION PLATFORM METRICS API
// ==========================================
app.get('/api/admin/stats', (req, res) => {
  res.json({
    totalUsers: 248,
    activeItineraries: 864,
    totalDistancePlanned: 104290,
    platformUptime: "99.98%",
    serverLoad: "12%",
    popularDestinations: [
      { city: "Hyderabad", percentage: 40 },
      { city: "Jaipur", percentage: 25 },
      { city: "Kochi", percentage: 20 },
      { city: "Vizag", percentage: 15 }
    ],
    recentActivity: [
      { user: "rahul@gmail.com", action: "Generated AI Itinerary to Jaipur", time: "2 mins ago" },
      { user: "priya@gmail.com", action: "Saved Voyage Bangalore -> Kochi", time: "12 mins ago" },
      { user: "admin@voyager.com", action: "Cleaned cache logs", time: "1 hr ago" }
    ]
  });
});

// ==========================================
// ⭐️ SIGHTSEEING REVIEWS & RATINGS API
// ==========================================
const reviewsDb = {
  hyd: [
    { username: "arjun_travels", rating: 5, text: "The Charminar view at night is absolutely magical! Highly recommended biryani near the complex.", date: "2026-05-12" },
    { username: "sweta_explorer", rating: 4, text: "Golconda Fort is incredibly vast. Take a water bottle, lots of climbing involved.", date: "2026-06-02" }
  ],
  vizag: [
    { username: "coastal_monk", rating: 5, text: "Yarada Beach has the finest sand. Do not swim as tides are dangerous though.", date: "2026-04-18" }
  ],
  kochi: [
    { username: "kerala_vibes", rating: 5, text: "Water Metro is super clean and cheap. Beat the city traffic instantly!", date: "2026-06-14" }
  ]
};

app.get('/api/reviews', (req, res) => {
  const { cityId } = req.query;
  if (!cityId) return res.status(400).json({ error: "Parameter 'cityId' is required." });
  const list = reviewsDb[cityId.toLowerCase()] || [];
  res.json(list);
});

app.post('/api/reviews', (req, res) => {
  const { cityId, rating, reviewText, username } = req.body;
  if (!cityId || !rating || !reviewText) {
    return res.status(400).json({ error: "Missing required review parameters." });
  }

  const id = cityId.toLowerCase();
  if (!reviewsDb[id]) {
    reviewsDb[id] = [];
  }

  const newReview = {
    username: username || "anonymous_explorer",
    rating: parseInt(rating, 10) || 5,
    text: reviewText,
    date: new Date().toISOString().split('T')[0]
  };

  reviewsDb[id].unshift(newReview);
  res.json({ success: true, review: newReview });
});

app.listen(PORT, () => {
  console.log(`Express server is running on port ${PORT}`);
});
