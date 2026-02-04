const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database with 20 products...');

  const products = [
    // Electronics
    {
      name: 'Wireless Headphones Pro',
      description: 'Premium noise-canceling headphones with 30-hour battery life',
      price: 199.99,
      stock: 45,
      category: 'Electronics',
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
    },
    {
      name: 'Smart Watch Ultra',
      description: 'Advanced fitness tracking with heart rate monitor and GPS',
      price: 349.99,
      stock: 32,
      category: 'Electronics',
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'
    },
    {
      name: 'Portable Bluetooth Speaker',
      description: 'Waterproof speaker with 360° sound and 20-hour playtime',
      price: 89.99,
      stock: 67,
      category: 'Electronics',
      imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500'
    },
    {
      name: 'Wireless Gaming Mouse',
      description: 'High-precision RGB gaming mouse with programmable buttons',
      price: 79.99,
      stock: 8,
      category: 'Electronics',
      imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500'
    },

    // Clothing
    {
      name: 'Classic Denim Jacket',
      description: 'Vintage-style denim jacket perfect for any season',
      price: 89.99,
      stock: 28,
      category: 'Clothing',
      imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500'
    },
    {
      name: 'Premium Running Shoes',
      description: 'Lightweight athletic shoes with superior cushioning',
      price: 129.99,
      stock: 5,
      category: 'Clothing',
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'
    },
    {
      name: 'Cozy Knit Sweater',
      description: 'Soft wool blend sweater for ultimate comfort',
      price: 69.99,
      stock: 41,
      category: 'Clothing',
      imageUrl: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500'
    },
    {
      name: 'Designer Sunglasses',
      description: 'UV-protected polarized lenses with metal frame',
      price: 159.99,
      stock: 19,
      category: 'Clothing',
      imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500'
    },

    // Home & Garden
    {
      name: 'Aromatherapy Diffuser',
      description: 'Ultrasonic essential oil diffuser with LED lights',
      price: 39.99,
      stock: 53,
      category: 'Home & Garden',
      imageUrl: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500'
    },
    {
      name: 'Ceramic Plant Pot Set',
      description: 'Set of 3 modern ceramic pots with drainage holes',
      price: 34.99,
      stock: 7,
      category: 'Home & Garden',
      imageUrl: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500'
    },
    {
      name: 'Luxury Throw Blanket',
      description: 'Ultra-soft fleece blanket for couch or bed',
      price: 49.99,
      stock: 36,
      category: 'Home & Garden',
      imageUrl: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500'
    },
    {
      name: 'LED String Lights',
      description: 'Warm white fairy lights for indoor/outdoor decoration',
      price: 24.99,
      stock: 92,
      category: 'Home & Garden',
      imageUrl: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500'
    },

    // Sports
    {
      name: 'Yoga Mat Premium',
      description: 'Non-slip exercise mat with carrying strap',
      price: 44.99,
      stock: 61,
      category: 'Sports',
      imageUrl: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500'
    },
    {
      name: 'Adjustable Dumbbells',
      description: 'Space-saving dumbbells with quick weight adjustment',
      price: 199.99,
      stock: 15,
      category: 'Sports',
      imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500'
    },
    {
      name: 'Resistance Bands Set',
      description: 'Set of 5 resistance bands for full-body workout',
      price: 29.99,
      stock: 74,
      category: 'Sports',
      imageUrl: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500'
    },
    {
      name: 'Water Bottle Insulated',
      description: 'Stainless steel bottle keeps drinks cold for 24 hours',
      price: 34.99,
      stock: 3,
      category: 'Sports',
      imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500'
    },

    // Books
    {
      name: 'The Art of Programming',
      description: 'Comprehensive guide to modern software development',
      price: 49.99,
      stock: 27,
      category: 'Books',
      imageUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500'
    },
    {
      name: 'Mindfulness Journal',
      description: 'Guided journal for daily reflection and gratitude',
      price: 19.99,
      stock: 88,
      category: 'Books',
      imageUrl: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=500'
    },
    {
      name: 'Coffee Table Photography Book',
      description: 'Stunning collection of landscape photography',
      price: 59.99,
      stock: 12,
      category: 'Books',
      imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500'
    },
    {
      name: 'Cookbook: Healthy Meals',
      description: '100+ nutritious recipes for busy lifestyles',
      price: 29.99,
      stock: 9,
      category: 'Books',
      imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500'
    }
  ];

  for (const product of products) {
    await prisma.product.create({
      data: product
    });
    console.log(`✅ Created: ${product.name}`);
  }

  console.log(`\n🎉 Successfully seeded ${products.length} products!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
