import { ru } from "./ru";
import { en } from "./en";
import { kk } from "./kk";
import { destinationFacts, destinationOrder } from "../data/destinationFacts";

export const locales = { ru, en, kk };
export const localeList = [ru, en, kk];
export const defaultLocale = "ru";

// Merge language-independent facts with the translated text for the given locale.
export function getDestinations(localeCode) {
  const t = locales[localeCode] ?? locales[defaultLocale];
  return destinationOrder.map((id) => {
    const facts = destinationFacts[id];
    const text = t.destinations[id];
    return {
      id,
      image: facts.image,
      budgetTier: facts.budgetTier,
      hotel: { ...facts.hotel, ...text.hotel },
      dailyBudget: facts.dailyBudget,
      country: text.country,
      city: text.city,
      tagline: text.tagline,
      description: text.description,
      attractions: text.attractions,
      food: text.food,
      types: facts.typeKeys.map((k) => t.vacationTypes[k]),
      typeKeys: facts.typeKeys,
      itinerary: text.itinerary.map((step, i) => ({ day: i + 1, title: step.title, plan: step.plan })),
    };
  });
}

export function getDestinationById(localeCode, id) {
  return getDestinations(localeCode).find((d) => d.id === id);
}

export function getVacationTypeOptions(localeCode) {
  const t = locales[localeCode] ?? locales[defaultLocale];
  return Object.entries(t.vacationTypes).map(([key, label]) => ({ key, label }));
}

export function getBudgetOptions(localeCode) {
  const t = locales[localeCode] ?? locales[defaultLocale];
  return ["low", "mid", "high"].map((key) => ({
    key,
    label: t.ui.form.budgetLabels[key],
    hint: t.ui.form.budgetHints[key],
  }));
}
