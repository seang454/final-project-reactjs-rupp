import { faker } from "@faker-js/faker"

const categories = ["Design System", "Web App", "Mobile App", "SaaS", "Library", "Template", "Tool"]
const discussionTags = ["Design", "React", "Next.js", "Testing", "Performance", "TypeScript", "Feedback", "Showcase"]

export function generateProjects(count = 6) {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    title: faker.commerce.productName(),
    description: faker.lorem.sentences(2),
    creator: faker.person.fullName(),
    avatar: faker.image.urlLoremFlickr({ category: "people", width: 100, height: 100 }),
    category: categories[Math.floor(Math.random() * categories.length)],
    image: faker.image.urlLoremFlickr({ category: "technics", width: 400, height: 200 }),
    likes: Math.floor(Math.random() * 5000) + 500,
    views: Math.floor(Math.random() * 30000) + 5000,
    comments: Math.floor(Math.random() * 600) + 50,
    trending: Math.random() > 0.4,
  }))
}

export function generateCreators(count = 4){
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: faker.person.fullName(),
    title: faker.person.jobTitle(),
    avatar: faker.image.urlLoremFlickr({ category: "people", width: 100, height: 100 }),
    followers: Math.floor(Math.random() * 5000) + 1000,
    projects: Math.floor(Math.random() * 40) + 5,
    bio: faker.lorem.sentence(),
  }))
}

export function generateDiscussions(count = 4) {
  const timeAgoOptions = ["2 hours ago", "5 hours ago", "8 hours ago", "1 day ago", "2 days ago", "3 days ago"]

  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    title: faker.lorem.sentence().slice(0, -1) + "?",
    author: faker.person.fullName(),
    avatar: faker.image.urlLoremFlickr({ category: "people", width: 100, height: 100 }),
    replies: Math.floor(Math.random() * 150) + 10,
    likes: Math.floor(Math.random() * 400) + 50,
    timeAgo: timeAgoOptions[Math.floor(Math.random() * timeAgoOptions.length)],
    tags: discussionTags.sort(() => Math.random() - 0.5).slice(0, Math.floor(Math.random() * 3) + 1),
  }))
}
