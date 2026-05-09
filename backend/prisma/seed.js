import { PrismaClient } from "@prisma/client";
import { BookingStatus } from "@prisma/client";

const prisma = new PrismaClient();

// Truncate all data first
async function truncateDatabase(prisma) {
  await prisma.booking.deleteMany({});
  await prisma.service.deleteMany({});
  await prisma.blogPost.deleteMany({});
  await prisma.category.deleteMany({});
  console.log("Database truncated");
}

const categories = [
  { name: "Hair Cut", slug: "hair-cut" },
  { name: "Hair Spa", slug: "hair-spa" },
  { name: "Hair Color", slug: "hair-color" },
  { name: "Beard Trim", slug: "beard-trim" },
  { name: "Makeup", slug: "makeup" },
  { name: "Nails", slug: "nails" },
  { name: "Threading", slug: "threading" },
  { name: "Facial", slug: "facial" },
];

const services = [
  // From mockData - Hair Cut services
  {
    name: "Glow & Glam Studio",
    price: 499,
    originalPrice: 699,
    rating: 4.9,
    reviewCount: 256,
    location: "Maryland City, MD, USA",
    distanceKm: 4.5,
    imageUrl:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=80",
    category: "Hair Cut",
  },
  {
    name: "The Velvet Touch",
    price: 569,
    originalPrice: 699,
    rating: 4.7,
    reviewCount: 198,
    location: "New Jersey, USA",
    distanceKm: 3.9,
    imageUrl:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
    category: "Hair Spa",
  },
  {
    name: "Aura Luxe Salon",
    price: 399,
    originalPrice: 699,
    rating: 4.5,
    reviewCount: 312,
    location: "California, USA",
    distanceKm: 5.1,
    imageUrl:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80",
    category: "Hair Cut",
  },
  // Additional services from mockData
  {
    name: "Opal Beauty Lounge",
    price: 749,
    originalPrice: 899,
    rating: 4.8,
    reviewCount: 210,
    location: "Maryland, USA",
    distanceKm: 4.2,
    imageUrl:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
    category: "Makeup",
  },
  {
    name: "The Glam Society",
    price: 459,
    originalPrice: 699,
    rating: 4.2,
    reviewCount: 154,
    location: "Texas, USA",
    distanceKm: 6.2,
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
    category: "Nails",
  },
  {
    name: "Crown & Curl",
    price: 699,
    originalPrice: 899,
    rating: 4.9,
    reviewCount: 280,
    location: "Texas, USA",
    distanceKm: 3.7,
    imageUrl:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
    category: "Hair Cut",
  },
  {
    name: "Elan Beauty Bar",
    price: 499,
    originalPrice: 699,
    rating: 4.6,
    reviewCount: 110,
    location: "New Jersey, USA",
    distanceKm: 5.9,
    imageUrl:
      "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=900&q=80",
    category: "Hair Color",
  },
  {
    name: "The Polished Room",
    price: 569,
    originalPrice: 699,
    rating: 4.5,
    reviewCount: 142,
    location: "Alabama, USA",
    distanceKm: 6.4,
    imageUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    category: "Hair Color",
  },
  {
    name: "Noir Luxury Salon",
    price: 399,
    originalPrice: 699,
    rating: 4.2,
    reviewCount: 96,
    location: "Washington, DC, USA",
    distanceKm: 2.5,
    imageUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
    category: "Hair Color",
  },
  {
    name: "Blush & Gold Studio",
    price: 399,
    originalPrice: 699,
    rating: 4.0,
    reviewCount: 70,
    location: "Montana, USA",
    distanceKm: 7.1,
    imageUrl:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
    category: "Hair Color",
  },
  {
    name: "Allure Unisex Studio",
    price: 419,
    originalPrice: 699,
    rating: 4.3,
    reviewCount: 88,
    location: "Virginia, USA",
    distanceKm: 4.1,
    imageUrl:
      "https://images.unsplash.com/photo-1519415943484-e0ac3f723351?auto=format&fit=crop&w=900&q=80",
    category: "Hair Cut",
  },
  // Additional diverse services (11 - 19)
  {
    name: "Radiant Skin Studio",
    price: 349,
    originalPrice: 499,
    rating: 4.7,
    reviewCount: 143,
    location: "Boston, MA, USA",
    distanceKm: 3.2,
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
    category: "Facial",
  },
  {
    name: "Perfect Threads",
    price: 149,
    originalPrice: 249,
    rating: 4.8,
    reviewCount: 201,
    location: "Chicago, IL, USA",
    distanceKm: 2.8,
    imageUrl:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
    category: "Threading",
  },
  {
    name: "Luxe Nails & Spa",
    price: 529,
    originalPrice: 699,
    rating: 4.6,
    reviewCount: 178,
    location: "Los Angeles, CA, USA",
    distanceKm: 4.9,
    imageUrl:
      "https://images.unsplash.com/photo-1519415943484-e0ac3f723351?auto=format&fit=crop&w=900&q=80",
    category: "Nails",
  },
  {
    name: "Beard & Brow House",
    price: 279,
    originalPrice: 399,
    rating: 4.4,
    reviewCount: 95,
    location: "Denver, CO, USA",
    distanceKm: 5.5,
    imageUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
    category: "Beard Trim",
  },
  {
    name: "Glam Up Makeup Studio",
    price: 799,
    originalPrice: 999,
    rating: 4.9,
    reviewCount: 267,
    location: "Miami, FL, USA",
    distanceKm: 3.4,
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
    category: "Makeup",
  },
  {
    name: "Hair Revival Center",
    price: 449,
    originalPrice: 599,
    rating: 4.3,
    reviewCount: 112,
    location: "Seattle, WA, USA",
    distanceKm: 6.1,
    imageUrl:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
    category: "Hair Spa",
  },
  {
    name: "Premium Coloring House",
    price: 599,
    originalPrice: 799,
    rating: 4.7,
    reviewCount: 156,
    location: "Phoenix, AZ, USA",
    distanceKm: 4.3,
    imageUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    category: "Hair Color",
  },
  {
    name: "Classic Cut Barbershop",
    price: 299,
    originalPrice: 399,
    rating: 4.5,
    reviewCount: 189,
    location: "Philadelphia, PA, USA",
    distanceKm: 5.7,
    imageUrl:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=80",
    category: "Hair Cut",
  },
  {
    name: "Spa Wellness Retreat",
    price: 649,
    originalPrice: 899,
    rating: 4.8,
    reviewCount: 234,
    location: "Orlando, FL, USA",
    distanceKm: 5.2,
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
    category: "Hair Spa",
  },
];

const blogPosts = [
  {
    title: "How to Create a Professional Service Profile That Attracts Clients",
    excerpt:
      "Learn what information, images, and details make your profile stand out and build instant trust.",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
    author: "Team",
    publishedAt: new Date("2026-01-01"),
  },
  {
    title: "5 Ways to Increase Bookings Without Increasing Marketing Spend",
    excerpt:
      "Simple and practical strategies that help service providers boost bookings using smarter tools.",
    imageUrl:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=900&q=80",
    author: "Admin",
    publishedAt: new Date("2025-08-09"),
  },
  {
    title: "How a Local Service Provider Increased Revenue by 40%",
    excerpt:
      "A real-world success story showing how digital tools improved engagement and performance.",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
    author: "Christopher Daniel",
    publishedAt: new Date("2025-08-08"),
  },
];

const bookings = [
  {
    customerName: "John Smith",
    email: "john@example.com",
    phone: "555-0101",
    date: new Date("2026-05-15T10:00:00"),
    timeSlot: "10:00 AM",
    status: "Completed",
    totalPrice: 499,
    notes: "Great service, very satisfied!",
    serviceIndex: 0,
  },
  {
    customerName: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "555-0102",
    date: new Date("2026-05-20T14:30:00"),
    timeSlot: "2:30 PM",
    status: "Completed",
    totalPrice: 569,
    notes: "Excellent hair spa treatment",
    serviceIndex: 1,
  },
  {
    customerName: "Michael Brown",
    email: "michael@example.com",
    phone: "555-0103",
    date: new Date("2026-06-10T09:00:00"),
    timeSlot: "9:00 AM",
    status: "Pending",
    totalPrice: 399,
    notes: "Upcoming appointment",
    serviceIndex: 2,
  },
  {
    customerName: "Emma Davis",
    email: "emma@example.com",
    phone: "555-0104",
    date: new Date("2026-05-05T16:00:00"),
    timeSlot: "4:00 PM",
    status: "Canceled",
    totalPrice: 749,
    notes: "Customer requested cancellation",
    serviceIndex: 3,
  },
  {
    customerName: "Robert Wilson",
    email: "robert@example.com",
    phone: "555-0105",
    date: new Date("2026-05-12T11:30:00"),
    timeSlot: "11:30 AM",
    status: "Completed",
    totalPrice: 459,
    notes: "Professional nails service",
    serviceIndex: 4,
  },
  {
    customerName: "Lisa Anderson",
    email: "lisa@example.com",
    phone: "555-0106",
    date: new Date("2026-06-05T15:00:00"),
    timeSlot: "3:00 PM",
    status: "Pending",
    totalPrice: 699,
    notes: "Hair styling appointment",
    serviceIndex: 5,
  },
  {
    customerName: "David Martinez",
    email: "david@example.com",
    phone: "555-0107",
    date: new Date("2026-04-28T13:00:00"),
    timeSlot: "1:00 PM",
    status: "Canceled",
    totalPrice: 499,
    notes: "Reschedule requested",
    serviceIndex: 6,
  },
];

async function main() {
  try {
    // Truncate database first
    await truncateDatabase(prisma);

    const createdCategories = await prisma.category.createMany({
      data: categories,
      skipDuplicates: true,
    });

    const categoryMap = await prisma.category.findMany();
    const categoryLookup = new Map(
      categoryMap.map((item) => [item.name, item.id]),
    );

    for (const service of services) {
      const categoryId = categoryLookup.get(service.category);
      await prisma.service.create({
        data: {
          name: service.name,
          price: service.price,
          originalPrice: service.originalPrice,
          rating: service.rating,
          reviewCount: service.reviewCount,
          location: service.location,
          distanceKm: service.distanceKm,
          imageUrl: service.imageUrl,
          categoryId,
        },
      });
    }

    await prisma.blogPost.createMany({
      data: blogPosts,
      skipDuplicates: true,
    });

    // Get all services for booking assignment
    const allServices = await prisma.service.findMany();
    const serviceMap = new Map(
      allServices.map((service, index) => [index, service.id]),
    );

    // Create bookings
    for (const booking of bookings) {
      const serviceId = serviceMap.get(booking.serviceIndex);
      if (serviceId) {
        await prisma.booking.create({
          data: {
            customerName: booking.customerName,
            email: booking.email,
            phone: booking.phone,
            date: booking.date,
            timeSlot: booking.timeSlot,
            status: booking.status,
            totalPrice: booking.totalPrice,
            notes: booking.notes,
            serviceId,
          },
        });
      }
    }

    console.log("✅ Database seeded successfully!");
    console.log(`📦 Created ${services.length} services`);
    console.log(`📚 Created ${blogPosts.length} blog posts`);
    console.log(`📅 Created ${bookings.length} bookings`);
    console.log(`🏷️  Created ${categories.length} categories`);
  } catch (error) {
    console.error("❌ Seeding error:", error);
    throw error;
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
