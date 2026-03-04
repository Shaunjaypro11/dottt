const images = import.meta.glob("../assets/images/*", {
  eager: true,
  import: "default"
}) as Record<string, string>

function getImage(name: string) {
  const path = `../assets/images/${name}`
  return images[path]
}

export const bettaProducts = [
  {
    id: 1,
    name: "HMPK Red Plakat",
    price: 1200,
    discount: "-25%",
    rating: "★ 4.8",
    location: "📍 Cavite",
    image: getImage("Red_Plakat.png"),
    badgeLeft: "₱0 INTEREST",
    badgeRight: "MEGA DISCOUNT"
  },
  {
    id: 2,
    name: "HMPK Yellow Plakat",
    price: 1100,
    discount: "-20%",
    rating: "★ 4.6",
    location: "📍 Laguna",
    image: getImage("Yellow_plakat.png"),
    badgeLeft: "FREE SHIPPING",
    badgeRight: "HOT SALE"
  }
]