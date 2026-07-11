const citiesData = {
  hyd: {
    id: "hyd",
    name: "Hyderabad",
    state: "Telangana",
    coordinates: { lat: 17.385044, lng: 78.486671 },
    hasAirport: true,
    description: "The City of Pearls, blending rich history from the Qutb Shahi and Nizam dynasties with a booming tech hub.",
    recommendedDays: "3-4 Days",
    bestTimeToVisit: "October to March",
    attractions: [
      {
        name: "Charminar",
        description: "An iconic 16th-century mosque with four grand arches and minarets, surrounded by bustling historic markets.",
        fee: "₹40 (Indians), ₹300 (Foreigners)",
        hours: "9:30 AM - 5:30 PM",
        rating: 4.6,
        googleMapsLink: "https://maps.google.com/?q=Charminar+Hyderabad",
        safetyTip: "Keep your belongings safe; the surrounding market area is extremely crowded.",
        image: "charminar.jpg"
      },
      {
        name: "Golconda Fort",
        description: "A massive medieval fortress complex renowned for its acoustics, water supply systems, and historic diamond mines.",
        fee: "₹25 (Indians), ₹300 (Foreigners)",
        hours: "9:00 AM - 5:30 PM",
        rating: 4.7,
        googleMapsLink: "https://maps.google.com/?q=Golconda+Fort+Hyderabad",
        safetyTip: "Wear comfortable walking shoes. Hire a licensed guide at the entrance for historical context.",
        image: "golconda.jpg"
      },
      {
        name: "Hussain Sagar Lake & Buddha Statue",
        description: "A large monolithic statue of Gautama Buddha standing on a pedestal in the center of a scenic artificial lake.",
        fee: "Free (Boat ride costs ₹100-₹250)",
        hours: "8:00 AM - 10:00 PM",
        rating: 4.5,
        googleMapsLink: "https://maps.google.com/?q=Hussain+Sagar+Hyderabad",
        safetyTip: "Ensure you wear the provided life jacket during the boat ride to the statue.",
        image: "hussain_sagar.jpg"
      },
      {
        name: "Ramoji Film City",
        description: "The world's largest integrated film studio complex, offering themed parks, sets, and live entertainment shows.",
        fee: "₹1,250 onwards",
        hours: "9:00 AM - 5:30 PM",
        rating: 4.4,
        googleMapsLink: "https://maps.google.com/?q=Ramoji+Film+City+Hyderabad",
        safetyTip: "It takes a full day to explore. Start early and keep hydrated as there is extensive walking.",
        image: "ramoji.jpg"
      }
    ],
    requirements: [
      "Carry valid government ID (Aadhaar/Passport) for entry tickets.",
      "Dress modestly when visiting active religious spaces inside Charminar and nearby mosques.",
      "Advance online ticket booking is highly recommended for Golconda light & sound show."
    ],
    safetyTips: [
      "Prefer registered app-based cabs (Uber/Ola) or the Metro rather than local auto-rickshaws for predictable pricing.",
      "Be cautious of street food spicy levels; start mild if you are not accustomed.",
      "Emergency Contacts: Police (100), Tourist Helpline (1363)."
    ],
    nearby: {
      hotels: [
        { name: "Taj Falaknuma Palace", rating: 4.9, price: "₹35,000/night", location: "Engine Bowli" },
        { name: "The Park Hyderabad", rating: 4.4, price: "₹6,500/night", location: "Somajiguda" },
        { name: "ITC Kohenur", rating: 4.8, price: "₹14,000/night", location: "HITEC City" }
      ],
      restaurants: [
        { name: "Paradise Biryani", rating: 4.3, cuisine: "Hyderabadi Biryani", price: "₹700 for two" },
        { name: "Chutneys", rating: 4.5, cuisine: "South Indian", price: "₹450 for two" },
        { name: "Jewel of Nizam", rating: 4.6, cuisine: "Mughlai", price: "₹3,500 for two" }
      ],
      hospitals: [
        { name: "Apollo Hospitals", contact: "040-23607777", distance: "4.2 km" },
        { name: "Care Hospitals", contact: "040-61656565", distance: "2.8 km" }
      ],
      atms: [
        { name: "SBI ATM", location: "Near Charminar East Gate" },
        { name: "HDFC ATM", location: "Golconda Parking Plaza" }
      ],
      parking: [
        { name: "GHMC Smart Parking Complex", rates: "₹30/hr", capacity: "250 cars" },
        { name: "Hussain Sagar Public Parking", rates: "₹20/hr", capacity: "100 cars" }
      ]
    }
  },
  vizag: {
    id: "vizag",
    name: "Visakhapatnam (Vizag)",
    state: "Andhra Pradesh",
    coordinates: { lat: 17.686816, lng: 83.218482 },
    hasAirport: true,
    description: "The Jewel of the East Coast, a picturesque port city nestled between the lush Eastern Ghats and the Bay of Bengal.",
    recommendedDays: "2-3 Days",
    bestTimeToVisit: "October to March",
    attractions: [
      {
        name: "Kailasagiri",
        description: "A hilltop park offering panoramic views of the sea, beaches, and city, featuring massive statues of Shiva and Parvathi.",
        fee: "₹20 (Entry), Cable car is ₹100",
        hours: "10:00 AM - 8:00 PM",
        rating: 4.5,
        googleMapsLink: "https://maps.google.com/?q=Kailasagiri+Visakhapatnam",
        safetyTip: "Hold handrails on the cable car. Keep children close near viewpoints.",
        image: "kailasagiri.jpg"
      },
      {
        name: "INS Kurusura Submarine Museum",
        description: "A decommissioned Kalvari-class diesel-electric submarine preserved on Ramakrishna Beach as a museum.",
        fee: "₹40 (Adults), ₹20 (Children)",
        hours: "2:00 PM - 8:30 PM (Closed Mondays)",
        rating: 4.8,
        googleMapsLink: "https://maps.google.com/?q=INS+Kurusura+Submarine+Museum+Visakhapatnam",
        safetyTip: "Watch your head inside the submarine; corridors and hatches are narrow.",
        image: "submarine.jpg"
      },
      {
        name: "Yarada Beach",
        description: "A pristine, secluded beach flanked by hills on three sides, famous for its golden sands and calm vibe.",
        fee: "Free (Village entry fee ₹20)",
        hours: "Sunrise - Sunset",
        rating: 4.6,
        googleMapsLink: "https://maps.google.com/?q=Yarada+Beach+Visakhapatnam",
        safetyTip: "Strong undercurrents make Yarada extremely dangerous for swimming. Do not enter deep water.",
        image: "yarada.jpg"
      },
      {
        name: "Araku Valley (Day Trip)",
        description: "A scenic hill station near Vizag, famous for coffee plantations, waterfalls, misty valleys, and tribal museums.",
        fee: "Free (Museum entry is ₹40)",
        hours: "Open all day",
        rating: 4.7,
        googleMapsLink: "https://maps.google.com/?q=Araku+Valley+Visakhapatnam",
        safetyTip: "The ghat roads have sharp hairpin bends. Avoid driving late at night or during heavy fog.",
        image: "araku.jpg"
      }
    ],
    requirements: [
      "Carry sunscreen, hats, and light cotton apparel for the beaches.",
      "Prior permit or booking is required if planning to stay overnight in Araku Valley forest lodges."
    ],
    safetyTips: [
      "Strictly check tide warning flags on RK Beach and Rushikonda Beach before stepping near the water.",
      "Hire certified cabs for Araku valley trips; mountain driving requires local experience.",
      "Emergency Contacts: Police (100), Coastal Security Helpline (1093)."
    ],
    nearby: {
      hotels: [
        { name: "Novotel Varun Beach", rating: 4.8, price: "₹11,500/night", location: "Beach Road" },
        { name: "The Gateway Hotel", rating: 4.5, price: "₹7,200/night", location: "Marine Drive" },
        { name: "Dolphin Hotel", rating: 4.2, price: "₹4,000/night", location: "Daba Gardens" }
      ],
      restaurants: [
        { name: "Sea Inn (Raju Gari Dhaba)", rating: 4.4, cuisine: "Andhra Seafood", price: "₹600 for two" },
        { name: "The Eatery", rating: 4.2, cuisine: "Continental", price: "₹1,200 for two" },
        { name: "Dharani Restaurant", rating: 4.3, cuisine: "Pure Veg South Indian", price: "₹350 for two" }
      ],
      hospitals: [
        { name: "Seven Hills Hospital", contact: "0891-2708090", distance: "3.5 km" },
        { name: "Care Hospitals", contact: "0891-3041414", distance: "5.0 km" }
      ],
      atms: [
        { name: "Andhra Bank ATM", location: "RK Beach Promenade" },
        { name: "ICICI Bank ATM", location: "Kailasagiri Entrance" }
      ],
      parking: [
        { name: "RK Beach Parking Yard", rates: "₹20/hr", capacity: "300 cars" },
        { name: "Araku Viewpoint Parking", rates: "₹40/day", capacity: "80 cars" }
      ]
    }
  },
  mumbai: {
    id: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    coordinates: { lat: 18.921984, lng: 72.834654 },
    hasAirport: true,
    description: "The City of Dreams, a vibrant financial capital famous for colonial architecture, Bollywood, and the Arabian Sea.",
    recommendedDays: "3-4 Days",
    bestTimeToVisit: "November to February",
    attractions: [
      {
        name: "Gateway of India",
        description: "A grand basalt arch built in 1924 overlooking the Arabian Sea, standing as Mumbai's most recognizable landmark.",
        fee: "Free",
        hours: "Open 24 Hours",
        rating: 4.7,
        googleMapsLink: "https://maps.google.com/?q=Gateway+of+India+Mumbai",
        safetyTip: "Highly crowded. Watch out for pickpockets and ignore unlicensed photographers.",
        image: "gateway.jpg"
      },
      {
        name: "Elephanta Caves",
        description: "UNESCO World Heritage Site on Elephanta Island, housing ancient rock-cut cave temples dedicated to Lord Shiva.",
        fee: "₹40 (Indians), ₹600 (Foreigners) + Ferry ride ₹200",
        hours: "9:00 AM - 5:30 PM (Closed Mondays)",
        rating: 4.6,
        googleMapsLink: "https://maps.google.com/?q=Elephanta+Caves+Mumbai",
        safetyTip: "Beware of wild monkeys on the island. Keep food packets concealed in your bag.",
        image: "elephanta.jpg"
      },
      {
        name: "Marine Drive",
        description: "A 3.6 km long arc-shaped promenade along the Netaji Subhash Chandra Bose Road, facing the Back Bay.",
        fee: "Free",
        hours: "Open 24 Hours",
        rating: 4.8,
        googleMapsLink: "https://maps.google.com/?q=Marine+Drive+Mumbai",
        safetyTip: "Avoid sitting too close to the concrete tetrapods during high tide and heavy monsoons.",
        image: "marine_drive.jpg"
      }
    ],
    requirements: [
      "Carry umbrella/rainwear if visiting during the monsoon (June - September).",
      "Ferry tickets to Elephanta caves must be purchased at the Gateway of India ticket booth."
    ],
    safetyTips: [
      "Use Mumbai's local trains outside peak hours (8 AM - 11 AM & 5 PM - 8:30 PM) to avoid extreme crowds.",
      "Only take metered black-and-yellow taxis or auto-rickshaws, or app-based rides.",
      "Emergency Contacts: Police (100), Disaster Management (1916)."
    ],
    nearby: {
      hotels: [
        { name: "The Taj Mahal Palace", rating: 4.9, price: "₹28,000/night", location: "Colaba" },
        { name: "Trident Nariman Point", rating: 4.7, price: "₹12,500/night", location: "Nariman Point" },
        { name: "Sahara Star", rating: 4.4, price: "₹9,000/night", location: "Vile Parle" }
      ],
      restaurants: [
        { name: "Leopold Cafe", rating: 4.2, cuisine: "Multi-cuisine / Beer", price: "₹1,000 for two" },
        { name: "Bademiya", rating: 4.0, cuisine: "Kebabs", price: "₹800 for two" },
        { name: "Britannia & Co. Restaurant", rating: 4.4, cuisine: "Parsi", price: "₹1,200 for two" }
      ],
      hospitals: [
        { name: "Bombay Hospital", contact: "022-22067676", distance: "2.1 km" },
        { name: "Jaslok Hospital", contact: "022-66512000", distance: "6.3 km" }
      ],
      atms: [
        { name: "HDFC ATM", location: "Colaba Causeway near Gateway" },
        { name: "SBI ATM", location: "Churchgate Station Terminal" }
      ],
      parking: [
        { name: "Nariman Point Multi-level Parking", rates: "₹40/hr", capacity: "400 cars" },
        { name: "Gateway Pay & Park", rates: "₹50/hr", capacity: "150 cars" }
      ]
    }
  },
  delhi: {
    id: "delhi",
    name: "Delhi",
    state: "NCR",
    coordinates: { lat: 28.613939, lng: 77.209021 },
    hasAirport: true,
    description: "The Heart of India, where historic Mughal monuments stand shoulder-to-shoulder with wide, tree-lined imperial avenues.",
    recommendedDays: "3-4 Days",
    bestTimeToVisit: "October to March",
    attractions: [
      {
        name: "Red Fort (Lal Qila)",
        description: "A massive red sandstone fortress built by Emperor Shah Jahan, representing the pinnacle of Mughal architecture.",
        fee: "₹50 (Indians), ₹600 (Foreigners)",
        hours: "7:00 AM - 5:30 PM (Closed Mondays)",
        rating: 4.6,
        googleMapsLink: "https://maps.google.com/?q=Red+Fort+Delhi",
        safetyTip: "Security checks are thorough. Do not carry large bags or prohibited items like tobacco/matches.",
        image: "red_fort.jpg"
      },
      {
        name: "Qutub Minar",
        description: "A 73-meter tall minaret and victory tower built in 1193, surrounded by several ancient ruins and an iron pillar.",
        fee: "₹40 (Indians), ₹600 (Foreigners)",
        hours: "7:00 AM - 8:00 PM",
        rating: 4.7,
        googleMapsLink: "https://maps.google.com/?q=Qutub+Minar+Delhi",
        safetyTip: "The site is expansive. Sunscreen and hats are recommended as there is minimal shade.",
        image: "qutub.jpg"
      },
      {
        name: "India Gate & Kartavya Path",
        description: "A majestic war memorial arch dedicated to soldiers of the British Indian Army, beautifully illuminated in the evening.",
        fee: "Free",
        hours: "Open 24 Hours",
        rating: 4.8,
        googleMapsLink: "https://maps.google.com/?q=India+Gate+Delhi",
        safetyTip: "Cross the roads only using pedestrian underpasses; traffic around the circle is extremely fast.",
        image: "india_gate.jpg"
      }
    ],
    requirements: [
      "Carry physical identity cards; security around government buildings is high.",
      "Pre-book monument tickets via the ASI website (Archeological Survey of India) to skip massive queues."
    ],
    safetyTips: [
      "Avoid walking alone in isolated areas late at night. Use the Delhi Metro, which is safe, fast, and air-conditioned.",
      "Verify travel agent credentials. Ignore individuals claiming a monument is 'closed' to redirect you to shops.",
      "Emergency Contacts: Police (112 / 100), Women Helpline (1091)."
    ],
    nearby: {
      hotels: [
        { name: "The Leela Palace Delhi", rating: 4.9, price: "₹24,000/night", location: "Chanakyapuri" },
        { name: "Taj Mahal Hotel", rating: 4.8, price: "₹18,500/night", location: "Mansingh Road" },
        { name: "Connaught Royale", rating: 4.2, price: "₹5,800/night", location: "Connaught Place" }
      ],
      restaurants: [
        { name: "Karim's", rating: 4.1, cuisine: "Mughlai Non-Veg", price: "₹900 for two" },
        { name: "Bukhara", rating: 4.8, cuisine: "North-West Frontier", price: "₹6,000 for two" },
        { name: "Saravana Bhavan", rating: 4.4, cuisine: "South Indian Veg", price: "₹400 for two" }
      ],
      hospitals: [
        { name: "AIIMS Delhi", contact: "011-26588500", distance: "6.2 km" },
        { name: "Ram Manohar Lohia Hospital", contact: "011-23365525", distance: "2.8 km" }
      ],
      atms: [
        { name: "PNB ATM", location: "Red Fort Entrance Complex" },
        { name: "Canara Bank ATM", location: "Janpath Subway" }
      ],
      parking: [
        { name: "Palika Underground Parking", rates: "₹20/hr", capacity: "1000 cars" },
        { name: "India Gate Smart Parking", rates: "₹30/hr", capacity: "300 cars" }
      ]
    }
  },
  jaipur: {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    coordinates: { lat: 26.912434, lng: 75.787271 },
    hasAirport: true,
    description: "The Pink City, gateway to India's most flamboyant state, showcasing magnificent hill forts, royal palaces, and vibrant bazaars.",
    recommendedDays: "2-3 Days",
    bestTimeToVisit: "November to March",
    attractions: [
      {
        name: "Hawa Mahal (Palace of Winds)",
        description: "A unique five-story pink sandstone palace with 953 small casements (jharokhas) built for royal ladies to view city life.",
        fee: "₹50 (Indians), ₹200 (Foreigners)",
        hours: "9:00 AM - 5:00 PM",
        rating: 4.5,
        googleMapsLink: "https://maps.google.com/?q=Hawa+Mahal+Jaipur",
        safetyTip: "Mind the steep, narrow ramps inside the building instead of traditional stairs.",
        image: "hawa_mahal.jpg"
      },
      {
        name: "Amer Fort",
        description: "A stunning hilltop fort with artistic Hindu style elements, overlooking Maota Lake, famous for its Sheesh Mahal (Mirror Palace).",
        fee: "₹100 (Indians), ₹500 (Foreigners)",
        hours: "8:00 AM - 5:30 PM, 6:30 PM - 9:15 PM",
        rating: 4.8,
        googleMapsLink: "https://maps.google.com/?q=Amer+Fort+Jaipur",
        safetyTip: "If choosing an elephant ride or jeep ride up, deal only with authorized counters.",
        image: "amer_fort.jpg"
      },
      {
        name: "City Palace",
        description: "The seat of the Maharaja of Jaipur, featuring a grand blend of Rajasthani and Mughal architecture and royal museums.",
        fee: "₹300 (Indians), ₹700 (Foreigners)",
        hours: "9:30 AM - 5:00 PM",
        rating: 4.6,
        googleMapsLink: "https://maps.google.com/?q=City+Palace+Jaipur",
        safetyTip: "Some inner chambers (like the Chandra Mahal) require a premium ticket. Plan what you want to see ahead.",
        image: "city_palace.jpg"
      }
    ],
    requirements: [
      "A Composite Ticket (valid for 2 days) is available at Amer Fort or Hawa Mahal and is cheaper than individual tickets.",
      "Hire guides who wear official ID cards issued by the Rajasthan Tourism Department."
    ],
    safetyTips: [
      "Expect persistent vendors in the bazaars. Politely decline if not interested, or bargain around 50% of the initial price.",
      "Protect your cameras and glasses from monkeys near temples like Galta Ji (Monkey Temple).",
      "Emergency Contacts: Police (100), Tourist Police Station (0141-2207928)."
    ],
    nearby: {
      hotels: [
        { name: "Rambagh Palace", rating: 4.9, price: "₹40,000/night", location: "Bhawani Singh Road" },
        { name: "ITC Rajputana", rating: 4.7, price: "₹11,000/night", location: "Gopalbari" },
        { name: "Umaid Bhawan Hotel", rating: 4.3, price: "₹4,500/night", location: "Bani Park" }
      ],
      restaurants: [
        { name: "LMB (Laxmi Mishthan Bhandar)", rating: 4.2, cuisine: "Rajasthani Thali", price: "₹900 for two" },
        { name: "Chokhi Dhani", rating: 4.6, cuisine: "Traditional Rajasthani", price: "₹1,800 for two" },
        { name: "Baradari Restaurant", rating: 4.5, cuisine: "Contemporary Fusion", price: "₹2,500 for two" }
      ],
      hospitals: [
        { name: "SMS Hospital", contact: "0141-2560291", distance: "2.5 km" },
        { name: "Fortis Escorts Hospital", contact: "0141-2549999", distance: "7.0 km" }
      ],
      atms: [
        { name: "SBI ATM", location: "Outside Hawa Mahal entrance" },
        { name: "BOB ATM", location: "Badi Chopar Circle" }
      ],
      parking: [
        { name: "Jantar Mantar Public Parking", rates: "₹30/hr", capacity: "120 cars" },
        { name: "Amer Fort Jeep Stand Parking", rates: "₹50/day", capacity: "200 cars" }
      ]
    }
  },
  bangalore: {
    id: "bangalore",
    name: "Bengaluru",
    state: "Karnataka",
    coordinates: { lat: 12.971599, lng: 77.594563 },
    hasAirport: true,
    description: "The Silicon Valley of India, known for its pleasant year-round weather, lush parks, craft microbreweries, and technology campuses.",
    recommendedDays: "2-3 Days",
    bestTimeToVisit: "September to February",
    attractions: [
      {
        name: "Lalbagh Botanical Garden",
        description: "A historic 240-acre botanical garden housing a famous 19th-century glass house modeled on London's Crystal Palace.",
        fee: "₹25",
        hours: "6:00 AM - 7:00 PM",
        rating: 4.5,
        googleMapsLink: "https://maps.google.com/?q=Lalbagh+Botanical+Garden+Bengaluru",
        safetyTip: "Do not litter or pick flowers; plastic disposal inside the garden is heavily fined.",
        image: "lalbagh.jpg"
      },
      {
        name: "Bangalore Palace",
        description: "A royal palace inspired by Windsor Castle, showcasing grand Tudor architecture, wood carvings, and historical photos.",
        fee: "₹230 (Indians), ₹460 (Foreigners)",
        hours: "10:00 AM - 5:30 PM",
        rating: 4.4,
        googleMapsLink: "https://maps.google.com/?q=Bangalore+Palace+Bengaluru",
        safetyTip: "Photography requires a separate permit fee inside the palace grounds.",
        image: "bangalore_palace.jpg"
      },
      {
        name: "Visvesvaraya Industrial & Technological Museum",
        description: "An interactive science museum featuring dinosaur exhibits, space galleries, and engaging physics experiments.",
        fee: "₹85",
        hours: "10:00 AM - 6:00 PM",
        rating: 4.6,
        googleMapsLink: "https://maps.google.com/?q=Visvesvaraya+Industrial+Museum+Bengaluru",
        safetyTip: "Gets very busy with school tours. Keep an eye on small children near interactive exhibits.",
        image: "vitm.jpg"
      }
    ],
    requirements: [
      "Carry light cardigans or jackets, as evenings can get quite cool even in summer.",
      "Prepare for heavy traffic when planning travel times between attractions."
    ],
    safetyTips: [
      "Always travel via Namma Metro to beat city traffic whenever possible.",
      "Verify the route with drivers or use app-based aggregators for auto rides to avoid high fare negotiations.",
      "Emergency Contacts: Police (100/112), Ambulance (108)."
    ],
    nearby: {
      hotels: [
        { name: "The Leela Palace Bengaluru", rating: 4.9, price: "₹22,500/night", location: "HAL Old Airport Road" },
        { name: "ITC Gardenia", rating: 4.8, price: "₹17,000/night", location: "Residency Road" },
        { name: "Radisson Blu Atria", rating: 4.3, price: "₹7,500/night", location: "Palace Road" }
      ],
      restaurants: [
        { name: "MTR (Mavalli Tiffin Room)", rating: 4.5, cuisine: "South Indian Breakfast", price: "₹350 for two" },
        { name: "Toit Brewpub", rating: 4.6, cuisine: "Microbrewery / Pizza", price: "₹2,000 for two" },
        { name: "Koshy's", rating: 4.1, cuisine: "British-era Cafe / Snacks", price: "₹750 for two" }
      ],
      hospitals: [
        { name: "Manipal Hospital", contact: "080-25024444", distance: "4.8 km" },
        { name: "St. John's Medical College Hospital", contact: "080-22065000", distance: "5.5 km" }
      ],
      atms: [
        { name: "SBI ATM", location: "Lalbagh West Gate Entrance" },
        { name: "Canara Bank ATM", location: "Kubbom Park Subway" }
      ],
      parking: [
        { name: "UB City Multi-level Parking", rates: "₹50/hr", capacity: "600 cars" },
        { name: "Lalbagh Parking Yard", rates: "₹30/day", capacity: "150 cars" }
      ]
    }
  },
  kochi: {
    id: "kochi",
    name: "Kochi (Cochin)",
    state: "Kerala",
    coordinates: { lat: 9.931233, lng: 76.267304 },
    hasAirport: true,
    description: "The Queen of the Arabian Sea, a historic spice-trading port reflecting a unique mix of Portuguese, Dutch, British, and local heritage.",
    recommendedDays: "2-3 Days",
    bestTimeToVisit: "October to February",
    attractions: [
      {
        name: "Fort Kochi & Chinese Fishing Nets",
        description: "A seaside area showcasing colonial-era lanes, murals, and giant cantilevered Chinese fishing nets operated by fishermen.",
        fee: "Free",
        hours: "Best visited during Sunrise or Sunset",
        rating: 4.5,
        googleMapsLink: "https://maps.google.com/?q=Chinese+Fishing+Nets+Fort+Kochi",
        safetyTip: "Watch your step on the shoreline boulders. Keep a distance from fishing lines.",
        image: "fort_kochi.jpg"
      },
      {
        name: "Mattancherry Palace (Dutch Palace)",
        description: "A Portuguese-built palace gifted to the Kochi king, featuring stunning murals depicting Hindu epics and royal portraits.",
        fee: "₹5 (Indians & Foreigners)",
        hours: "9:00 AM - 5:00 PM (Closed Fridays)",
        rating: 4.3,
        googleMapsLink: "https://maps.google.com/?q=Mattancherry+Palace+Kochi",
        safetyTip: "Photography is strictly prohibited inside the mural galleries.",
        image: "dutch_palace.jpg"
      },
      {
        name: "Kerala Kathakali Centre",
        description: "A traditional theater where visitors can watch the intense makeup application and live Kathakali dance-drama performances.",
        fee: "₹300 - ₹400",
        hours: "Makeup demo: 5:00 PM, Show: 6:00 PM - 7:00 PM",
        rating: 4.7,
        googleMapsLink: "https://maps.google.com/?q=Kerala+Kathakali+Centre+Fort+Kochi",
        safetyTip: "Arrive 30 minutes early to secure a good seat close to the stage.",
        image: "kathakali.jpg"
      }
    ],
    requirements: [
      "Footwear must be removed before entering the inner sections of traditional properties and temples.",
      "Use the Kochi Water Metro for an affordable and beautiful backwater boat experience."
    ],
    safetyTips: [
      "Stay hydrated and wear cotton clothes; humidity is high year-round.",
      "Avoid swimming in the Fort Kochi beach area due to rapid shipping channel currents.",
      "Emergency Contacts: Police (100), Tourist Police (0484-2215055)."
    ],
    nearby: {
      hotels: [
        { name: "Brunton Boatyard", rating: 4.8, price: "₹18,000/night", location: "Fort Kochi" },
        { name: "Grand Hyatt Bolgatty", rating: 4.9, price: "₹15,500/night", location: "Bolgatty Island" },
        { name: "Casino Hotel", rating: 4.3, price: "₹6,000/night", location: "Willingdon Island" }
      ],
      restaurants: [
        { name: "Kashi Art Cafe", rating: 4.4, cuisine: "European Cafe / Cakes", price: "₹600 for two" },
        { name: "Oceanos Restaurant", rating: 4.5, cuisine: "Kerala Seafood", price: "₹850 for two" },
        { name: "Paragon Restaurant", rating: 4.3, cuisine: "Malabar Cuisine", price: "₹600 for two" }
      ],
      hospitals: [
        { name: "Aster Medcity", contact: "0484-6699999", distance: "8.5 km" },
        { name: "Lakeshore Hospital", contact: "0484-2701032", distance: "7.0 km" }
      ],
      atms: [
        { name: "Federal Bank ATM", location: "Fort Kochi Bus Stand" },
        { name: "SBI ATM", location: "Mattancherry Palace Compound" }
      ],
      parking: [
        { name: "Fort Kochi Beach Parking Lot", rates: "₹20/hr", capacity: "100 cars" },
        { name: "Bolgatty Palace Parking", rates: "₹30/day", capacity: "150 cars" }
      ]
    }
  }
};

module.exports = citiesData;
