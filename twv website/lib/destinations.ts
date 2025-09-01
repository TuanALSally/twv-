
const destinations = [
  {
    id: "sri-lanka",
    name: "Sri Lanka",
    description: "The Pearl of the Indian Ocean...",
  },
  {
    id: "bali",
    name: "Bali",
    description: "The Island of the Gods...",
  },
  {
    id: "maldives",
    name: "Maldives",
    description: "The epitome of a tropical paradise...",
  },
  {
    id: "uae",
    name: "UAE",
    description: "A futuristic marvel...",
  },
];


export function getAllDestinations() {
  return destinations;
}

export function getDestinationById(id: string) {
  return destinations.find(d => d.id === id);
}
