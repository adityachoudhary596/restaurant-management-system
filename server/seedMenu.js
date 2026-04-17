const mongoose = require('mongoose');
const MenuItem = require('./models/Menultem');
require('dotenv').config();

const menuItems = [
  // ===== INDIAN CUISINE =====
  // Starters
  {
    name: "Paneer Tikka",
    price: 249,
    category: "Indian Starters",
    description: "Grilled cottage cheese marinated in tandoori spices",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500&q=80"
  },
  {
    name: "Samosa (2 pcs)",
    price: 89,
    category: "Indian Starters",
    description: "Crispy pastries filled with spiced potatoes",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=80"
  },
  {
    name: "Aloo Tikki",
    price: 119,
    category: "Indian Starters",
    description: "Spiced potato patties served with chutneys",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500&q=80"
  },
  {
    name: "Pakora Platter",
    price: 159,
    category: "Indian Starters",
    description: "Assorted vegetable fritters with mint chutney",
    image: "https://images.unsplash.com/photo-1606850780554-b55ef18088a4?w=500&q=80"
  },
  
  // Indian Breads
  {
    name: "Butter Naan",
    price: 49,
    category: "Indian Breads",
    description: "Soft leavened bread brushed with butter",
    image: "https://images.unsplash.com/photo-1619316200827-295304331d15?w=500&q=80"
  },
  {
    name: "Garlic Naan",
    price: 59,
    category: "Indian Breads",
    description: "Naan topped with garlic and herbs",
    image: "https://images.unsplash.com/photo-1619316200987-a1c482ec3b6e?w=500&q=80"
  },
  {
    name: "Tandoori Roti",
    price: 39,
    category: "Indian Breads",
    description: "Whole wheat bread from tandoor",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80"
  },
  {
    name: "Cheese Naan",
    price: 89,
    category: "Indian Breads",
    description: "Naan stuffed with melted cheese",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80"
  },
  {
    name: "Laccha Paratha",
    price: 69,
    category: "Indian Breads",
    description: "Layered whole wheat flatbread",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500&q=80"
  },
  
  // Indian Curries
  {
    name: "Butter Chicken",
    price: 349,
    category: "Indian Curries",
    description: "Creamy tomato-based curry with tender chicken",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&q=80"
  },
  {
    name: "Dal Makhani",
    price: 229,
    category: "Indian Curries",
    description: "Slow-cooked black lentils in creamy gravy",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&q=80"
  },
  {
    name: "Palak Paneer",
    price: 269,
    category: "Indian Curries",
    description: "Cottage cheese in spinach curry",
    image: "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=500&q=80"
  },
  {
    name: "Chicken Tikka Masala",
    price: 329,
    category: "Indian Curries",
    description: "Grilled chicken in spiced tomato cream sauce",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80"
  },
  {
    name: "Paneer Butter Masala",
    price: 279,
    category: "Indian Curries",
    description: "Cottage cheese in rich butter gravy",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&q=80"
  },
  {
    name: "Chole Masala",
    price: 199,
    category: "Indian Curries",
    description: "Spicy chickpea curry with aromatic spices",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&q=80"
  },
  
  // Indian Rice
  {
    name: "Chicken Biryani",
    price: 329,
    category: "Indian Rice",
    description: "Aromatic basmati rice with chicken and spices",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&q=80"
  },
  {
    name: "Vegetable Biryani",
    price: 249,
    category: "Indian Rice",
    description: "Fragrant rice with mixed vegetables",
    image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=500&q=80"
  },
  {
    name: "Jeera Rice",
    price: 149,
    category: "Indian Rice",
    description: "Steamed rice tempered with cumin",
    image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=500&q=80"
  },

  // ===== CHINESE CUISINE =====
  {
    name: "Hakka Noodles",
    price: 199,
    category: "Chinese Noodles",
    description: "Stir-fried noodles with vegetables",
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=500&q=80"
  },
  {
    name: "Chow Mein",
    price: 219,
    category: "Chinese Noodles",
    description: "Classic Chinese noodles with chicken",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&q=80"
  },
  {
    name: "Schezwan Noodles",
    price: 229,
    category: "Chinese Noodles",
    description: "Spicy noodles in schezwan sauce",
    image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=500&q=80"
  },
  {
    name: "Vegetable Fried Rice",
    price: 189,
    category: "Chinese Rice",
    description: "Wok-tossed rice with vegetables",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&q=80"
  },
  {
    name: "Chicken Fried Rice",
    price: 219,
    category: "Chinese Rice",
    description: "Fried rice with chicken and eggs",
    image: "https://images.unsplash.com/photo-1516100882582-96c3a05fe590?w=500&q=80"
  },
  {
    name: "Schezwan Fried Rice",
    price: 229,
    category: "Chinese Rice",
    description: "Spicy fried rice with schezwan flavor",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500&q=80"
  },
  {
    name: "Veg Manchurian",
    price: 229,
    category: "Chinese Mains",
    description: "Vegetable balls in spicy Manchurian sauce",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&q=80"
  },
  {
    name: "Chilli Chicken",
    price: 279,
    category: "Chinese Mains",
    description: "Spicy chicken in Indo-Chinese sauce",
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=500&q=80"
  },
  {
    name: "Spring Rolls (4 pcs)",
    price: 179,
    category: "Chinese Starters",
    description: "Crispy rolls with vegetable filling",
    image: "https://images.unsplash.com/photo-1529928520614-7781a7b29178?w=500&q=80"
  },
  {
    name: "Honey Chilli Potato",
    price: 199,
    category: "Chinese Starters",
    description: "Crispy potato in sweet and spicy sauce",
    image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=500&q=80"
  },

  // ===== ITALIAN CUISINE =====
  {
    name: "Margherita Pizza",
    price: 299,
    category: "Italian Pizza",
    description: "Classic pizza with tomato, mozzarella, basil",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80"
  },
  {
    name: "Pepperoni Pizza",
    price: 349,
    category: "Italian Pizza",
    description: "Loaded with pepperoni and cheese",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80"
  },
  {
    name: "BBQ Chicken Pizza",
    price: 379,
    category: "Italian Pizza",
    description: "BBQ chicken with onions and cheese",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80"
  },
  {
    name: "Vegetarian Pizza",
    price: 319,
    category: "Italian Pizza",
    description: "Loaded with fresh vegetables",
    image: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=500&q=80"
  },
  {
    name: "Pasta Alfredo",
    price: 289,
    category: "Italian Pasta",
    description: "Creamy fettuccine with parmesan",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&q=80"
  },
  {
    name: "Penne Arrabiata",
    price: 269,
    category: "Italian Pasta",
    description: "Spicy tomato sauce pasta",
    image: "https://images.unsplash.com/photo-1621857099852-43f4545a0313?w=500&q=80"
  },
  {
    name: "Spaghetti Carbonara",
    price: 309,
    category: "Italian Pasta",
    description: "Creamy pasta with bacon and eggs",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&q=80"
  },
  {
    name: "Lasagna",
    price: 349,
    category: "Italian Mains",
    description: "Layered pasta with meat and cheese",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=500&q=80"
  },

  // ===== KOREAN CUISINE =====
  {
    name: "Kimchi Fried Rice",
    price: 249,
    category: "Korean Mains",
    description: "Spicy fried rice with kimchi",
    image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=500&q=80"
  },
  {
    name: "Korean Fried Chicken",
    price: 329,
    category: "Korean Mains",
    description: "Crispy chicken in sweet-spicy glaze",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&q=80"
  },
  {
    name: "Bibimbap",
    price: 299,
    category: "Korean Mains",
    description: "Mixed rice bowl with vegetables and egg",
    image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=500&q=80"
  },
  {
    name: "Tteokbokki",
    price: 219,
    category: "Korean Street Food",
    description: "Spicy rice cakes in gochujang sauce",
    image: "https://images.unsplash.com/photo-1612964181511-4853e0a75f7f?w=500&q=80"
  },
  {
    name: "Korean Ramyeon",
    price: 189,
    category: "Korean Noodles",
    description: "Spicy instant noodle soup",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&q=80"
  },

  // ===== MONGOLIAN CUISINE =====
  {
    name: "Mongolian Beef",
    price: 359,
    category: "Mongolian Mains",
    description: "Stir-fried beef in savory sauce",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=500&q=80"
  },
  {
    name: "Mongolian Chicken",
    price: 329,
    category: "Mongolian Mains",
    description: "Tender chicken in Mongolian sauce",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500&q=80"
  },
  {
    name: "Mongolian Noodles",
    price: 279,
    category: "Mongolian Noodles",
    description: "Stir-fried noodles with vegetables",
    image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=500&q=80"
  },

  // ===== BURGERS & SANDWICHES =====
  {
    name: "Classic Beef Burger",
    price: 249,
    category: "Burgers",
    description: "Juicy beef patty with lettuce and tomato",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80"
  },
  {
    name: "Chicken Burger",
    price: 229,
    category: "Burgers",
    description: "Grilled chicken breast with mayo",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500&q=80"
  },
  {
    name: "Veggie Burger",
    price: 199,
    category: "Burgers",
    description: "Plant-based patty with fresh veggies",
    image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500&q=80"
  },
  {
    name: "Club Sandwich",
    price: 219,
    category: "Sandwiches",
    description: "Triple-decker with chicken and bacon",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80"
  },
  {
    name: "Grilled Cheese Sandwich",
    price: 149,
    category: "Sandwiches",
    description: "Melted cheese in toasted bread",
    image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?w=500&q=80"
  },

  // ===== DESSERTS =====
  {
    name: "Chocolate Brownie",
    price: 149,
    category: "Desserts",
    description: "Warm brownie with vanilla ice cream",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&q=80"
  },
  {
    name: "Gulab Jamun (2 pcs)",
    price: 99,
    category: "Indian Desserts",
    description: "Milk dumplings in rose syrup",
    image: "https://images.unsplash.com/photo-1571506165871-ee72a35f8e58?w=500&q=80"
  },
  {
    name: "Ice Cream Sundae",
    price: 129,
    category: "Desserts",
    description: "Three scoops with chocolate sauce",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&q=80"
  },
  {
    name: "Tiramisu",
    price: 179,
    category: "Italian Desserts",
    description: "Coffee-flavored Italian dessert",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80"
  },
  {
    name: "Cheesecake",
    price: 199,
    category: "Desserts",
    description: "Creamy cheesecake with berry compote",
    image: "https://images.unsplash.com/photo-1533134242820-be76cf5491b5?w=500&q=80"
  },
  {
    name: "Chocolate Lava Cake",
    price: 169,
    category: "Desserts",
    description: "Molten chocolate center with ice cream",
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&q=80"
  },

  // ===== BEVERAGES =====
  {
    name: "Fresh Lime Soda",
    price: 79,
    category: "Beverages",
    description: "Refreshing lime with soda and mint",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&q=80"
  },
  {
    name: "Mango Lassi",
    price: 99,
    category: "Indian Beverages",
    description: "Yogurt drink with sweet mango",
    image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=500&q=80"
  },
  {
    name: "Cold Coffee",
    price: 129,
    category: "Beverages",
    description: "Iced coffee with milk and ice cream",
    image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=500&q=80"
  },
  {
    name: "Masala Chai",
    price: 49,
    category: "Indian Beverages",
    description: "Traditional spiced tea",
    image: "https://images.unsplash.com/photo-1597318181430-5cbda8676e04?w=500&q=80"
  },
  {
    name: "Fresh Orange Juice",
    price: 89,
    category: "Beverages",
    description: "Freshly squeezed orange juice",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&q=80"
  },
  {
    name: "Chocolate Milkshake",
    price: 119,
    category: "Beverages",
    description: "Thick chocolate shake with ice cream",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&q=80"
  },
  {
    name: "Mojito",
    price: 109,
    category: "Beverages",
    description: "Virgin mojito with mint and lime",
    image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500&q=80"
  }
];

async function seedMenu() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/restaurant', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('✅ Connected to MongoDB');

    await MenuItem.deleteMany({});
    console.log('🗑️  Cleared existing menu items');

    await MenuItem.insertMany(menuItems);
    console.log(`✅ Successfully added ${menuItems.length} menu items with unique images!`);

    const categories = [...new Set(menuItems.map(item => item.category))];
    console.log(`\n📋 Categories: ${categories.length}`);
    categories.forEach(cat => {
      const count = menuItems.filter(item => item.category === cat).length;
      console.log(`   - ${cat}: ${count} items`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding menu:', error);
    process.exit(1);
  }
}

seedMenu();
