// Static travel data — no backend, no API.
// Budget figures are per-person, per-day, in USD, for demo purposes.

export const vacationTypes = ["Beach", "City", "Culture", "Adventure", "Relaxation"];

export const destinations = [
  {
    id: "turkey",
    country: "Turkey",
    city: "Istanbul & Cappadocia",
    tagline: "Where two continents share a coastline",
    image:
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80",
    types: ["Culture", "City", "Adventure"],
    budgetTier: "mid",
    description:
      "A crossroads of empires — Ottoman domes, Byzantine mosaics, and hot-air balloons drifting over Cappadocia's stone chimneys at sunrise.",
    hotel: {
      name: "Hotel Sultania",
      area: "Sultanahmet, Istanbul",
      rating: 4.6,
      pricePerNight: 85,
    },
    attractions: [
      "Hagia Sophia",
      "Topkapi Palace",
      "Grand Bazaar",
      "Cappadocia Balloon Ride",
      "Bosphorus Ferry Crossing",
    ],
    food: ["Simit & Turkish tea", "Iskender kebab", "Baklava", "Meze spread", "Turkish coffee"],
    itinerary: [
      { day: 1, title: "Old City Arrival", plan: "Land in Istanbul, check in, sunset walk through Sultanahmet Square." },
      { day: 2, title: "Byzantine & Ottoman Istanbul", plan: "Hagia Sophia, Blue Mosque, Topkapi Palace." },
      { day: 3, title: "Bazaars & the Bosphorus", plan: "Grand Bazaar, spice market, evening Bosphorus cruise." },
      { day: 4, title: "Fly to Cappadocia", plan: "Domestic flight, cave-hotel check-in, sunset at Love Valley." },
      { day: 5, title: "Balloons at Dawn", plan: "Sunrise hot-air balloon ride, Goreme Open-Air Museum." },
      { day: 6, title: "Underground City", plan: "Derinkuyu underground city, Uçhisar Castle viewpoint." },
      { day: 7, title: "Departure", plan: "Last bazaar stop for souvenirs, transfer to airport." },
    ],
    dailyBudget: { accommodation: 40, food: 20, transport: 12, activities: 25 },
  },
  {
    id: "thailand",
    country: "Thailand",
    city: "Bangkok & Phuket",
    tagline: "Golden temples to turquoise coastline",
    image:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80",
    types: ["Beach", "Culture", "Relaxation"],
    budgetTier: "low",
    description:
      "Street-food chaos in Bangkok gives way to limestone cliffs and warm water in the south — a trip that shifts pace on purpose.",
    hotel: {
      name: "Riverside Boutique Bangkok",
      area: "Chao Phraya Riverside, Bangkok",
      rating: 4.5,
      pricePerNight: 55,
    },
    attractions: [
      "Grand Palace",
      "Wat Arun",
      "Chatuchak Weekend Market",
      "Phi Phi Islands Boat Trip",
      "Phuket Old Town",
    ],
    food: ["Pad Thai", "Tom Yum Goong", "Mango sticky rice", "Som Tam", "Street satay skewers"],
    itinerary: [
      { day: 1, title: "Arrival in Bangkok", plan: "Check in, evening street-food crawl in Chinatown." },
      { day: 2, title: "Temples & the River", plan: "Grand Palace, Wat Arun, longtail boat on Chao Phraya." },
      { day: 3, title: "Markets & Nightlife", plan: "Chatuchak Market, rooftop bar sunset." },
      { day: 4, title: "Fly South to Phuket", plan: "Domestic flight, beach check-in, sunset at Patong." },
      { day: 5, title: "Island Hopping", plan: "Speedboat to Phi Phi Islands, snorkeling, Maya Bay." },
      { day: 6, title: "Old Town & Viewpoints", plan: "Phuket Old Town, Big Buddha, Promthep Cape sunset." },
      { day: 7, title: "Departure", plan: "Morning at leisure, transfer to airport." },
    ],
    dailyBudget: { accommodation: 28, food: 12, transport: 8, activities: 18 },
  },
  {
    id: "uae",
    country: "UAE",
    city: "Dubai & Abu Dhabi",
    tagline: "Desert dunes and a skyline built to outdo itself",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    types: ["City", "Adventure", "Relaxation"],
    budgetTier: "high",
    description:
      "Record-chasing architecture, souks that still trade the old way, and a desert twenty minutes from the tallest building on Earth.",
    hotel: {
      name: "Marina View Hotel",
      area: "Dubai Marina",
      rating: 4.7,
      pricePerNight: 130,
    },
    attractions: [
      "Burj Khalifa",
      "Dubai Mall & Fountain",
      "Desert Safari & Dune Bashing",
      "Sheikh Zayed Grand Mosque",
      "Dubai Marina Walk",
    ],
    food: ["Shawarma", "Al Machboos", "Camel milk chocolate", "Emirati dates", "Karak chai"],
    itinerary: [
      { day: 1, title: "Arrival in Dubai", plan: "Check in, evening at Dubai Marina Walk." },
      { day: 2, title: "Skyline Icons", plan: "Burj Khalifa observation deck, Dubai Mall, Fountain show." },
      { day: 3, title: "Desert Adventure", plan: "Dune bashing, camel ride, Bedouin camp dinner under the stars." },
      { day: 4, title: "Old Dubai", plan: "Gold Souk, Spice Souk, abra ride across the creek." },
      { day: 5, title: "Day Trip to Abu Dhabi", plan: "Sheikh Zayed Grand Mosque, Louvre Abu Dhabi." },
      { day: 6, title: "Beach Day", plan: "JBR Beach, water sports, sunset at Kite Beach." },
      { day: 7, title: "Departure", plan: "Last-minute mall visit, transfer to airport." },
    ],
    dailyBudget: { accommodation: 65, food: 28, transport: 20, activities: 45 },
  },
  {
    id: "italy",
    country: "Italy",
    city: "Rome & Amalfi Coast",
    tagline: "Ancient ruins and cliffside towns by the sea",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
    types: ["Culture", "Relaxation", "City"],
    budgetTier: "high",
    description:
      "Two thousand years of history in Rome, then switchback roads down to pastel villages stacked above the Tyrrhenian Sea.",
    hotel: {
      name: "Palazzo Adriano",
      area: "Near the Pantheon, Rome",
      rating: 4.6,
      pricePerNight: 110,
    },
    attractions: [
      "Colosseum & Roman Forum",
      "Vatican Museums & Sistine Chapel",
      "Trevi Fountain",
      "Positano Coastal Walk",
      "Boat trip to Capri",
    ],
    food: ["Cacio e pepe", "Neapolitan pizza", "Gelato", "Limoncello", "Fresh burrata"],
    itinerary: [
      { day: 1, title: "Arrival in Rome", plan: "Check in, evening stroll to Trevi Fountain." },
      { day: 2, title: "Ancient Rome", plan: "Colosseum, Roman Forum, Palatine Hill." },
      { day: 3, title: "Vatican City", plan: "Vatican Museums, Sistine Chapel, St. Peter's Basilica." },
      { day: 4, title: "Train to the Coast", plan: "High-speed rail to Sorrento, transfer to Positano." },
      { day: 5, title: "Amalfi Coast Villages", plan: "Coastal walk, Amalfi town, limoncello tasting." },
      { day: 6, title: "Capri Day Trip", plan: "Boat to Capri, Blue Grotto, cliffside lunch." },
      { day: 7, title: "Departure", plan: "Morning espresso, transfer back to Naples for flight." },
    ],
    dailyBudget: { accommodation: 55, food: 30, transport: 18, activities: 30 },
  },
  {
    id: "japan",
    country: "Japan",
    city: "Tokyo & Kyoto",
    tagline: "Neon precision meets centuries of tradition",
    image:
      "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1200&q=80",
    types: ["City", "Culture", "Adventure"],
    budgetTier: "high",
    description:
      "Bullet trains connect a city that never idles to a former capital of temples, bamboo groves, and quiet ritual.",
    hotel: {
      name: "Sakura Stay Shinjuku",
      area: "Shinjuku, Tokyo",
      rating: 4.5,
      pricePerNight: 95,
    },
    attractions: [
      "Shibuya Crossing",
      "Senso-ji Temple",
      "Fushimi Inari Shrine",
      "Arashiyama Bamboo Grove",
      "Mount Fuji Viewpoint (Hakone)",
    ],
    food: ["Sushi omakase", "Ramen", "Takoyaki", "Matcha sweets", "Wagyu yakiniku"],
    itinerary: [
      { day: 1, title: "Arrival in Tokyo", plan: "Check in, evening at Shibuya Crossing and Shinjuku." },
      { day: 2, title: "Old & New Tokyo", plan: "Senso-ji Temple, Akihabara, teamLab digital art museum." },
      { day: 3, title: "Day Trip to Hakone", plan: "Mount Fuji viewpoints, hot spring onsen." },
      { day: 4, title: "Bullet Train to Kyoto", plan: "Shinkansen to Kyoto, evening walk through Gion." },
      { day: 5, title: "Shrines & Groves", plan: "Fushimi Inari Shrine, Arashiyama Bamboo Grove." },
      { day: 6, title: "Kyoto Craft & Tea", plan: "Kinkaku-ji Golden Pavilion, traditional tea ceremony." },
      { day: 7, title: "Departure", plan: "Return to Tokyo by rail, last-minute shopping, transfer to airport." },
    ],
    dailyBudget: { accommodation: 48, food: 22, transport: 20, activities: 28 },
  },
];

export function getDestinationById(id) {
  return destinations.find((d) => d.id === id);
}
