import { faker } from "@faker-js/faker";

export const generateData = (n = 9) => {
  const categories = ["Image", "Vector", "Video", "Audio", "Utility", "Design"];
  const statuses = ["Published", "Draft", "Archived"];
  return Array.from({ length: n }).map((_, i) => {
    const category = faker.helpers.arrayElement(categories);
    const status = faker.helpers.arrayElement(statuses);
    const name =
      faker.company.name().replace(/\W/g, "") +
      faker.number.int({ min: 1, max: 999 });
    const price = faker.number.int({ min: 10, max: 250 });
    const logo =
      category === "Image"
        ? "🖼️"
        : category === "Vector"
        ? "✏️"
        : category === "Video"
        ? "🎬"
        : category === "Audio"
        ? "🎧"
        : "🧩";

    const createdAt = faker.date.recent({ days: 90 }).toISOString();
    const address = `${faker.location.streetAddress(
      true
    )}, ${faker.location.city()}, ${faker.location.state()}, ${faker.location.zipCode()}`;
    const avatar = `https://i.pravatar.cc/80?u=${faker.string.uuid()}`;

    const start = faker.date.recent({ days: 60 });
    const end = faker.date.soon({ days: 30, refDate: start });
    const startDate = new Date(start).toISOString().slice(0, 10);
    const endDate = new Date(end).toISOString().slice(0, 10);
    const assignTo = faker.person.fullName
      ? faker.person.fullName()
      : faker.name.findName();
    const leadProject = faker.company.name ? faker.company.name() : "Project X";
    const sampleTags = faker.helpers.arrayElements(
      ["Web Design", "User Research", "UX", "Marketing"],
      faker.number.int({ min: 0, max: 2 })
    );

    return {
      id: i + 1,
      name,
      subtitle: faker.commerce.productAdjective(),
      category,
      description: faker.commerce.productDescription(),
      status,
      price,
      logo,
      image: `https://picsum.photos/seed/${faker.string.uuid()}/800/600`,
      bestSeller: Math.random() < 0.25,
      createdAt,
      address,
      avatar,
      assignTo,
      leadProject,
      tags: sampleTags,
      startDate,
      endDate,
    };
  });
};

export const getEmojiForCategory = (category) => {
  switch (category) {
    case "Image":
      return "🖼️";
    case "Vector":
      return "✏️";
    case "Video":
      return "🎬";
    case "Audio":
      return "🎧";
    default:
      return "🧩";
  }
};

export const exportToCSV = (rows) => {
  if (!rows.length) {
    alert("No data to export");
    return;
  }
  const headers = [
    "id",
    "name",
    "subtitle",
    "category",
    "address",
    "createdAt",
    "price",
    "status",
  ];
  const csv = [headers.join(",")]
    .concat(
      rows.map((r) => headers.map((h) => `"${String(r[h] ?? "")}"`).join(","))
    )
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "apps-export.csv";
  a.click();
  URL.revokeObjectURL(url);
};
