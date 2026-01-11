import { faker } from "@faker-js/faker";

const icons = [
  "🎨",
  "💻",
  "📦",
  "🎯",
  "🎬",
  "✨",
  "📄",
  "📸",
  "📑",
  "🔤",
  "🎪",
  "🖼️",
];
const categories = ["Creative", "Video", "Web", "3D", "Design", "Photography", "Document", "Typography"];
const statuses = ["Open", "Install"];

export const generateApps = (count = 12) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: faker.commerce.productName(),
    description: faker.commerce.productDescription().substring(0, 60),
    icon: icons[Math.floor(Math.random() * icons.length)],
    category: categories[Math.floor(Math.random() * categories.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    isFavorite: Math.random() > 0.7,
  }));
};

export const generateNewReleases = (count = 3) => {
  return Array.from({ length: count }, (_, i) => ({
    id: `new-${i + 1}`,
    name: faker.commerce.productName(),
    description: faker.commerce.productDescription().substring(0, 40),
    icon: icons[Math.floor(Math.random() * icons.length)],
    installation: Math.floor(Math.random() * 100),
    badge: "New",
  }));
};
