// Demo data for the seeder: restaurants and their menus.
// Each `image` is a file name in ./images. The photos are free images from Unsplash
// (https://unsplash.com/license); `photoSources` at the bottom lists the source photo of each file.

export const restaurants = [
    {
        name: "Tokyo Roll",
        address: "Dizengoff St 120, Tel Aviv",
        location: { lat: 32.0809, lng: 34.7740 },
        openingHours: { open: "12:00", close: "23:30" },
        categories: ["Asian"],
        image: "tokyo-roll.jpg",
        menu: [
            { name: "Salmon Ikura Roll", description: "Salmon roll topped with salmon roe and spicy sauce.", price: 52, category: "Mains", image: "ikura-roll.jpg" },
            { name: "Spicy Tuna Roll", description: "Tuna, avocado and spicy mayo, 8 pieces.", price: 56, category: "Mains", image: "spicy-tuna-roll.jpg" },
            { name: "Flamed Salmon Roll", description: "Torched salmon on top, teriyaki glaze.", price: 62, category: "Mains", image: "flamed-salmon-roll.jpg" },
            { name: "Sashimi Platter", description: "Tuna, salmon and shrimp, 12 slices.", price: 89, category: "Mains", image: "sashimi-platter.jpg" }
        ]
    },
    {
        name: "Ramen Ya",
        address: "Allenby St 40, Tel Aviv",
        location: { lat: 32.0700, lng: 34.7700 },
        openingHours: { open: "12:00", close: "00:00" },
        categories: ["Asian"],
        image: "ramen-ya.jpg",
        menu: [
            { name: "Tonkotsu Ramen", description: "Rich pork broth, chashu, soft egg and scallions.", price: 64, category: "Mains", image: "tonkotsu-ramen.jpg" },
            { name: "Miso Ramen", description: "Miso broth, corn, egg and green onions.", price: 58, category: "Mains", image: "miso-ramen.jpg" },
            { name: "Veggie Ramen", description: "Shiitake broth with tofu and seasonal vegetables.", price: 54, category: "Mains", image: "veggie-ramen.jpg" },
            { name: "Pan-Fried Gyoza", description: "6 chicken dumplings with dipping sauce.", price: 34, category: "Starters", image: "gyoza.jpg" }
        ]
    },
    {
        name: "Bangkok Street",
        address: "Bialik St 30, Ramat Gan",
        location: { lat: 32.0823, lng: 34.8105 },
        openingHours: { open: "11:30", close: "23:00" },
        categories: ["Asian"],
        image: "bangkok-street.jpg",
        menu: [
            { name: "Shrimp Pad Thai", description: "Rice noodles, shrimp, peanuts and tamarind.", price: 66, category: "Mains", image: "shrimp-pad-thai.jpg" },
            { name: "Mushroom Noodles", description: "Egg noodles stir-fried with mushrooms and greens.", price: 54, category: "Mains", image: "mushroom-noodles.jpg" },
            { name: "Crispy Spring Rolls", description: "4 fried vegetable rolls with sweet chili.", price: 32, category: "Starters", image: "spring-rolls.jpg" },
            { name: "Fresh Summer Rolls", description: "Rice paper, avocado, herbs and vegetables.", price: 36, category: "Starters", image: "summer-rolls.jpg" }
        ]
    },
    {
        name: "Saigon Pho",
        address: "Florentin St 12, Tel Aviv",
        location: { lat: 32.0566, lng: 34.7700 },
        openingHours: { open: "12:00", close: "22:30" },
        categories: ["Asian"],
        image: "saigon-pho.jpg",
        menu: [
            { name: "Beef Pho", description: "Slow-cooked beef broth, rice noodles and herbs.", price: 62, category: "Mains", image: "beef-pho.jpg" },
            { name: "Pork Bao", description: "Steamed bun with pork belly, herbs and peanuts.", price: 38, category: "Starters", image: "pork-bao.jpg" },
            { name: "Dim Sum Trio", description: "Three steamed dumplings, chef's selection.", price: 36, category: "Starters", image: "dim-sum.jpg" }
        ]
    },
    {
        name: "Poke Island",
        address: "Galgalei HaPlada St 7, Herzliya",
        location: { lat: 32.1640, lng: 34.8020 },
        openingHours: { open: "11:00", close: "22:00" },
        categories: ["Asian"],
        image: "poke-island.jpg",
        menu: [
            { name: "Tuna Poke", description: "Tuna, avocado, edamame and sushi rice.", price: 64, category: "Mains", image: "tuna-poke.jpg" },
            { name: "Chicken Poke", description: "Teriyaki chicken, mango, cucumber and rice.", price: 56, category: "Mains", image: "chicken-poke.jpg" },
            { name: "Grilled Salmon Bowl", description: "Grilled salmon, egg, corn, edamame and greens.", price: 62, category: "Mains", image: "salmon-bowl.jpg" }
        ]
    },
    {
        name: "Forno Rosso",
        address: "Weizmann St 140, Kfar Saba",
        location: { lat: 32.1780, lng: 34.9070 },
        openingHours: { open: "12:00", close: "23:00" },
        categories: ["Italian"],
        image: "forno-rosso.jpg",
        menu: [
            { name: "Margherita", description: "Tomato, fior di latte and fresh basil.", price: 52, category: "Mains", image: "margherita.jpg" },
            { name: "Salsiccia e Funghi", description: "Sausage, mushrooms and olives.", price: 64, category: "Mains", image: "salsiccia-funghi.jpg" },
            { name: "Four Cheese", description: "Mozzarella, gorgonzola, parmesan and ricotta.", price: 62, category: "Mains", image: "four-cheese.jpg" },
            { name: "Marinara", description: "Tomato, garlic, oregano and basil, no cheese.", price: 46, category: "Mains", image: "marinara.jpg" }
        ]
    },
    {
        name: "Pasta Fresca",
        address: "Ahuza St 100, Ra'anana",
        location: { lat: 32.1848, lng: 34.8713 },
        openingHours: { open: "12:00", close: "23:00" },
        categories: ["Italian"],
        image: "pasta-fresca.jpg",
        menu: [
            { name: "Penne Arrabbiata", description: "Spicy tomato sauce, garlic and parsley.", price: 54, category: "Mains", image: "penne-arrabbiata.jpg" },
            { name: "Spaghetti Pomodoro", description: "Cherry tomatoes, basil and parmesan.", price: 52, category: "Mains", image: "spaghetti-pomodoro.jpg" },
            { name: "Lasagna Bolognese", description: "Layers of beef ragù, béchamel and cheese.", price: 68, category: "Mains", image: "lasagna.jpg" },
            { name: "Mushroom Risotto", description: "Arborio rice, porcini and parmesan.", price: 66, category: "Mains", image: "risotto.jpg" },
            { name: "Tiramisu", description: "Mascarpone, espresso and cocoa.", price: 38, category: "Desserts", image: "tiramisu.jpg" }
        ]
    },
    {
        name: "Smash Lab",
        address: "Sokolov St 25, Herzliya",
        location: { lat: 32.1663, lng: 34.8433 },
        openingHours: { open: "12:00", close: "01:00" },
        categories: ["Burgers"],
        image: "smash-lab.jpg",
        menu: [
            { name: "Classic Smash", description: "Beef patty, lettuce, tomato and house sauce.", price: 58, category: "Mains", image: "classic-smash.jpg" },
            { name: "Double Cheese", description: "Two smashed patties, cheddar and pickles.", price: 72, category: "Mains", image: "double-cheese.jpg" },
            { name: "French Fries", description: "Crispy fries with sea salt.", price: 22, category: "Starters", image: "fries.jpg" },
            { name: "Onion Rings", description: "Beer-battered onion rings.", price: 26, category: "Starters", image: "onion-rings.jpg" },
            { name: "Vanilla Shake", description: "Thick vanilla milkshake with whipped cream.", price: 28, category: "Drinks", image: "vanilla-shake.jpg" }
        ]
    },
    {
        name: "Burger Garage",
        address: "Jabotinsky St 60, Petah Tikva",
        location: { lat: 32.0870, lng: 34.8870 },
        openingHours: { open: "11:30", close: "00:00" },
        categories: ["Burgers"],
        image: "burger-garage.jpg",
        menu: [
            { name: "Garage Burger", description: "250g beef, caramelized onion and aioli.", price: 64, category: "Mains", image: "garage-burger.jpg" },
            { name: "Onion Ring Burger", description: "Beef patty, cheese and crispy onion rings.", price: 69, category: "Mains", image: "onion-ring-burger.jpg" },
            { name: "Crispy Chicken Burger", description: "Fried chicken, coleslaw and fries.", price: 59, category: "Mains", image: "chicken-burger.jpg" },
            { name: "Seasoned Fries", description: "Fries with paprika and garlic salt.", price: 24, category: "Starters", image: "seasoned-fries.jpg" }
        ]
    },
    {
        name: "Shawarma HaShuk",
        address: "HaCarmel St 30, Tel Aviv",
        location: { lat: 32.0686, lng: 34.7690 },
        openingHours: { open: "10:00", close: "22:00" },
        categories: ["Meat"],
        image: "shawarma-hashuk.jpg",
        menu: [
            { name: "Shawarma in Pita", description: "Turkey and lamb shawarma, tahini and salads.", price: 46, category: "Mains", image: "shawarma-pita.jpg" },
            { name: "Shawarma in Laffa", description: "Big laffa wrap with shawarma and fries inside.", price: 54, category: "Mains", image: "shawarma-laffa.jpg" },
            { name: "Kebab Plate", description: "Three kebab skewers, fries and salad.", price: 68, category: "Mains", image: "kebab-plate.jpg" },
            { name: "Hummus Side", description: "Creamy hummus with olive oil and paprika.", price: 18, category: "Starters", image: "hummus-side.jpg" }
        ]
    },
    {
        name: "Esh Grill",
        address: "Rothschild St 50, Rishon LeZion",
        location: { lat: 31.9730, lng: 34.7925 },
        openingHours: { open: "12:00", close: "23:30" },
        categories: ["Meat"],
        image: "esh-grill.jpg",
        menu: [
            { name: "Chicken Skewers", description: "Two skewers of marinated chicken breast.", price: 62, category: "Mains", image: "chicken-skewers.jpg" },
            { name: "Mixed Grill", description: "Kebab, chicken, steak and grilled peppers.", price: 118, category: "Mains", image: "mixed-grill.jpg" },
            { name: "Chicken Flatbread", description: "Grilled chicken thighs, spinach and green tahini on flatbread.", price: 72, category: "Mains", image: "chicken-flatbread.jpg" },
            { name: "Lamb Chops", description: "Four lamb chops with rosemary.", price: 128, category: "Mains", image: "lamb-chops.jpg" }
        ]
    },
    {
        name: "Prime Cut",
        address: "Tel Aviv Port, Hangar 12",
        location: { lat: 32.0970, lng: 34.7737 },
        openingHours: { open: "18:00", close: "00:00" },
        categories: ["Meat"],
        image: "prime-cut.jpg",
        menu: [
            { name: "Ribeye 300g", description: "With waffle fries and roasted cherry tomatoes.", price: 168, category: "Mains", image: "ribeye.jpg" },
            { name: "Entrecôte & Fries", description: "Entrecôte, fries and green salad.", price: 142, category: "Mains", image: "entrecote-fries.jpg" },
            { name: "Sliced Sirloin", description: "Sirloin sliced to order, with chimichurri.", price: 128, category: "Mains", image: "sliced-sirloin.jpg" },
            { name: "Roasted Ribs", description: "Slow-roasted beef ribs with potatoes and tomatoes.", price: 118, category: "Mains", image: "roasted-ribs.jpg" }
        ]
    },
    {
        name: "Smokehouse 51",
        address: "Herzl St 51, Netanya",
        location: { lat: 32.3215, lng: 34.8532 },
        openingHours: { open: "12:00", close: "23:00" },
        categories: ["Meat"],
        image: "smokehouse-51.jpg",
        menu: [
            { name: "Glazed Short Ribs", description: "Smoked for 8 hours, sesame and dill.", price: 112, category: "Mains", image: "glazed-ribs.jpg" },
            { name: "Ribs & Fries", description: "Half rack of BBQ ribs, fries and slaw.", price: 98, category: "Mains", image: "ribs-fries.jpg" },
            { name: "Sliced Brisket", description: "12-hour brisket with white BBQ sauce.", price: 94, category: "Mains", image: "brisket.jpg" },
            { name: "Smoked Chicken Thigh", description: "Glazed chicken thigh straight off the smoker.", price: 58, category: "Mains", image: "smoked-chicken.jpg" }
        ]
    },
    {
        name: "Café Botanica",
        address: "Ibn Gabirol St 88, Tel Aviv",
        location: { lat: 32.0810, lng: 34.7815 },
        openingHours: { open: "07:00", close: "20:00" },
        categories: ["Cafe"],
        image: "cafe-botanica.jpg",
        menu: [
            { name: "Cappuccino", description: "Double espresso with steamed milk.", price: 16, category: "Drinks", image: "cappuccino.jpg" },
            { name: "Iced Latte", description: "Espresso over ice with cold milk.", price: 18, category: "Drinks", image: "iced-latte.jpg" },
            { name: "Smashed Avocado Toast", description: "Sourdough, avocado, cherry tomatoes and chives.", price: 46, category: "Mains", image: "avocado-toast.jpg" },
            { name: "Shakshuka", description: "Eggs in spicy tomato sauce, served with bread.", price: 52, category: "Mains", image: "shakshuka.jpg" }
        ]
    },
    {
        name: "Lechem Bakery",
        address: "HaBanim St 15, Hod HaSharon",
        location: { lat: 32.1500, lng: 34.8880 },
        openingHours: { open: "06:30", close: "19:00" },
        categories: ["Cafe"],
        image: "lechem-bakery.jpg",
        menu: [
            { name: "Butter Croissant", description: "Baked fresh every morning.", price: 14, category: "Starters", image: "croissant.jpg" },
            { name: "Sourdough Loaf", description: "48-hour fermented country loaf.", price: 32, category: "Mains", image: "sourdough.jpg" },
            { name: "Cinnamon Roll", description: "Soft roll with cinnamon and sugar glaze.", price: 18, category: "Desserts", image: "cinnamon-roll.jpg" },
            { name: "Chocolate Cake Slice", description: "Rich chocolate sponge with ganache.", price: 26, category: "Desserts", image: "chocolate-cake.jpg" }
        ]
    },
    {
        name: "Sunny Side Brunch",
        address: "Emek Dotan St 49, Modi'in",
        location: { lat: 31.8980, lng: 35.0104 },
        openingHours: { open: "08:00", close: "16:00" },
        categories: ["Cafe"],
        image: "sunny-side.jpg",
        menu: [
            { name: "Pancake Stack", description: "Three fluffy pancakes with maple syrup.", price: 44, category: "Mains", image: "pancake-stack.jpg" },
            { name: "Berry Pancakes", description: "Pancakes with fresh berries and cream.", price: 48, category: "Mains", image: "berry-pancakes.jpg" },
            { name: "Poached Egg Toast", description: "Avocado toast with a poached egg and chili.", price: 49, category: "Mains", image: "poached-egg-toast.jpg" },
            { name: "Fresh Lemonade", description: "Lemon, mint and a touch of honey.", price: 16, category: "Drinks", image: "lemonade.jpg" }
        ]
    },
    {
        name: "Gelato Mio",
        address: "Herzl St 180, Rehovot",
        location: { lat: 31.8948, lng: 34.8113 },
        openingHours: { open: "11:00", close: "23:59" },
        categories: ["Desserts"],
        image: "gelato-mio.jpg",
        menu: [
            { name: "Double Scoop Cone", description: "Two scoops of your choice with whipped cream.", price: 24, category: "Desserts", image: "double-scoop-cone.jpg" },
            { name: "Sprinkle Cone", description: "Vanilla gelato with rainbow sprinkles.", price: 22, category: "Desserts", image: "sprinkle-cone.jpg" },
            { name: "Sharing Bowl", description: "Six scoops of mixed flavors to share.", price: 44, category: "Desserts", image: "gelato-cup.jpg" },
            { name: "Lemon Cup", description: "Lemon gelato in a cup.", price: 18, category: "Desserts", image: "lemon-gelato.jpg" }
        ]
    },
    {
        name: "Waffle & Co",
        address: "Sokolov St 70, Holon",
        location: { lat: 32.0158, lng: 34.7874 },
        openingHours: { open: "12:00", close: "00:00" },
        categories: ["Desserts"],
        image: "waffle-co.jpg",
        menu: [
            { name: "Maple Waffle", description: "Belgian waffle with maple syrup and butter.", price: 34, category: "Desserts", image: "maple-waffle.jpg" },
            { name: "Waffle à la Mode", description: "Warm waffle with vanilla ice cream.", price: 42, category: "Desserts", image: "waffle-ice-cream.jpg" },
            { name: "Strawberry Waffle", description: "Fresh strawberries and powdered sugar.", price: 39, category: "Desserts", image: "strawberry-waffle.jpg" },
            { name: "Chocolate Shake", description: "Chocolate milkshake with whipped cream.", price: 26, category: "Drinks", image: "chocolate-shake.jpg" }
        ]
    },
    {
        name: "Sugar Rush",
        address: "Katznelson St 40, Givatayim",
        location: { lat: 32.0700, lng: 34.8120 },
        openingHours: { open: "09:00", close: "22:00" },
        categories: ["Desserts"],
        image: "sugar-rush.jpg",
        menu: [
            { name: "Donut Box", description: "Six glazed, powdered and sprinkled donuts.", price: 48, category: "Desserts", image: "donut-box.jpg" },
            { name: "Strawberry Sprinkle Donut", description: "Pink glaze with rainbow sprinkles.", price: 12, category: "Desserts", image: "strawberry-donut.jpg" },
            { name: "Blueberry Cheesecake", description: "New York cheesecake with blueberry topping.", price: 32, category: "Desserts", image: "blueberry-cheesecake.jpg" },
            { name: "Basque Cheesecake", description: "Burnt, creamy and not too sweet.", price: 34, category: "Desserts", image: "basque-cheesecake.jpg" }
        ]
    },
    {
        name: "Green Garden",
        address: "Sokolov St 40, Ramat HaSharon",
        location: { lat: 32.1460, lng: 34.8400 },
        openingHours: { open: "10:00", close: "22:00" },
        categories: ["Vegan"],
        image: "green-garden.jpg",
        menu: [
            { name: "Quinoa Salad", description: "Quinoa, greens, roasted vegetables and seeds.", price: 52, category: "Mains", image: "quinoa-salad.jpg" },
            { name: "Chickpea Rice Bowl", description: "Brown rice, chickpeas, greens and tahini.", price: 54, category: "Mains", image: "chickpea-bowl.jpg" },
            { name: "Plant Burger", description: "Plant-based patty, vegan mayo and pickles.", price: 62, category: "Mains", image: "plant-burger.jpg" },
            { name: "Berry Smoothie", description: "Mixed berries, banana and oat milk.", price: 24, category: "Drinks", image: "berry-smoothie.jpg" }
        ]
    },
    {
        name: "Hummus Bar Yafo",
        address: "Yefet St 20, Jaffa",
        location: { lat: 32.0540, lng: 34.7520 },
        openingHours: { open: "08:00", close: "17:00" },
        categories: ["Vegan"],
        image: "hummus-bar.jpg",
        menu: [
            { name: "Classic Hummus", description: "Warm chickpeas, tahini, olive oil and pita.", price: 34, category: "Mains", image: "classic-hummus.jpg" },
            { name: "Hummus with Eggplant", description: "Topped with roasted eggplant.", price: 39, category: "Mains", image: "hummus-eggplant.jpg" },
            { name: "Falafel Plate", description: "Falafel, hummus, pita and chopped salad.", price: 36, category: "Mains", image: "falafel-plate.jpg" },
            { name: "Hummus Tahini Cucumber", description: "Creamy hummus with cucumber and olive oil.", price: 34, category: "Mains", image: "hummus-cucumber.jpg" }
        ]
    }
];

// Source photo of every image file. The original is at https://images.unsplash.com/<id>
export const photoSources = {
    "tokyo-roll.jpg": "photo-1553621042-f6e147245754",
    "ikura-roll.jpg": "photo-1787589481636-a69533c81edb",
    "spicy-tuna-roll.jpg": "photo-1768326119762-20c2a9f5c1f2",
    "flamed-salmon-roll.jpg": "photo-1761314025679-1bc4e2f6f7fe",
    "sashimi-platter.jpg": "photo-1758384075930-6e3835d22b1d",
    "ramen-ya.jpg": "photo-1591325418441-ff678baf78ef",
    "tonkotsu-ramen.jpg": "photo-1772217261042-0175d0b2fcb0",
    "miso-ramen.jpg": "photo-1773817728546-f1a6c392d0f0",
    "veggie-ramen.jpg": "photo-1526318896980-cf78c088247c",
    "gyoza.jpg": "photo-1768046308289-469b32eeec5c",
    "bangkok-street.jpg": "photo-1637806931098-af30b519be53",
    "shrimp-pad-thai.jpg": "photo-1783196736270-d08d63485303",
    "mushroom-noodles.jpg": "photo-1772729219154-2f5d5ddd732b",
    "spring-rolls.jpg": "photo-1787273670681-b1886c2807a3",
    "summer-rolls.jpg": "photo-1761315413537-b7bf6248050e",
    "saigon-pho.jpg": "photo-1766050586763-723571af4dde",
    "beef-pho.jpg": "photo-1631709497146-a239ef373cf1",
    "pork-bao.jpg": "photo-1781785164696-0154e4dd70c1",
    "dim-sum.jpg": "photo-1638502338747-f7f368214cce",
    "poke-island.jpg": "photo-1771154141872-e5ad3905a385",
    "tuna-poke.jpg": "photo-1768326119231-bf064c1b8fdf",
    "chicken-poke.jpg": "photo-1759429179911-4e1f0e4e69f7",
    "salmon-bowl.jpg": "photo-1546069901-ba9599a7e63c",
    "forno-rosso.jpg": "photo-1622880833523-7cf1c0bd4296",
    "margherita.jpg": "photo-1772494047915-79042d21eb09",
    "salsiccia-funghi.jpg": "photo-1604382354936-07c5d9983bd3",
    "four-cheese.jpg": "photo-1593504049359-74330189a345",
    "marinara.jpg": "photo-1598023696416-0193a0bcd302",
    "pasta-fresca.jpg": "photo-1770678724670-155587ca1bb7",
    "penne-arrabbiata.jpg": "photo-1776810250123-119d15036790",
    "spaghetti-pomodoro.jpg": "photo-1546549032-9571cd6b27df",
    "lasagna.jpg": "photo-1759409117421-1a64af35f118",
    "risotto.jpg": "photo-1476124369491-e7addf5db371",
    "tiramisu.jpg": "photo-1785389593866-a6f454865756",
    "smash-lab.jpg": "photo-1767065703793-7012f5fced19",
    "classic-smash.jpg": "photo-1757834787931-ddd70f3379a5",
    "double-cheese.jpg": "photo-1607013251379-e6eecfffe234",
    "fries.jpg": "photo-1768215610440-fcb9631c7ee2",
    "onion-rings.jpg": "photo-1639024471283-03518883512d",
    "vanilla-shake.jpg": "photo-1553787499-6f9133860278",
    "burger-garage.jpg": "photo-1520073201527-6b044ba2ca9f",
    "garage-burger.jpg": "photo-1603064752734-4c48eff53d05",
    "onion-ring-burger.jpg": "photo-1766735126781-1b2527043bf0",
    "chicken-burger.jpg": "photo-1760533536289-9e4106eaf62e",
    "seasoned-fries.jpg": "photo-1762303441992-ab59156602a4",
    "shawarma-hashuk.jpg": "photo-1530469912745-a215c6b256ea",
    "shawarma-pita.jpg": "photo-1529006557810-274b9b2fc783",
    "shawarma-laffa.jpg": "photo-1778168199427-4e839943d20f",
    "kebab-plate.jpg": "photo-1603360946369-dc9bb6258143",
    "hummus-side.jpg": "photo-1637949907734-d5583aa35b41",
    "esh-grill.jpg": "photo-1771285119408-04cca3b35036",
    "chicken-skewers.jpg": "photo-1705359573325-f2006d5e459f",
    "mixed-grill.jpg": "photo-1771285119318-b342c3ecc51c",
    "chicken-flatbread.jpg": "photo-1786082271424-10450164ebb6",
    "lamb-chops.jpg": "photo-1766589152485-9aafd9812a19",
    "prime-cut.jpg": "photo-1614119068601-483274e9dcb7",
    "ribeye.jpg": "photo-1774806288349-3d910c6a9334",
    "entrecote-fries.jpg": "photo-1778855400007-37cbd89592ef",
    "sliced-sirloin.jpg": "photo-1529692236671-f1f6cf9683ba",
    "roasted-ribs.jpg": "photo-1544025162-d76694265947",
    "smokehouse-51.jpg": "photo-1529193591184-b1d58069ecdd",
    "glazed-ribs.jpg": "photo-1761315412952-a3a9e3ed06ff",
    "ribs-fries.jpg": "photo-1773516035242-fad7fc6b263b",
    "brisket.jpg": "photo-1785302733826-820398044351",
    "smoked-chicken.jpg": "photo-1761314015257-aa60929aca82",
    "cafe-botanica.jpg": "photo-1763647872237-c76e660cf38b",
    "cappuccino.jpg": "photo-1509042239860-f550ce710b93",
    "iced-latte.jpg": "photo-1461023058943-07fcbe16d735",
    "avocado-toast.jpg": "photo-1783307525039-b92506474dc8",
    "shakshuka.jpg": "photo-1757972367524-5272633a75df",
    "lechem-bakery.jpg": "photo-1568254183919-78a4f43a2877",
    "croissant.jpg": "photo-1763207291707-e2cf471ed72b",
    "sourdough.jpg": "photo-1767065888377-e5ffb4e39645",
    "cinnamon-roll.jpg": "photo-1764281469526-e1c378515e6f",
    "chocolate-cake.jpg": "photo-1517427294546-5aa121f68e8a",
    "sunny-side.jpg": "photo-1772717737730-85eff61606c8",
    "pancake-stack.jpg": "photo-1775649608909-f59208c4251c",
    "berry-pancakes.jpg": "photo-1650134973809-d8c3a2da59ba",
    "poached-egg-toast.jpg": "photo-1761027101486-d0403a229f88",
    "lemonade.jpg": "photo-1575596510825-f748919a2bf7",
    "gelato-mio.jpg": "photo-1765478006783-2df9698dfef6",
    "double-scoop-cone.jpg": "photo-1759314420838-36d3d881c81c",
    "sprinkle-cone.jpg": "photo-1718810125230-e8e2271354f5",
    "gelato-cup.jpg": "photo-1629385738750-5617b763a80b",
    "lemon-gelato.jpg": "photo-1780444122216-dad92e90090f",
    "waffle-co.jpg": "photo-1568051243851-f9b136146e97",
    "maple-waffle.jpg": "photo-1773533276932-4ee7ea1d6361",
    "waffle-ice-cream.jpg": "photo-1562513872-634b8fae6dbe",
    "strawberry-waffle.jpg": "photo-1558584724-0e4d32ca55a4",
    "chocolate-shake.jpg": "photo-1577805947697-89e18249d767",
    "sugar-rush.jpg": "photo-1527515545081-5db817172677",
    "donut-box.jpg": "photo-1785386451920-a22dc8eb1206",
    "strawberry-donut.jpg": "photo-1533910534207-90f31029a78e",
    "blueberry-cheesecake.jpg": "photo-1695088957420-c3b97d1f1138",
    "basque-cheesecake.jpg": "photo-1759303380841-55c09244fd2b",
    "green-garden.jpg": "photo-1540420773420-3366772f4999",
    "quinoa-salad.jpg": "photo-1505576633757-0ac1084af824",
    "chickpea-bowl.jpg": "photo-1771074168450-11e3f8b7aa53",
    "plant-burger.jpg": "photo-1520072959219-c595dc870360",
    "berry-smoothie.jpg": "photo-1757597738356-11d378869593",
    "hummus-bar.jpg": "photo-1786174045057-89e6449f47d9",
    "classic-hummus.jpg": "photo-1783696072732-2ff5cec23b08",
    "hummus-eggplant.jpg": "photo-1771574206132-74f127909c02",
    "falafel-plate.jpg": "photo-1788795567489-22430aa94402",
    "hummus-cucumber.jpg": "photo-1753364547864-679728b22c31"
};
