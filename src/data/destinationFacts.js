// Language-independent facts. All text content lives in src/i18n/*.js
export const destinationOrder = ["turkey", "thailand", "uae", "italy", "japan"];

export const destinationFacts = {
  turkey: {
    id: "turkey",
    image:
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80",
    typeKeys: ["culture", "city", "adventure"],
    budgetTier: "mid",
    hotel: { rating: 4.6, pricePerNight: 85 },
    dailyBudget: { accommodation: 40, food: 20, transport: 12, activities: 25 },
    days: 7,
  },
  thailand: {
    id: "thailand",
    image:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80",
    typeKeys: ["beach", "culture", "relaxation"],
    budgetTier: "low",
    hotel: { rating: 4.5, pricePerNight: 55 },
    dailyBudget: { accommodation: 28, food: 12, transport: 8, activities: 18 },
    days: 7,
  },
  uae: {
    id: "uae",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    typeKeys: ["city", "adventure", "relaxation"],
    budgetTier: "high",
    hotel: { rating: 4.7, pricePerNight: 130 },
    dailyBudget: { accommodation: 65, food: 28, transport: 20, activities: 45 },
    days: 7,
  },
  italy: {
    id: "italy",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
    typeKeys: ["culture", "relaxation", "city"],
    budgetTier: "high",
    hotel: { rating: 4.6, pricePerNight: 110 },
    dailyBudget: { accommodation: 55, food: 30, transport: 18, activities: 30 },
    days: 7,
  },
  japan: {
    id: "japan",
    image:
      "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1200&q=80",
    typeKeys: ["city", "culture", "adventure"],
    budgetTier: "high",
    hotel: { rating: 4.5, pricePerNight: 95 },
    dailyBudget: { accommodation: 48, food: 22, transport: 20, activities: 28 },
    days: 7,
  },
};

export const vacationTypeKeys = ["beach", "city", "culture", "adventure", "relaxation"];
export const budgetTierKeys = ["low", "mid", "high"];
