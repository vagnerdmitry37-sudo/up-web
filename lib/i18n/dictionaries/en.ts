export type PluralForms = {
  one: string;
  few?: string;
  many?: string;
  other: string;
};

export const en = {
  site: {
    description: "Browse and search our products.",
    products: "Products",
    noProducts: "No products yet.",
    loadingProducts: "Loading products",
  },
  search: {
    open: "Search products",
    close: "Close search",
    label: "Search products",
    placeholder: "Search products…",
    submit: "Search",
  },
  settings: {
    open: "Open settings",
    close: "Close settings",
    theme: "Theme",
    system: "System",
    light: "Light",
    dark: "Dark",
    language: "Language",
    currency: "Currency",
  },
  product: {
    allProducts: "← All products",
    notFoundTitle: "Product not found",
    notFoundText: "This product doesn’t exist or is no longer available.",
    backToAllProducts: "Back to all products",
    bookExcursion: "Book excursion",
    bookTransfer: "Book transfer",
    itinerary: "Itinerary",
    howTransferWorks: "How your transfer works",
    aboutExcursion: "About this excursion",
    aboutTransfer: "About this transfer",
    included: "What's included",
    notIncluded: "Not included",
    meetingPoint: "Meeting point",
    meetingPoints: "Meeting points",
    mapOf: "Map: {name}",
    meetingPointMap: "Meeting point map",
    openInGoogleMaps: "Open in Google Maps",
    departure: "Departure",
    from: "From",
    to: "To",
    duration: "Duration",
    passengers: "Passengers",
    luggage: "Luggage",
    upToPassengers: { one: "Up to {count} passenger", other: "Up to {count} passengers" } as PluralForms,
    upToLuggage: "Up to {items}",
    largeSuitcases: { one: "{count} large suitcase", other: "{count} large suitcases" } as PluralForms,
    smallSuitcases: { one: "{count} small suitcase", other: "{count} small suitcases" } as PluralForms,
    and: "and",
    photos: "{name} photos",
    photoOf: "{name}, photo {index} of {total}",
    price: "Price {unit}",
    perPerson: "per person",
    perGroup: "per group",
    everyDay: "Every day",
    priceNote:
      "Free cancellation up to 24 hours before pickup. Flight delays are tracked, so your driver waits at no extra cost.",
  },
};

export type Dictionary = typeof en;
