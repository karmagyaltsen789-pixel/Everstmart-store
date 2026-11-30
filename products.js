/* Everstmart — shared product list.
   "collection" decides which Shop-by-Collection card shows the product:
   incense | home-decor | lifestyle | traditional
   "featured: true" puts a product in the Featured Products row on the homepage.
   Edit prices, stock, packs and GST details HERE only.
   Used by index.html, product.html and cart.html. */
window.EVERSTMART_PRODUCTS = {

        carpet: {
    id: "EM-CARPET-001",
    name: "Tibetan Traditional Carpet",
        price: 25000,
        stock: 10,
        category: "Tibetan Collection",
        collection: "traditional",
        images: [
            "carpet-set.jpg",
            "carpet-living-room.jpg",
            "carpet-closeup.jpg"
        ],
        description:
        "A beautiful Tibetan-inspired traditional carpet featuring distinctive cultural patterns and Himalayan character. Designed to bring warmth, elegance and a timeless Tibetan aesthetic to your home or workspace. The set includes 1 carpet and 2 bolster cushions. Suitable for living rooms, bedrooms, meditation rooms and offices.",

        details: {
            productDetails: [
                ["Set Includes", "1 Carpet + 2 Bolster Cushions"],
                ["Material", "Premium-quality synthetic fibre"],
                ["Design", "Traditional Tibetan-inspired pattern with Himalayan cultural motifs"],
                ["Size", "Approx. 5 × 7 feet"],
                ["Suitable For", "Living rooms, bedrooms, meditation rooms and offices"],
                ["Usage", "Ideal for home décor, relaxation spaces and traditional interiors"]
            ],

            careInstructions: [
                "Vacuum or gently brush regularly to remove dust.",
                "Clean spills promptly using a soft, damp cloth.",
                "Avoid bleach and harsh chemical cleaners.",
                "Do not soak the carpet in water.",
                "Keep away from prolonged moisture.",
                "For deep cleaning, professional carpet cleaning is recommended.",
                "Allow the carpet to dry completely before use."
            ],

            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    potala: {
        id: "EM-INCENSE-001",
        hsn: "33074100",
        gstRate: 5,
        name: "Potala Incense",
        price: 100,
stock: 50,
category: "Incense & Herbal Products",
        collection: "incense",
        featured: true,
packOptions: [
    { label: "1 pc", quantity: 1, price: 100 },
    { label: "5 pcs", quantity: 5, price: 300 },
    { label: "10 pcs", quantity: 10, price: 600 },
    { label: "15 pcs", quantity: 15, price: 900 },
    { label: "20 pcs", quantity: 20, price: 1200 },
    { label: "1 Box (25 pcs)", quantity: 25, price: 1400 }
],
wholesale: true,
images: [
    "potala-single-box.jpg",
    "potala-stack.jpg"
],
        description:
        "Traditional Potala incense made with carefully selected natural ingredients and inspired by the rich incense traditions of Tibet and the Himalayas. Ideal for meditation, relaxation, prayer spaces and creating a peaceful atmosphere at home or work.",

        details: {
            productDetails: [
                ["Set Includes", "1 pack of Potala Incense"],
                ["Number of Sticks", "25 sticks"],
                ["Weight", "Approx. 50 g"],
                ["Burning Time", "Approx. 30–40 minutes per stick"],
                ["Suitable For", "Meditation, prayer, relaxation and home use"],
                ["Usage", "Ideal for creating a peaceful and calming atmosphere"]
            ],

            careInstructions: [
                "Store in a cool, dry place.",
                "Keep away from moisture and direct sunlight.",
                "Keep out of reach of children and pets.",
                "Burn incense in a suitable incense holder.",
                "Never leave burning incense unattended."
            ],

            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

        himalayanAroma: {
        id: "EM-INCENSE-002",
        hsn: "33074100",
        gstRate: 5,
        name: "Himalayan Aroma 10 Inch",
        price: 500,
        stock: 25,
        category: "Incense & Herbal Products",
        collection: "incense",

        packOptions: [
            { label: "1 pc", quantity: 1, price: 500 },
            { label: "5 pcs", quantity: 5, price: 2249 }
        ],

        wholesale: true,

        images: [
            "himalayan-aroma-10-1.jpg",
            "himalayan-aroma-10-2.jpg",
            "himalayan-aroma-10-3.jpg"
        ],

        description:
            "Himalayan Aroma incense inspired by the natural beauty and peaceful atmosphere of the Himalayas. Ideal for meditation, relaxation, prayer spaces and creating a calm and pleasant atmosphere at home or work.",

        details: {
            productDetails: [
                ["Product Type", "Himalayan Aroma Incense"],
                ["Size", "10 Inch"],
                ["Available Packs", "1 pc and 5 pcs"],
                ["Suitable For", "Meditation, prayer, relaxation and home use"],
                ["Usage", "Ideal for creating a peaceful and calming atmosphere"]
            ],

            careInstructions: [
                "Store in a cool, dry place.",
                "Keep away from moisture and direct sunlight.",
                "Keep out of reach of children and pets.",
                "Burn incense in a suitable incense holder.",
                "Never leave burning incense unattended."
            ]
        }
    },
    himalayanAroma6: {
    id: "EM-INCENSE-003",
        hsn: "33074100",
        gstRate: 5,
    name: "Himalayan Aroma 6 Inch",
    price: 349,
    stock: 25,
    category: "Incense & Herbal Products",
        collection: "incense",

    packOptions: [
        { label: "1 pc", quantity: 1, price: 349 },
        { label: "5 pcs", quantity: 5, price: 1500 }
    ],

    wholesale: true,

    images: [
    "himalayan-aroma-6-1.jpg",
    "himalayan-aroma-6-2.jpg"
],

    description:
    "Himalayan Aroma 6 Inch incense inspired by the natural beauty and peaceful atmosphere of the Himalayas. Ideal for meditation, relaxation, prayer spaces and creating a calm and pleasant atmosphere at home or work.",

    details: {
        productDetails: [
            ["Product Type", "Himalayan Aroma Incense"],
            ["Size", "6 Inch"],
            ["Available Packs", "1 pc and 5 pcs"],
            ["Suitable For", "Meditation, prayer, relaxation and home use"],
            ["Usage", "Ideal for creating a peaceful and calming atmosphere"]
        ],

        careInstructions: [
            "Store in a cool, dry place.",
            "Keep away from moisture and direct sunlight.",
            "Keep out of reach of children and pets.",
            "Burn incense in a suitable incense holder.",
            "Never leave burning incense unattended."
        ]
    }
    },

     redCrystalIncense: {
    id: "EM-INCENSE-005",
        hsn: "33074100",
        gstRate: 5,
    name: "Red Crystal Incense",
    price: 1099,
    stock: 10,
    category: "Incense & Herbal Products",
        collection: "incense",
        featured: true,

    packOptions: [
        { label: "1 pc", quantity: 1, price: 1099 },
        { label: "5 pcs", quantity: 5, price: 5199 }
    ],

    wholesale: true,

    images: [
    "redcrystal1.jpg",
    "redcrystal2.jpg"
],

    description:
        "Red Crystal Incense crafted for purification, spaciousness and serene surroundings.",

    details: {
        productDetails: [
            ["Product Type", "Red Crystal Incense"],
            ["Sticks", "25 sticks"],
            ["Suitable For", "Meditation, purification and peaceful spaces"],
            ["Usage", "Ideal for home, meditation and spiritual practices"]
        ],

        careInstructions: [
            "Store in a cool, dry place.",
            "Keep away from moisture.",
            "Keep out of reach of children.",
            "Burn incense in a suitable holder.",
            "Never leave burning incense unattended."
        ]
    }
},
    ratnaIncense10: {
        id: "EM-INCENSE-004",
        hsn: "33074100",
        gstRate: 5,
        name: "Ratna Incense 10 Inch",
        price: 250,
        stock: 20,
        category: "Incense & Herbal Products",
        collection: "incense",

        packOptions: [
            { label: "1 pc", quantity: 1, price: 250 },
            { label: "5 pcs", quantity: 5, price: 1149 }
        ],

        wholesale: true,

        images: [
            "ratna-incense-10-1.jpg",
            "ratna-incense-10-2.jpg",
            "ratna-incense-10-3.jpg"
        ],

        description:
            "Ratna Incense 10 Inch is a traditional incense inspired by the rich cultural incense traditions of the Himalayas. Ideal for meditation, prayer, relaxation and creating a peaceful atmosphere at home or work.",

        details: {
            productDetails: [
                ["Product Type", "Ratna Incense"],
                ["Size", "10 Inch"],
                ["Available Packs", "1 pc and 5 pcs"],
                ["Suitable For", "Meditation, prayer, relaxation and home use"],
                ["Usage", "Ideal for creating a peaceful and calming atmosphere"]
            ],

            careInstructions: [
                "Store in a cool, dry place.",
                "Keep away from moisture and direct sunlight.",
                "Keep out of reach of children and pets.",
                "Burn incense in a suitable incense holder.",
                "Never leave burning incense unattended."
            ]
        }
    },

    prayerFlagLarge: {
        id: "EM-FLAG-001",
        name: "Prayer Flag Large (Green Tara)",
        price: 119,
        stock: 50,
        category: "Prayer Flags",
        collection: "traditional",
        optionTitle: "Choose Quality",
        packOptions: [
            { label: "Standard", quantity: 1, price: 119 },
            { label: "Premium", quantity: 1, price: 159 }
        ],
        wholesale: true,
        images: [
            "prayer-flag-large-1.jpg",
            "prayer-flag-large-2.jpg",
            "prayer-flag-large-3.jpg",
            "prayer-flag-large-4.jpg"
        ],
        description:
            "Large Tibetan prayer flags printed with Green Tara and traditional Tibetan prayers. One string of 10 cotton flags in the five traditional colours, made to be hung where the wind can carry their blessings. Choose Standard or Premium quality: Premium has better fabric and a sharper print.",
        details: {
            productDetails: [
                ["Product Type", "Tibetan Prayer Flags (one string)"],
                ["Flags per String", "10 flags in 5 traditional colours (blue, white, red, green, yellow), repeated twice"],
                ["Flag Size", "Approx. 39 × 25 cm"],
                ["Total Length", "Approx. 250 cm (2.5 m)"],
                ["Available Qualities", "Standard and Premium (Premium has better fabric and sharper print)"],
                ["Suitable For", "Homes, rooftops, balconies, prayer rooms, shops and vehicles"]
            ],
            careInstructions: [
                "Hang in a clean, high place such as a rooftop, balcony, window, doorway or vehicle.",
                "Avoid placing prayer flags on the floor or stepping over them.",
                "Colours will gently fade outdoors with sun and wind; this is traditional and expected.",
                "When replacing old flags, take them down respectfully."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    prayerFlagMedium: {
        id: "EM-FLAG-002",
        name: "Prayer Flag Medium (Wind Horse)",
        price: 99,
        stock: 50,
        category: "Prayer Flags",
        collection: "traditional",
        optionTitle: "Choose Quality",
        packOptions: [
            { label: "Standard", quantity: 1, price: 99 },
            { label: "Premium", quantity: 1, price: 120 }
        ],
        wholesale: true,
        images: [
            "prayer-flag-medium-1.jpg",
            "prayer-flag-medium-2.jpg",
            "prayer-flag-medium-3.jpg",
            "prayer-flag-medium-4.jpg"
        ],
        description:
            "Medium Tibetan prayer flags printed with the Wind Horse (Lungta) and traditional Tibetan prayers. One string of 10 cotton flags in the five traditional colours, with a loop at each end for easy hanging. Choose Standard or Premium quality: Premium has better fabric and a sharper print.",
        details: {
            productDetails: [
                ["Product Type", "Tibetan Prayer Flags (one string)"],
                ["Flags per String", "10 flags in 5 traditional colours (blue, white, red, green, yellow), repeated twice"],
                ["Flag Size", "Approx. 23 × 19 cm"],
                ["Total Length", "Approx. 237 cm (2.37 m)"],
                ["Available Qualities", "Standard and Premium (Premium has better fabric and sharper print)"],
                ["Suitable For", "Homes, rooftops, balconies, prayer rooms, shops and vehicles"]
            ],
            careInstructions: [
                "Hang in a clean, high place such as a rooftop, balcony, window, doorway or vehicle.",
                "Avoid placing prayer flags on the floor or stepping over them.",
                "Colours will gently fade outdoors with sun and wind; this is traditional and expected.",
                "When replacing old flags, take them down respectfully."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    prayerFlagSmall90: {
        id: "EM-FLAG-003",
        name: "Prayer Flag Small (Om Mani) 90 cm",
        price: 100,
        stock: 50,
        category: "Prayer Flags",
        collection: "traditional",
        featured: true,
        optionTitle: "Choose Option",
        packOptions: [
            { label: "1 string", quantity: 1, price: 100 }
        ],
        wholesale: true,
        images: [
            "om-mani-90-1.jpg",
            "om-mani-90-2.jpg",
            "om-mani-size-chart.jpg"
        ],
        description:
            "Om Mani Padme Hum prayer flags, each flag printed with one syllable of the mantra in Tibetan script with its English name. One string of 10 flags in the five traditional colours. A great size for car windows, doorways, windows and small spaces.",
        details: {
            productDetails: [
                ["Product Type", "Om Mani Padme Hum Prayer Flags (one string)"],
                ["Flags per String", "10 flags in 5 colours (blue, white, red, green, yellow), repeated twice"],
                ["Flag Size", "Approx. 12 × 9 cm"],
                ["Total Length", "Approx. 90 cm"],
                ["Suitable For", "Car windows, doorways, windows, shops and small spaces"]
            ],
            careInstructions: [
                "Hang in a clean, high place such as a rooftop, balcony, window, doorway or vehicle.",
                "Avoid placing prayer flags on the floor or stepping over them.",
                "Colours will gently fade outdoors with sun and wind; this is traditional and expected.",
                "When replacing old flags, take them down respectfully."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    prayerFlagSmall73: {
        id: "EM-FLAG-004",
        name: "Prayer Flag Small (Om Mani) 73 cm",
        price: 85,
        stock: 50,
        category: "Prayer Flags",
        collection: "traditional",
        optionTitle: "Choose Option",
        packOptions: [
            { label: "1 string", quantity: 1, price: 85 }
        ],
        wholesale: true,
        images: [
            "om-mani-73-1.jpg",
            "om-mani-73-2.jpg",
            "om-mani-size-chart.jpg"
        ],
        description:
            "Om Mani Padme Hum prayer flags, each flag printed with one syllable of the mantra in Tibetan script with its English name. One string of 10 flags in the five traditional colours. A handy size for bikes, cars, windows and desks.",
        details: {
            productDetails: [
                ["Product Type", "Om Mani Padme Hum Prayer Flags (one string)"],
                ["Flags per String", "10 flags in 5 colours (blue, white, red, green, yellow), repeated twice"],
                ["Flag Size", "Approx. 10 × 7 cm"],
                ["Total Length", "Approx. 73 cm"],
                ["Suitable For", "Motorbikes, cars, windows, desks and small spaces"]
            ],
            careInstructions: [
                "Hang in a clean, high place such as a rooftop, balcony, window, doorway or vehicle.",
                "Avoid placing prayer flags on the floor or stepping over them.",
                "Colours will gently fade outdoors with sun and wind; this is traditional and expected.",
                "When replacing old flags, take them down respectfully."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    prayerFlagMini55: {
        id: "EM-FLAG-005",
        name: "Prayer Flag Mini (Om Mani) 55 cm",
        price: 75,
        stock: 50,
        category: "Prayer Flags",
        collection: "traditional",
        optionTitle: "Choose Option",
        packOptions: [
            { label: "1 string", quantity: 1, price: 75 }
        ],
        wholesale: true,
        images: [
            "om-mani-55-1.jpg",
            "om-mani-size-chart.jpg"
        ],
        description:
            "Om Mani Padme Hum prayer flags, each flag printed with one syllable of the mantra in Tibetan script with its English name. One string of 10 flags in the five traditional colours. A mini size for car dashboards, mirrors, shelves and altars.",
        details: {
            productDetails: [
                ["Product Type", "Om Mani Padme Hum Prayer Flags (one string)"],
                ["Flags per String", "10 flags in 5 colours (blue, white, red, green, yellow), repeated twice"],
                ["Flag Size", "Approx. 6.5 × 5 cm"],
                ["Total Length", "Approx. 55 cm"],
                ["Suitable For", "Car mirrors and dashboards, shelves, altars and desks"]
            ],
            careInstructions: [
                "Hang in a clean, high place such as a rooftop, balcony, window, doorway or vehicle.",
                "Avoid placing prayer flags on the floor or stepping over them.",
                "Colours will gently fade outdoors with sun and wind; this is traditional and expected.",
                "When replacing old flags, take them down respectfully."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    prayerFlagMini43: {
        id: "EM-FLAG-006",
        name: "Prayer Flag Mini (Om Mani) 43 cm",
        price: 50,
        stock: 50,
        category: "Prayer Flags",
        collection: "traditional",
        optionTitle: "Choose Option",
        packOptions: [
            { label: "1 string", quantity: 1, price: 50 }
        ],
        wholesale: true,
        images: [
            "om-mani-43-1.jpg",
            "om-mani-size-chart.jpg"
        ],
        description:
            "Om Mani Padme Hum prayer flags, each flag printed with one syllable of the mantra in Tibetan script with its English name. One string of 10 flags in the five traditional colours. Our smallest size, perfect for car mirrors, shelves, altars and gifts.",
        details: {
            productDetails: [
                ["Product Type", "Om Mani Padme Hum Prayer Flags (one string)"],
                ["Flags per String", "10 flags in 5 colours (blue, white, red, green, yellow), repeated twice"],
                ["Flag Size", "Approx. 5.5 × 3.8 cm"],
                ["Total Length", "Approx. 43 cm"],
                ["Suitable For", "Car mirrors, shelves, altars, desks and gifts"]
            ],
            careInstructions: [
                "Hang in a clean, high place such as a rooftop, balcony, window, doorway or vehicle.",
                "Avoid placing prayer flags on the floor or stepping over them.",
                "Colours will gently fade outdoors with sun and wind; this is traditional and expected.",
                "When replacing old flags, take them down respectfully."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    urdo: {
        id: "EM-TRAD-001",
        name: "Handwoven Tibetan Urdo (Yak Herder's Sling)",
        price: 1500,
        stock: 10,
        category: "Tibetan Collection",
        collection: "traditional",
        wholesale: false,
        images: [
            "urdo-1.jpg",
            "urdo-2.jpg"
        ],
        description:
            "A handwoven Tibetan urdo, the traditional sling carried by herders on the high Himalayan grasslands to guide their yaks and sheep. Woven by hand in bold black-and-white patterns, it is a striking piece of nomadic heritage to display at home or give as a meaningful gift.",
        details: {
            productDetails: [
                ["Product Type", "Traditional Tibetan Urdo (Yak Herder's Sling)"],
                ["Making", "Handwoven"],
                ["Design", "Traditional black-and-white woven patterns"],
                ["Suitable For", "Display, collection and gifting"]
            ],
            careInstructions: [
                "Store in a dry place away from moisture.",
                "Clean gently by hand; do not machine wash.",
                "Keep out of reach of children."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    eightSymbolsHanging: {
        id: "EM-DECOR-001",
        name: "Embroidered Eight Auspicious Symbols Pocket Wall Hanging (Set of 2)",
        price: 769,
        stock: 10,
        category: "Wall Hangings",
        collection: "home-decor",
        featured: true,
        wholesale: true,
        images: [
            "eight-symbols-hanging-1.jpg",
            "eight-symbols-hanging-2.jpg",
            "eight-symbols-hanging-3.jpg"
        ],
        description:
            "A pair of Tibetan pocket wall hangings, each with four fabric pockets embroidered with the eight auspicious symbols of Buddhism, the Ashtamangala, believed to bring good fortune, protection and blessings. The pockets hold letters, keys, cards, small notes or prayer items, so the piece works as decoration and as storage. It has cream fabric, a traditional woven border, a five-colour tassel fringe and brass-capped hanging rods. It suits an entrance, a study, a living room or a shrine room.",
        details: {
            productDetails: [
                ["Set Includes", "2 wall hangings"],
                ["Size", "33 × 8 inches each (approx. 84 × 20 cm)"],
                ["Pockets", "4 per hanging, 8 in total"],
                ["Symbols", "Conch, Endless Knot, Victory Banner, Dharma Wheel, Parasol, Golden Fish, Lotus, Treasure Vase"],
                ["Finish", "Embroidered on cream fabric, woven Tibetan border, brass-capped rods, five-colour fringe"],
                ["Suitable For", "Entrances, studies, living rooms and shrine rooms"]
            ],
            careInstructions: [
                "Dust gently with a soft dry cloth or brush.",
                "Spot clean only with a slightly damp cloth; do not machine wash or soak.",
                "Do not iron over the embroidery.",
                "Keep away from long periods of strong direct sunlight to protect the colours."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    quoteHangingMeaning: {
        id: "EM-DECOR-002",
        name: "Dalai Lama Quote Pocket Wall Hanging – The True Meaning of Life",
        price: 499,
        stock: 10,
        category: "Wall Hangings",
        collection: "home-decor",
        wholesale: true,
        images: [
            "quote-hanging-meaning-1.jpg",
            "quote-hanging-meaning-2.jpg",
            "quote-hanging-meaning-3.jpg"
        ],
        description:
            "A Tibetan wall hanging with The True Meaning of Life, a quote from His Holiness the 14th Dalai Lama, printed on a cream canvas panel above two silk pockets embroidered with auspicious Buddhist symbols. The pockets hold letters, cards, keys or small keepsakes, so the piece works as decoration and as storage. It has a maroon and gold brocade border, a brass-capped hanging rod and a five-colour fringe in the prayer flag colours. Price is for one hanging; it is also available in The Paradox of Our Age design.",
        details: {
            productDetails: [
                ["Product Type", "Tibetan Pocket Wall Hanging (sold singly)"],
                ["Size", "29 × 7.4 inches (approx. 74 × 19 cm)"],
                ["Design", "The True Meaning of Life — maroon border, green parasol and brown endless knot pockets"],
                ["Pockets", "2 embroidered silk pockets"],
                ["Quote", "His Holiness the 14th Dalai Lama, printed on cream canvas"],
                ["Finish", "Gold brocade border, brass-capped hanging rod, five-colour fringe"],
                ["Suitable For", "Homes, offices, studies, meditation spaces and gifting"]
            ],
            careInstructions: [
                "Dust gently with a soft dry cloth or brush.",
                "Spot clean only with a slightly damp cloth; do not machine wash or soak.",
                "Do not iron over the embroidery.",
                "Keep away from long periods of strong direct sunlight to protect the colours."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    quoteHangingParadox: {
        id: "EM-DECOR-003",
        name: "Dalai Lama Quote Pocket Wall Hanging – The Paradox of Our Age",
        price: 499,
        stock: 10,
        category: "Wall Hangings",
        collection: "home-decor",
        wholesale: true,
        images: [
"quote-hanging-paradox-3.jpg"
        ],
        description:
            "A Tibetan wall hanging with The Paradox of Our Age, a quote from His Holiness the 14th Dalai Lama, printed on a cream canvas panel above two silk pockets embroidered with auspicious Buddhist symbols. The pockets hold letters, cards, keys or small keepsakes, so the piece works as decoration and as storage. It has a yellow and gold brocade border, a brass-capped hanging rod and a five-colour fringe in the prayer flag colours. Price is for one hanging; it is also available in The True Meaning of Life design.",
        details: {
            productDetails: [
                ["Product Type", "Tibetan Pocket Wall Hanging (sold singly)"],
                ["Size", "29 × 7.4 inches (approx. 74 × 19 cm)"],
                ["Design", "The Paradox of Our Age — yellow border, yellow victory banner and navy dharma wheel pockets"],
                ["Pockets", "2 embroidered silk pockets"],
                ["Quote", "His Holiness the 14th Dalai Lama, printed on cream canvas"],
                ["Finish", "Gold brocade border, brass-capped hanging rod, five-colour fringe"],
                ["Suitable For", "Homes, offices, studies, meditation spaces and gifting"]
            ],
            careInstructions: [
                "Dust gently with a soft dry cloth or brush.",
                "Spot clean only with a slightly damp cloth; do not machine wash or soak.",
                "Do not iron over the embroidery.",
                "Keep away from long periods of strong direct sunlight to protect the colours."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    varsityJacket: {
        id: "EM-APPAREL-001",
        name: "Tibetan Embroidered Varsity Jacket – Maroon",
        price: 5999,
        stock: 3,
        category: "Clothing",
        collection: "lifestyle",
        featured: true,
        optionTitle: "Choose Size",
        packOptions: [
            { label: "Size M", quantity: 1, price: 5999, available: false },
            { label: "Size L", quantity: 1, price: 5999 },
            { label: "Size XL", quantity: 1, price: 5999, available: false }
        ],
        wholesale: false,
        images: [
            "jacket-1.jpg",
            "jacket-2.jpg",
            "jacket-3.jpg",
            "jacket-4.jpg"
        ],
        description:
            "A maroon varsity jacket that brings Tibetan heritage into modern streetwear. The front carries Tibetan script embroidery with a signature-style logo over an endless knot, and the back features a large embroidered crest built around the endless knot. Finished with snap buttons, striped ribbed collar, cuffs and hem, and grey arrow details on the pockets. Currently available in size L only; only 3 pieces in this batch.",
        details: {
            productDetails: [
                ["Product Type", "Varsity / Bomber Jacket"],
                ["Colour", "Maroon with grey and red stripes"],
                ["Front", "Tibetan script embroidery with signature-style logo over an endless knot"],
                ["Back", "Large embroidered endless knot crest"],
                ["Details", "Snap buttons, striped ribbed collar, cuffs and hem, arrow pocket trims"],
                ["Available Size", "L (M and XL not available for now)"]
            ],
            careInstructions: [
                "Dry clean recommended to protect the embroidery.",
                "Do not bleach.",
                "Iron on low heat from the inside; do not iron over the embroidery.",
                "Hang on a wide hanger to keep the shoulders in shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    varsityJacketMaroonSleeve: {
        id: "EM-APPAREL-002",
        name: "Tibetan Script Varsity Jacket – Black & Maroon",
        price: 5999,
        stock: 3,
        category: "Clothing",
        collection: "lifestyle",
        optionTitle: "Choose Size",
        packOptions: [
            { label: "Size M", quantity: 1, price: 5999, available: false },
            { label: "Size L", quantity: 1, price: 5999 },
            { label: "Size XL", quantity: 1, price: 5999, available: false }
        ],
        wholesale: false,
        images: [
            "jacket-maroon-sleeve-1.jpg",
            "jacket-maroon-sleeve-2.jpg",
            "jacket-maroon-sleeve-3.jpg",
            "jacket-maroon-sleeve-4.jpg"
        ],
        description:
            "A classic varsity jacket in black with maroon leather-look sleeves, finished with Tibetan touches. The chest carries embroidered script logos framed by red ornamental motifs, and the back shows two lines of flowing Tibetan calligraphy in red and white. Snap buttons, striped ribbed collar, cuffs and hem. Currently available in size L only; only 3 pieces in this batch.",
        details: {
            productDetails: [
                ["Product Type", "Varsity Jacket"],
                ["Colour", "Black body with maroon sleeves"],
                ["Sleeves", "Maroon leather-look"],
                ["Front", "Embroidered script logos with red ornamental motifs"],
                ["Back", "Two lines of Tibetan calligraphy embroidery"],
                ["Details", "Snap buttons, striped ribbed collar, cuffs and hem"],
                ["Available Size", "L (M and XL not available for now)"]
            ],
            careInstructions: [
                "Dry clean recommended to protect the embroidery and patches.",
                "Do not bleach.",
                "Iron on low heat from the inside; do not iron over embroidery, patches or leather.",
                "Hang on a wide hanger to keep the shoulders in shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    varsityJacketLetters: {
        id: "EM-APPAREL-003",
        name: "Tibetan Letters Varsity Jacket – Black",
        price: 5999,
        stock: 3,
        category: "Clothing",
        collection: "lifestyle",
        optionTitle: "Choose Size",
        packOptions: [
            { label: "Size M", quantity: 1, price: 5999, available: false },
            { label: "Size L", quantity: 1, price: 5999 },
            { label: "Size XL", quantity: 1, price: 5999, available: false }
        ],
        wholesale: false,
        images: [
            "jacket-letters-1.jpg",
            "jacket-letters-2.jpg",
            "jacket-letters-3.jpg",
            "jacket-letters-4.jpg"
        ],
        description:
            "An all-black varsity jacket with black leather-look sleeves that celebrates the Tibetan alphabet. The front has a large grey Tibetan letter with pink textured script across the chest, and the back is scattered with colourful embroidered Tibetan letters. Snap buttons and ribbed collar, cuffs and hem. Currently available in size L only; only 3 pieces in this batch.",
        details: {
            productDetails: [
                ["Product Type", "Varsity Jacket"],
                ["Colour", "Black"],
                ["Sleeves", "Black leather-look"],
                ["Front", "Large grey Tibetan letter patch with pink textured script"],
                ["Back", "Colourful embroidered Tibetan alphabet letters"],
                ["Details", "Snap buttons, ribbed collar, cuffs and hem"],
                ["Available Size", "L (M and XL not available for now)"]
            ],
            careInstructions: [
                "Dry clean recommended to protect the embroidery and patches.",
                "Do not bleach.",
                "Iron on low heat from the inside; do not iron over embroidery, patches or leather.",
                "Hang on a wide hanger to keep the shoulders in shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    varsityJacketWindHorse: {
        id: "EM-APPAREL-004",
        name: "Wind Horse Varsity Jacket – Black",
        price: 5999,
        stock: 3,
        category: "Clothing",
        collection: "lifestyle",
        optionTitle: "Choose Size",
        packOptions: [
            { label: "Size M", quantity: 1, price: 5999, available: false },
            { label: "Size L", quantity: 1, price: 5999 },
            { label: "Size XL", quantity: 1, price: 5999, available: false }
        ],
        wholesale: false,
        images: [
            "jacket-windhorse-1.jpg",
            "jacket-windhorse-2.jpg",
            "jacket-windhorse-3.jpg",
            "jacket-windhorse-4.jpg"
        ],
        description:
            "A black varsity jacket built around the Wind Horse (Lungta), the Tibetan symbol of good fortune. The back features a large embroidered Wind Horse surrounded by flames with a line of Tibetan script, the front has large grey Tibetan letter patches and a horse emblem, and one sleeve carries a column of endless knots. Gold snap buttons and ribbed collar, cuffs and hem. Currently available in size L only; only 3 pieces in this batch.",
        details: {
            productDetails: [
                ["Product Type", "Varsity Jacket"],
                ["Colour", "Black with grey embroidery"],
                ["Front", "Large grey Tibetan letter patches and Wind Horse emblem"],
                ["Back", "Large embroidered Wind Horse with flames and Tibetan script"],
                ["Sleeves", "Endless knot embroidery on one sleeve, script panel on the other"],
                ["Details", "Gold snap buttons, ribbed collar, cuffs and hem"],
                ["Available Size", "L (M and XL not available for now)"]
            ],
            careInstructions: [
                "Dry clean recommended to protect the embroidery and patches.",
                "Do not bleach.",
                "Iron on low heat from the inside; do not iron over embroidery, patches or leather.",
                "Hang on a wide hanger to keep the shoulders in shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    /* ---------- Men-Tsee-Khang (SORIG) products ----------
       Price = Men-Tsee-Khang price + 55%, rounded. Stock 10 each.
       Products using mtk-photo-coming-soon.jpg still need a real photo. */

    mtkLoongTea: {
        "id": "EM-MTK-001",
        "gstRate": 5,
        "name": "SORIG Loong Tea",
        "price": 279,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "40 g",
                "quantity": 1,
                "price": 279
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-loong-tea.jpg"
        ],
        "description": "A Sowa Rigpa herbal tea traditionally used to calm 'Loong' (wind) imbalance — linked with restlessness, poor sleep, back ache and low appetite, often from overthinking, irregular sleep or skipped meals.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "40 g"
                ],
                [
                    "Ingredients",
                    "Wild rose, caraway, nutmeg, star anise, ginger, long pepper"
                ],
                [
                    "How to Use",
                    "Pour hot water over one tea bag and steep a few minutes. Drink plain or with jaggery or a pinch of salt — best in the evening after a busy day."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTripaTea: {
        "id": "EM-MTK-002",
        "gstRate": 5,
        "name": "SORIG Tripa Tea",
        "price": 264,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "40 g",
                "quantity": 1,
                "price": 264
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-tripa-tea.jpg"
        ],
        "description": "A refreshing, cooling herbal tea for 'Tripa' (bile) imbalance. Traditionally taken for headache, nausea, bitter taste, low appetite, excess thirst, body heat and sweating.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "40 g"
                ],
                [
                    "Ingredients",
                    "Two-flowered raspberry, Symplocos, caraway, tea leaves, wild rose, safflower, mint, liquorice"
                ],
                [
                    "How to Use",
                    "Steep one tea bag in hot water for about 2 minutes. Best in the afternoon or late night; add a teaspoon of rock sugar when symptoms appear."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkBaekanTea: {
        "id": "EM-MTK-003",
        "gstRate": 5,
        "name": "SORIG Baekan Tea",
        "price": 264,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "40 g",
                "quantity": 1,
                "price": 264
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-baekan-tea.jpg"
        ],
        "description": "A warming herbal tea for 'Baekan' (phlegm) imbalance — weak digestion, feeling cold, indigestion, heaviness and lethargy, often from cold foods, sweets and damp weather.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "40 g"
                ],
                [
                    "Ingredients",
                    "Pomegranate, ajwain (carom), black cumin, ginger, tea leaves, cardamom, cinnamon"
                ],
                [
                    "How to Use",
                    "Pour hot water over one tea bag and infuse a few minutes. Drink plain or with a little honey or salt — best in the morning."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkRaabGaYangzinTeaEverydayTea: {
        "id": "EM-MTK-004",
        "gstRate": 5,
        "name": "SORIG Raab-Ga-Yangzin Tea-Everyday Tea",
        "price": 248,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "40 g",
                "quantity": 1,
                "price": 248
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-raab-ga-yangzin-tea-everyday-tea.jpg"
        ],
        "description": "A gentle everyday herbal tea for all ages. Helps balance the body's energies, aids digestion, helps keep colds and flu away and makes a refreshing drink any time of day.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "40 g"
                ],
                [
                    "Ingredients",
                    "Red currant (Rubus), Symplocos, safflower, cardamom, ginger, wild rose"
                ],
                [
                    "How to Use",
                    "Pour hot water over one tea bag and steep a few minutes. Drink plain or with sugar or salt."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkRaabGaYangzinTeaTeaPouch: {
        "id": "EM-MTK-005",
        "gstRate": 5,
        "name": "SORIG Raab-Ga-Yangzin Tea-Tea Pouch",
        "price": 186,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "75 g",
                "quantity": 1,
                "price": 186
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-raab-ga-yangzin-tea-everyday-tea.jpg"
        ],
        "description": "A gentle everyday herbal tea for all ages. Helps balance the body's energies, aids digestion, helps keep colds and flu away and makes a refreshing drink any time of day.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "75 g"
                ],
                [
                    "Ingredients",
                    "Red currant (Rubus), Symplocos, safflower, cardamom, ginger, wild rose"
                ],
                [
                    "How to Use",
                    "Pour hot water over one tea bag and steep a few minutes. Drink plain or with sugar or salt."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkGardenTea: {
        "id": "EM-MTK-006",
        "gstRate": 5,
        "name": "SORIG Garden Tea",
        "price": 155,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "40 g",
                "quantity": 1,
                "price": 155
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-garden-tea.jpg"
        ],
        "description": "A soothing spiced herbal tea that helps relieve stress, aids digestion, refreshes the senses and helps protect against colds, flu and sore throat.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "40 g"
                ],
                [
                    "Ingredients",
                    "Tea leaves, clove, ginger, cinnamon, cardamom"
                ],
                [
                    "How to Use",
                    "Steep in hot water and enjoy as a refreshing drink."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTrakSheyTeaHypertensionRegulatingTea: {
        "id": "EM-MTK-007",
        "gstRate": 5,
        "name": "SORIG Trak-Shey Tea-Hypertension Regulating Tea",
        "price": 248,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "50 g",
                "quantity": 1,
                "price": 248
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-trak-shey-tea-hypertension-regulating-tea.jpg"
        ],
        "description": "A Sowa Rigpa herbal tea that supports healthy circulation and sound sleep, and helps ease upper back pain, stiff neck, headache, dry mouth and numbness in the limbs.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "50 g"
                ],
                [
                    "Ingredients",
                    "Red currant (Rubus), wild rose, Malabar nut, Corydalis, Indian acacia, amla, Dracocephalum, liquorice"
                ],
                [
                    "How to Use",
                    "Steep one tea bag in hot water. Best in the afternoon, or any time symptoms appear. A little sugar may be added."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkZaKhuCheeNyiiTeaDiabetesCareTea: {
        "id": "EM-MTK-008",
        "gstRate": 5,
        "name": "SORIG Za-Khu-Chee-Nyii Tea-Diabetes Care Tea",
        "price": 248,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "50 g",
                "quantity": 1,
                "price": 248
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-za-khu-chee-nyii-tea-diabetes-care-tea.jpg"
        ],
        "description": "A Sowa Rigpa herbal tea traditionally used to support healthy blood sugar balance, digestion, appetite and sound sleep, and to ease dry mouth, frequent urination and burning palms and soles.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "50 g"
                ],
                [
                    "Ingredients",
                    "Tea leaves, Xanthium, Indian acacia, Indian barberry, amla, turmeric"
                ],
                [
                    "How to Use",
                    "Place one tea bag in a cup and pour hot water over it. Best in the morning; a little honey may be added."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkOogmiDaewaeMenjaRespiratoryCareTea: {
        "id": "EM-MTK-009",
        "gstRate": 5,
        "name": "SORIG Oogmi-Daewae-Menja-Respiratory Care Tea",
        "price": 171,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "15 g",
                "quantity": 1,
                "price": 171
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-oogmi-daewae-menja-respiratory-care-tea.jpg"
        ],
        "description": "A Sowa Rigpa herbal tea for the respiratory system — traditionally taken for colds, chest congestion, cough, breathlessness, heavy sweating and general weakness.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "15 g"
                ],
                [
                    "Ingredients",
                    "Gentian, Rhodiola, Selinum, cinnamon, clove, Artemisia, Phlomis, liquorice, black cardamom, grapes"
                ],
                [
                    "How to Use",
                    "Steep one tea bag in hot water."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkShangDruumMenjaPilesReliefTea: {
        "id": "EM-MTK-010",
        "gstRate": 5,
        "name": "SORIG Shang-Druum-Menja-Piles Relief Tea",
        "price": 147,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "15 g",
                "quantity": 1,
                "price": 147
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-shang-druum-menja-piles-relief-tea.jpg"
        ],
        "description": "A Sowa Rigpa herbal tea traditionally used to reduce bloating and inflammation linked with digestive upsets and piles (haemorrhoids).",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "15 g"
                ],
                [
                    "Ingredients",
                    "Pine, Tribulus, ashwagandha, kurchi, Clematis, false black pepper (Embelia), Selaginella, capsicum"
                ],
                [
                    "How to Use",
                    "Steep one tea bag in hot water."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkDruumBueMenjaArthritisReliefTea: {
        "id": "EM-MTK-011",
        "gstRate": 5,
        "name": "SORIG Druum-Bue-Menja-Arthritis Relief Tea",
        "price": 147,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "15 g",
                "quantity": 1,
                "price": 147
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-druum-bue-menja-arthritis-relief-tea.jpg"
        ],
        "description": "A Sowa Rigpa herbal tea traditionally used for joint pain, swelling, stiffness and restricted movement, by supporting kidney function and balancing blood and Loong.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "15 g"
                ],
                [
                    "Ingredients",
                    "Tribulus, Sichuan pepper, giloy (Tinospora), Indian acacia"
                ],
                [
                    "How to Use",
                    "Boil, or steep one tea bag in hot water for 2 minutes. 1–2 tea bags a day, or as directed by a physician."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTobkayMenjaTonicTea: {
        "id": "EM-MTK-012",
        "gstRate": 5,
        "name": "SORIG Tobkay-Menja-Tonic Tea",
        "price": 178,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "15 g",
                "quantity": 1,
                "price": 178
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-tobkay-menja-tonic-tea.jpg"
        ],
        "description": "A Sowa Rigpa tonic tea traditionally taken to build strength and vitality, support long life, improve complexion and help with early wrinkles and greying.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "15 g"
                ],
                [
                    "Ingredients",
                    "Ashwagandha, Tribulus, clove, cardamom, areca nut, Polygonatum, shatavari, rhubarb root"
                ],
                [
                    "How to Use",
                    "Steep one tea bag in hot water."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkNyiingNaeMenjaHeartCareTea: {
        "id": "EM-MTK-013",
        "gstRate": 5,
        "name": "SORIG Nyiing-Nae-Menja-Heart Care Tea",
        "price": 178,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "15 g",
                "quantity": 1,
                "price": 178
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-nyiing-nae-menja-heart-care-tea.jpg"
        ],
        "description": "A Sowa Rigpa herbal tea traditionally used to support heart health and circulation, and to calm palpitations and restlessness.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "15 g"
                ],
                [
                    "Ingredients",
                    "Caraway, Polygonatum, garlic, sundew (Drosera), nutmeg"
                ],
                [
                    "How to Use",
                    "Steep one tea bag in hot water."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkLoongTsabMenjaWomenWellnessTea: {
        "id": "EM-MTK-014",
        "gstRate": 5,
        "name": "SORIG Loong-Tsab-Menja-Women Wellness Tea",
        "price": 186,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "15 g",
                "quantity": 1,
                "price": 186
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-loong-tsab-menja-women-wellness-tea.jpg"
        ],
        "description": "A Sowa Rigpa herbal tea for women's wellness — traditionally used for irregular periods, lower-abdominal and hip pain, low energy, poor memory and stress.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "15 g"
                ],
                [
                    "Ingredients",
                    "Rhubarb root, ashwagandha, Polygonatum, Tribulus, Abrus, nutmeg"
                ],
                [
                    "How to Use",
                    "Steep one tea bag in hot water."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkMiggiNuepaSowaeMenjaEyeCareTea: {
        "id": "EM-MTK-015",
        "gstRate": 5,
        "name": "SORIG Miggi-Nuepa Sowae Menja-Eye Care Tea",
        "price": 147,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "15 g",
                "quantity": 1,
                "price": 147
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-miggi-nuepa-sowae-menja-eye-care-tea.jpg"
        ],
        "description": "A Sowa Rigpa herbal tea traditionally taken to support healthy eyesight and relieve everyday eye strain and eye pain.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "15 g"
                ],
                [
                    "Ingredients",
                    "Safflower, caraway, carrot, corn, chebulic myrobalan"
                ],
                [
                    "How to Use",
                    "Pour hot water over one tea bag and steep until the colour comes out. Drink plain or with a pinch of sugar, any time."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkGonaeSelwaeMenjaHeadacheReliefTea: {
        "id": "EM-MTK-016",
        "gstRate": 5,
        "name": "SORIG Gonae-Selwae Menja-Headache Relief Tea",
        "price": 147,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "15 g",
                "quantity": 1,
                "price": 147
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-gonae-selwae-menja-headache-relief-tea.jpg"
        ],
        "description": "A Sowa Rigpa herbal tea traditionally used to relieve headache, dizziness and migraine, and to refresh body and mind.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "15 g"
                ],
                [
                    "Ingredients",
                    "Chebulic myrobalan, wild rose, Malabar nut, star anise, nutmeg"
                ],
                [
                    "How to Use",
                    "Pour hot water over one tea bag and steep until the colour comes out. Drink plain or with a pinch of sugar, any time."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkLungSoothingTeaForLungInflammationRelief: {
        "id": "EM-MTK-017",
        "gstRate": 5,
        "name": "SORIG Lung Soothing Tea-For Lung Inflammation Relief",
        "price": 155,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Teas",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "15 g",
                "quantity": 1,
                "price": 155
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-lung-soothing-tea-for-lung-inflammation-relief.jpg"
        ],
        "description": "A Sowa Rigpa herbal tea that supports healthy lung function and easier breathing, and may ease upper back pain. Especially used for cough and fever from a chest infection.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "15 g"
                ],
                [
                    "How to Use",
                    "Steep one tea bag in hot water."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTobmeenChudueGyatsoHealthTonic: {
        "id": "EM-MTK-018",
        "gstRate": 5,
        "name": "SORIG Tobmeen Chudue Gyatso (Health Tonic)",
        "price": 837,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "60 g",
                "quantity": 1,
                "price": 837
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-tobmeen-chudue-gyatso-health-tonic.jpg"
        ],
        "description": "A Sowa Rigpa health tonic that supports strength, vitality and the senses, and helps with long-term tiredness. Traditionally used to maintain 'kidney warmth'.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "60 g"
                ],
                [
                    "Ingredients",
                    "Ashwagandha, liquorice, cardamom, clove, safflower, amla, Asparagus, long pepper"
                ],
                [
                    "How to Use",
                    "Take with warm boiled milk or warm water."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTobmeenChudueGyatsoHealthTonic20Sachets: {
        "id": "EM-MTK-019",
        "gstRate": 5,
        "name": "SORIG Tobmeen Chudue Gyatso (Health Tonic-20 Sachets)",
        "price": 558,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "40 g",
                "quantity": 1,
                "price": 558
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-tobmeen-chudue-gyatso-health-tonic.jpg"
        ],
        "description": "A Sowa Rigpa health tonic that supports strength, vitality and the senses, and helps with long-term tiredness. Traditionally used to maintain 'kidney warmth'.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "40 g"
                ],
                [
                    "Ingredients",
                    "Ashwagandha, liquorice, cardamom, clove, safflower, amla, Asparagus, long pepper"
                ],
                [
                    "How to Use",
                    "Take with warm boiled milk or warm water."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkHealthCandy: {
        "id": "EM-MTK-020",
        "gstRate": 5,
        "name": "SORIG Health Candy",
        "price": 271,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "100 g",
                "quantity": 1,
                "price": 271
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-health-candy.jpg"
        ],
        "description": "A Sowa Rigpa herbal candy that boosts energy, improves complexion, supports digestion and helps with lung, liver and stomach complaints.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "100 g"
                ],
                [
                    "Ingredients",
                    "Amla, liquorice, safflower, cardamom, cinnamon, dates, jaggery, honey"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkKaemMeenDashunSlimmingSupplement: {
        "id": "EM-MTK-021",
        "gstRate": 5,
        "name": "SORIG Kaem-Meen Dashun-Slimming Supplement",
        "price": 279,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "60 g",
                "quantity": 1,
                "price": 279
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-kaem-meen-dashun-slimming-supplement.jpg"
        ],
        "description": "A Sowa Rigpa herbal supplement traditionally used alongside diet and exercise to support healthy weight, circulation and blood-sugar balance, and to reduce fatigue and excess mucus.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "60 g"
                ],
                [
                    "Ingredients",
                    "Indian barberry, chebulic, belleric myrobalan, amla, ginger, Embelia, Clematis, honey"
                ],
                [
                    "How to Use",
                    "Use together with a balanced diet and regular exercise."
                ]
            ],
            "careInstructions": [
                "Avoid during cold, fever, low blood pressure or anaemia.",
                "Not for children or pregnant women.",
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkGaayPaSowaeChulenElixirOfRejuvenation: {
        "id": "EM-MTK-022",
        "gstRate": 5,
        "name": "SORIG Gaay-Pa-Sowae-Chulen-Elixir of Rejuvenation",
        "price": 310,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "60 g",
                "quantity": 1,
                "price": 310
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-gaay-pa-sowae-chulen-elixir-of-rejuvenation.jpg"
        ],
        "description": "A Sowa Rigpa rejuvenating elixir traditionally taken to support vigour, a youthful glow, sharp senses, memory and long life.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "60 g"
                ],
                [
                    "Ingredients",
                    "Triphala (chebulic, belleric myrobalan, amla), juniper, rhododendron, Polygonatum, Tribulus, shatavari, cordyceps, sea buckthorn, ginseng, dates, grapes, shilajit, honey"
                ]
            ],
            "careInstructions": [
                "Avoid while suffering from a cold or fever.",
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkChongchenChulenVitalitySupplement: {
        "id": "EM-MTK-023",
        "gstRate": 5,
        "name": "SORIG Chongchen Chulen-Vitality Supplement",
        "price": 295,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "60 g",
                "quantity": 1,
                "price": 295
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-chongchen-chulen-vitality-supplement.jpg"
        ],
        "description": "A Sowa Rigpa nourishing supplement to restore energy after long illness — traditionally used for weakness, breathing trouble, dizziness, hiccups, low appetite and lung complaints.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "60 g"
                ],
                [
                    "Ingredients",
                    "Cinnamon, cardamom, Tanacetum, long pepper, grapes, dates, liquorice"
                ]
            ],
            "careInstructions": [
                "Avoid while suffering from a cold or fever.",
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkLhophelDhutseSharpensIntelligence: {
        "id": "EM-MTK-024",
        "gstRate": 5,
        "name": "SORIG Lhophel Dhutse-Sharpens Intelligence",
        "price": 233,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "60 g",
                "quantity": 1,
                "price": 233
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-lhophel-dhutse-sharpens-intelligence.jpg"
        ],
        "description": "A Sowa Rigpa supplement for children, traditionally given to nourish the child and support memory, intelligence and clear speech.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "60 g"
                ],
                [
                    "Ingredients",
                    "Chebulic myrobalan, ginger, long pepper, black pepper, sweet flag, alum, grapes, dates"
                ],
                [
                    "How to Use",
                    "Under 1 year: half a sachet a week. Over 1 year: one sachet every 3 days."
                ]
            ],
            "careInstructions": [
                "Avoid while suffering from a cold or fever.",
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTsephelDhutseBoostTheLifeSpan: {
        "id": "EM-MTK-025",
        "gstRate": 5,
        "name": "SORIG Tsephel Dhutse-Boost the Life Span",
        "price": 233,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "60 g",
                "quantity": 1,
                "price": 233
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-tsephel-dhutse-boost-the-life-span.jpg"
        ],
        "description": "A Sowa Rigpa 'elixir of life' traditionally taken to boost energy, strengthen immunity and support long life.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "60 g"
                ],
                [
                    "Ingredients",
                    "Mustard seed, sweet flag, rock salt, long pepper, grapes, dates, honey"
                ]
            ],
            "careInstructions": [
                "Avoid while suffering from a cold or fever.",
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkKaemMeenShonnuForSlimness: {
        "id": "EM-MTK-026",
        "gstRate": 5,
        "name": "SORIG Kaem-Meen Shonnu-For Slimness",
        "price": 279,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "60 g",
                "quantity": 1,
                "price": 279
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-kaem-meen-shonnu-for-slimness.jpg"
        ],
        "description": "A Sowa Rigpa slimming supplement traditionally used to support healthy weight, reduce swelling and water retention, relieve tiredness and aid digestion.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "60 g"
                ],
                [
                    "Ingredients",
                    "Rhubarb root, calcite, chebulic myrobalan, amla, Embelia, Clematis, honey"
                ],
                [
                    "How to Use",
                    "One sachet daily with lukewarm water — morning on an empty stomach, or evening. A teaspoon of honey helps."
                ]
            ],
            "careInstructions": [
                "Not for anaemic people, children or pregnant women.",
                "Use with a balanced diet and exercise; avoid heavy, fatty food and daytime naps.",
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkChik: {
        "id": "EM-MTK-027",
        "gstRate": 5,
        "name": "SORIG Men-Chik",
        "price": 428,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "75 g",
                "quantity": 1,
                "price": 428
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-men-chik.jpg"
        ],
        "description": "A Sowa Rigpa herbal digestive that strengthens digestive heat, supports healthy haemoglobin and helps with low blood pressure.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "75 g"
                ],
                [
                    "Ingredients",
                    "Pomegranate, cinnamon, cardamom, long pepper, safflower"
                ],
                [
                    "How to Use",
                    "One sachet half an hour before or after meals, with lukewarm boiled water."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkNee: {
        "id": "EM-MTK-028",
        "gstRate": 5,
        "name": "SORIG Men-Nee",
        "price": 428,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "75 g",
                "quantity": 1,
                "price": 428
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-men-nee.jpg"
        ],
        "description": "A Sowa Rigpa herbal digestive that relieves indigestion, constipation, stomach cramps and vomiting, and improves appetite.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "75 g"
                ],
                [
                    "Ingredients",
                    "Amla, pomegranate, Malabar nut, cardamom, long pepper"
                ],
                [
                    "How to Use",
                    "One sachet half an hour before or after meals, with lukewarm boiled water."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkSoom: {
        "id": "EM-MTK-029",
        "gstRate": 5,
        "name": "SORIG Men-Soom",
        "price": 484,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "75 g",
                "quantity": 1,
                "price": 484
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-men-soom.jpg"
        ],
        "description": "A Sowa Rigpa herbal formula for stomach and chest — traditionally used for stomach upsets, acidity, chest congestion, cough and breathing difficulty.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "75 g"
                ],
                [
                    "How to Use",
                    "One sachet half an hour before or after meals, with lukewarm boiled water."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTrulthangColdFluRelief: {
        "id": "EM-MTK-030",
        "gstRate": 5,
        "name": "SORIG Trulthang (Cold & Flu Relief)",
        "price": 149,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "20 g",
                "quantity": 1,
                "price": 149
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-trulthang-cold-flu-relief.jpg"
        ],
        "description": "A Sowa Rigpa herbal decoction that helps relieve colds, flu and their symptoms and supports the body's immunity.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "20 g"
                ],
                [
                    "Ingredients",
                    "Amla, two-flowered raspberry, Himalayan scape flower, chebulic myrobalan"
                ],
                [
                    "How to Use",
                    "Boil or steep one tea bag in hot water for 2–3 minutes. Take once or twice a day."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkDawoeChinchudChenmoForHealthyLiver: {
        "id": "EM-MTK-031",
        "gstRate": 5,
        "name": "SORIG Dawoe Chinchud Chenmo-For Healthy Liver",
        "price": 465,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "37.2 g",
                "quantity": 1,
                "price": 465
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-dawoe-chinchud-chenmo-for-healthy-liver.jpg"
        ],
        "description": "A traditional Sowa Rigpa formula for liver health — used for liver, stomach and blood complaints and as a regular liver tonic. 30 pills.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "37.2 g"
                ],
                [
                    "How to Use",
                    "One pill an hour before or after meals with lukewarm boiled water, or as directed by a physician."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkGoyuDhunjorForHealthyKidney: {
        "id": "EM-MTK-032",
        "gstRate": 5,
        "name": "SORIG Goyu Dhunjor-For Healthy Kidney",
        "price": 465,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "34 g",
                "quantity": 1,
                "price": 465
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-goyu-dhunjor-for-healthy-kidney.jpg"
        ],
        "description": "A traditional Sowa Rigpa formula for kidney health — used for 'cold' kidney complaints such as pain around the kidneys and waist and frequent urge to urinate. 30 pills.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "34 g"
                ],
                [
                    "Ingredients",
                    "Areca nut, pomegranate, cinnamon, cardamom, long pepper"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkNyigugSumthang: {
        "id": "EM-MTK-033",
        "gstRate": 5,
        "name": "SORIG Nyigug Sumthang",
        "price": 279,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "20 g",
                "quantity": 1,
                "price": 279
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-nyigug-sumthang.jpg"
        ],
        "description": "A Sowa Rigpa herbal blend for good sleep — traditionally used for insomnia and mental unrest linked with Loong imbalance.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "20 g"
                ],
                [
                    "Ingredients",
                    "Cardamom, cumin and other herbs"
                ],
                [
                    "How to Use",
                    "Boil one sachet in water for 5–6 minutes and drink lukewarm."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkSangthelNyerngaForHealthyLungs: {
        "id": "EM-MTK-034",
        "gstRate": 5,
        "name": "SORIG Sangthel Nyernga-For Healthy Lungs",
        "price": 481,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "34.21 g",
                "quantity": 1,
                "price": 481
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-sangthel-nyernga-for-healthy-lungs.jpg"
        ],
        "description": "A classic Sowa Rigpa formula from Men-Tsee-Khang, prepared to traditional Tibetan recipes.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "34.21 g"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkShecheDrukpaNormalizeBowelFunction: {
        "id": "EM-MTK-035",
        "gstRate": 5,
        "name": "SORIG Sheche Drukpa-Normalize Bowel Function",
        "price": 341,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "60 g",
                "quantity": 1,
                "price": 341
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-sheche-drukpa-normalize-bowel-function.jpg"
        ],
        "description": "A traditional Sowa Rigpa formula that normalises bowel function — used for indigestion, constipation, bloating and abdominal pain. 90 pills.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "60 g"
                ],
                [
                    "How to Use",
                    "Crush and take with warm boiled water, half an hour before or after a meal; 3 pills a day."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkLaetraeNgathangSupportsMuscleVascularJointPain: {
        "id": "EM-MTK-036",
        "gstRate": 5,
        "name": "SORIG Laetrae Ngathang-Supports Muscle, Vascular & Joint Pain",
        "price": 465,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "62 g",
                "quantity": 1,
                "price": 465
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-laetrae-ngathang-supports-muscle-vascular-joint-pain.jpg"
        ],
        "description": "A traditional Sowa Rigpa formula that supports muscle, blood-vessel and joint health — used for joint pain and swelling, stiffness, and lower back, neck and nerve pain.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "62 g"
                ]
            ],
            "careInstructions": [
                "Anyone with long-term slow metabolism should consult a Sowa Rigpa practitioner first.",
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkNaSpice: {
        "id": "EM-MTK-037",
        "gstRate": 5,
        "name": "SORIG Men-Na-Spice",
        "price": 155,
        "stock": 10,
        "category": "Men-Tsee-Khang Herbal Supplements",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "100 g",
                "quantity": 1,
                "price": 155
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-men-na-spice.jpg"
        ],
        "description": "A Tibetan spice blend for everyday cooking. Aids digestion, eases gas, supports circulation and adds warm flavour to meals and salads.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "100 g"
                ],
                [
                    "Ingredients",
                    "Star anise, cumin, cardamom, black cardamom, long pepper, black pepper, Nepal pepper (timur), cinnamon"
                ],
                [
                    "How to Use",
                    "Add to food and salads."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkShasoePaekarBeautyCreamTube: {
        "id": "EM-MTK-038",
        "gstRate": 18,
        "name": "SORIG Shasoe-Paekar-Beauty Cream (Tube)",
        "price": 202,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "50 g",
                "quantity": 1,
                "price": 202
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-shasoe-paekar-beauty-cream-tube.jpg"
        ],
        "description": "A Sowa Rigpa daily moisturising cream that hydrates and revitalises skin, leaving it smooth, soft and glowing, and helps protect against sun, pollution and dryness.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "50 g"
                ],
                [
                    "Ingredients",
                    "Sunflower oil, beeswax, ceresin (mineral wax), borax"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkShasoePaekarBeautyCreamJar: {
        "id": "EM-MTK-039",
        "gstRate": 18,
        "name": "SORIG Shasoe-Paekar-Beauty Cream (Jar)",
        "price": 202,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "40 g",
                "quantity": 1,
                "price": 202
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-shasoe-paekar-beauty-cream-jar.jpg"
        ],
        "description": "A Sowa Rigpa daily moisturising cream that hydrates and revitalises skin, leaving it smooth, soft and glowing, and helps protect against sun, pollution and dryness.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "40 g"
                ],
                [
                    "Ingredients",
                    "Sunflower oil, beeswax, ceresin (mineral wax), borax"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkNyerdakGamoliAntiWrinkleTube: {
        "id": "EM-MTK-040",
        "gstRate": 18,
        "name": "SORIG Nyerdak Gamoli-Anti-Wrinkle (Tube)",
        "price": 217,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "50 g",
                "quantity": 1,
                "price": 217
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-nyerdak-gamoli-anti-wrinkle-tube.jpg"
        ],
        "description": "A Sowa Rigpa anti-wrinkle cream that helps reduce fine lines and early signs of ageing, improves skin elasticity and gives a youthful glow; also helps with blemishes and mild acne.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "50 g"
                ],
                [
                    "Ingredients",
                    "Pomegranate, Indian barberry, turmeric, kurchi, beeswax, ceresin, apricot oil, borax, sunflower oil, aloe vera and more"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkNyerdakGamoliAntiWrinkleJar: {
        "id": "EM-MTK-041",
        "gstRate": 18,
        "name": "SORIG Nyerdak Gamoli-Anti-Wrinkle (Jar)",
        "price": 233,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "40 g",
                "quantity": 1,
                "price": 233
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-nyerdak-gamoli-anti-wrinkle-tube.jpg"
        ],
        "description": "A Sowa Rigpa anti-wrinkle cream that helps reduce fine lines and early signs of ageing, improves skin elasticity and gives a youthful glow; also helps with blemishes and mild acne.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "40 g"
                ],
                [
                    "Ingredients",
                    "Pomegranate, Indian barberry, turmeric, kurchi, beeswax, ceresin, apricot oil, borax, sunflower oil, aloe vera and more"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkPakJukDaMaRaAntiVitiligo: {
        "id": "EM-MTK-042",
        "gstRate": 5,
        "name": "SORIG Pak-Juk-Da-Ma-Ra (Anti-Vitiligo)",
        "price": 202,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "40 g",
                "quantity": 1,
                "price": 202
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-pak-juk-da-ma-ra-anti-vitiligo.jpg"
        ],
        "description": "A Sowa Rigpa herbal cream traditionally used for patchy skin discolouration, and for psoriasis, fungal infections and itchy, dry or cracked skin.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "40 g"
                ],
                [
                    "Ingredients",
                    "Sunflower oil, beeswax, ceresin, turmeric, Embelia, Iris, flame-of-the-forest, shatavari, musk mallow"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkPakJukDaMaRaAntiVitiligoTube: {
        "id": "EM-MTK-043",
        "gstRate": 5,
        "name": "SORIG Pak-Juk-Da-Ma-Ra (Anti-Vitiligo) Tube",
        "price": 186,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "50 g",
                "quantity": 1,
                "price": 186
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-pak-juk-da-ma-ra-anti-vitiligo.jpg"
        ],
        "description": "A Sowa Rigpa herbal cream traditionally used for patchy skin discolouration, and for psoriasis, fungal infections and itchy, dry or cracked skin.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "50 g"
                ],
                [
                    "Ingredients",
                    "Sunflower oil, beeswax, ceresin, turmeric, Embelia, Iris, flame-of-the-forest, shatavari, musk mallow"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkMahMaenRabjorSoothingBalm: {
        "id": "EM-MTK-044",
        "gstRate": 5,
        "name": "SORIG Mah-Maen Rabjor (Soothing Balm)",
        "price": 109,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "20 g",
                "quantity": 1,
                "price": 109
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-mah-maen-rabjor-soothing-balm.jpg"
        ],
        "description": "A Sowa Rigpa herbal ointment for small cuts and wounds. Antiseptic and soothing; also used for eczema and fungal skin problems.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "20 g"
                ],
                [
                    "Ingredients",
                    "Sunflower oil, beeswax, ceresin, turmeric, shatavari, safflower, Oxytropis, dandelion, triphala (chebulic, belleric myrobalan, amla)"
                ],
                [
                    "How to Use",
                    "Apply to the affected area twice a day, or as directed by a physician."
                ]
            ],
            "careInstructions": [
                "For external use only.",
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkJukNuumAgarDhethearMassageOil75ml: {
        "id": "EM-MTK-045",
        "gstRate": 5,
        "name": "SORIG Juk-Nuum-Agar-Dhethear-Massage Oil 75ml",
        "price": 202,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "75 ml",
                "quantity": 1,
                "price": 202
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-juk-nuum-agar-dhethear-massage-oil-75ml.jpg"
        ],
        "description": "A Sowa Rigpa herbal body massage oil that relieves physical and mental tiredness, relaxes muscles and nerves, improves circulation and rejuvenates the body.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "75 ml"
                ],
                [
                    "Ingredients",
                    "Soybean oil, nutmeg, clove, caraway, turmeric, safflower, ginger, chirata, amla, black cardamom, rose oil and more"
                ],
                [
                    "How to Use",
                    "Massage onto the body."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkJukNuumAgarDhethearMassageOil150ml: {
        "id": "EM-MTK-046",
        "gstRate": 5,
        "name": "SORIG Juk-Nuum-Agar-Dhethear-Massage Oil 150ml",
        "price": 357,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "featured": true,
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "150 ml",
                "quantity": 1,
                "price": 357
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-juk-nuum-agar-dhethear-massage-oil-150ml.jpg"
        ],
        "description": "A Sowa Rigpa herbal body massage oil that relieves physical and mental tiredness, relaxes muscles and nerves, improves circulation and rejuvenates the body.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "150 ml"
                ],
                [
                    "Ingredients",
                    "Soybean oil, nutmeg, clove, caraway, turmeric, safflower, ginger, chirata, amla, black cardamom, rose oil and more"
                ],
                [
                    "How to Use",
                    "Massage onto the body."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkJeepaeJuknuumBabyMassageOil: {
        "id": "EM-MTK-047",
        "gstRate": 5,
        "name": "SORIG Jeepae Juknuum-Baby Massage Oil",
        "price": 186,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "100 ml",
                "quantity": 1,
                "price": 186
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-jeepae-juknuum-baby-massage-oil.jpg"
        ],
        "description": "A gentle Sowa Rigpa massage oil for babies. Supports circulation, muscle and nerve health, keeps skin smooth and supports healthy growth.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "100 ml"
                ],
                [
                    "Ingredients",
                    "Water, apricot kernel oil, sesame oil, caraway oil, nutmeg oil, walnut oil, sweet orange oil"
                ],
                [
                    "How to Use",
                    "Massage gently over baby's body."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkJukNuumTiktaDhethearCoolingMassageOil: {
        "id": "EM-MTK-048",
        "gstRate": 5,
        "name": "SORIG Juk-Nuum-Tikta-Dhethear-Cooling Massage Oil",
        "price": 171,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "75 ml",
                "quantity": 1,
                "price": 171
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-juk-nuum-tikta-dhethear-cooling-massage-oil.jpg"
        ],
        "description": "A cooling Sowa Rigpa massage oil for heat-related ('blood' and 'Tripa') imbalance — eases prickly sensations, tiredness, and muscle and upper back pain; reduces itching and gives skin a healthy glow.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "75 ml"
                ],
                [
                    "Ingredients",
                    "Juniper, chirata, Tumburu, Ephedra, saffron, shilajit, Rubus, shatavari, sunflower oil and more"
                ],
                [
                    "How to Use",
                    "Massage daily over the whole body or the affected area, including the scalp."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkDruumBueJuknuumArthritisOil: {
        "id": "EM-MTK-049",
        "gstRate": 5,
        "name": "SORIG Druum-Bue-Juknuum-Arthritis Oil",
        "price": 217,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "75 ml",
                "quantity": 1,
                "price": 217
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-druum-bue-juknuum-arthritis-oil.jpg"
        ],
        "description": "A Sowa Rigpa herbal oil for knee, joint and lower-back pain. Helps strengthen muscles and joints and improves flexibility.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "75 ml"
                ],
                [
                    "Ingredients",
                    "Walnut oil, soybean oil, shatavari, Sichuan pepper, juniper, Indian acacia and more"
                ],
                [
                    "How to Use",
                    "Gently massage onto the affected area twice a day, or as directed by a physician."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkSaabGaayForSkinIrritation: {
        "id": "EM-MTK-050",
        "gstRate": 5,
        "name": "SORIG Saab-Gaay-For Skin Irritation",
        "price": 202,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "50 g",
                "quantity": 1,
                "price": 202
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-saab-gaay-for-skin-irritation.jpg"
        ],
        "description": "A Sowa Rigpa herbal cream for skin irritation and allergies, acne, ringworm, boils and slow-healing wounds.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "50 g"
                ],
                [
                    "Ingredients",
                    "Sunflower oil, beeswax, ceresin, Oxytropis, Indian acacia, neem"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTsaJukForNerveDisorder: {
        "id": "EM-MTK-051",
        "gstRate": 5,
        "name": "SORIG Tsa-Juk-For Nerve Disorder",
        "price": 217,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "50 g",
                "quantity": 1,
                "price": 217
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-tsa-juk-for-nerve-disorder.jpg"
        ],
        "description": "A Sowa Rigpa herbal cream traditionally used for nerve-related stiffness, numbness and tightness in the arms and legs; also good for sprains.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "50 g"
                ],
                [
                    "Ingredients",
                    "Sunflower oil, beeswax, ceresin, nutmeg, caraway, turmeric, Zanthoxylum"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkShangDruumJukpaPilesCream: {
        "id": "EM-MTK-052",
        "gstRate": 5,
        "name": "SORIG Shang Druum-Jukpa (Piles Cream)",
        "price": 202,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "40 g",
                "quantity": 1,
                "price": 202
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-shang-druum-jukpa-piles-cream.jpg"
        ],
        "description": "A Sowa Rigpa herbal cream that eases the pain, swelling, itching and discomfort of piles (haemorrhoids).",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "40 g"
                ],
                [
                    "Ingredients",
                    "Water, beeswax, ceresin, sunflower oil, borax, apricot oil, kurchi, Oxytropis, shatavari, chebulic myrobalan, Delphinium, Malabar nut, Embelia, preservatives"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkShangDruumJukpaPilesCreamTube: {
        "id": "EM-MTK-053",
        "gstRate": 5,
        "name": "SORIG Shang Druum-Jukpa (Piles Cream) Tube",
        "price": 186,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "50 g",
                "quantity": 1,
                "price": 186
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-shang-druum-jukpa-piles-cream.jpg"
        ],
        "description": "A Sowa Rigpa herbal cream that eases the pain, swelling, itching and discomfort of piles (haemorrhoids).",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "50 g"
                ],
                [
                    "Ingredients",
                    "Water, beeswax, ceresin, sunflower oil, borax, apricot oil, kurchi, Oxytropis, shatavari, chebulic myrobalan, Delphinium, Malabar nut, Embelia, preservatives"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkAruYachamDashunAruBalm: {
        "id": "EM-MTK-054",
        "gstRate": 5,
        "name": "SORIG Aru-Yacham-Dashun (Aru Balm)",
        "price": 124,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "15 g",
                "quantity": 1,
                "price": 124
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-aru-yacham-dashun-aru-balm.jpg"
        ],
        "description": "A Sowa Rigpa herbal balm for colds, flu and blocked sinuses; also used for aches, sprains, strains and insect bites.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "15 g"
                ],
                [
                    "Ingredients",
                    "Chebulic myrobalan, cinnamon, cardamom, peppermint, clove, eucalyptus oil, carnauba wax, soybean oil, ajwain and mint oil"
                ],
                [
                    "How to Use",
                    "Rub gently on the affected area, nostrils and temples."
                ]
            ],
            "careInstructions": [
                "For external use only.",
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTaNuumHairOil: {
        "id": "EM-MTK-055",
        "gstRate": 5,
        "name": "SORIG Ta-Nuum-Hair Oil",
        "price": 279,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "100 ml",
                "quantity": 1,
                "price": 279
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-ta-nuum-hair-oil.jpg"
        ],
        "description": "A Sowa Rigpa herbal hair oil that promotes healthy, shiny hair, helps prevent dandruff and early greying, and calms Loong imbalance.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "100 ml"
                ],
                [
                    "Ingredients",
                    "Apricot oil, sesame oil, neem, chebulic myrobalan, amla, Sichuan pepper, Onosma and more"
                ],
                [
                    "How to Use",
                    "Massage into scalp and hair."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTaChuDaeguShampoo100ml: {
        "id": "EM-MTK-056",
        "gstRate": 5,
        "name": "SORIG Ta-Chu-Daegu-Shampoo 100ml",
        "price": 186,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "100 ml",
                "quantity": 1,
                "price": 186
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-ta-chu-daegu-shampoo-100ml.jpg"
        ],
        "description": "A Sowa Rigpa herbal shampoo that cleanses and nourishes hair, strengthens roots, controls dandruff and itchy scalp, and adds natural shine and volume.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "100 ml"
                ],
                [
                    "Ingredients",
                    "Amla, fenugreek, soapnut, neem, glycerin, orange oil, jasmine oil and more"
                ],
                [
                    "How to Use",
                    "Use as a regular shampoo."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTaChuDaeguShampoo300ml: {
        "id": "EM-MTK-057",
        "gstRate": 5,
        "name": "SORIG Ta-Chu-Daegu-Shampoo 300ml",
        "price": 434,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "300 ml",
                "quantity": 1,
                "price": 434
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-ta-chu-daegu-shampoo-300ml.jpg"
        ],
        "description": "A Sowa Rigpa herbal shampoo that cleanses and nourishes hair, strengthens roots, controls dandruff and itchy scalp, and adds natural shine and volume.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "300 ml"
                ],
                [
                    "Ingredients",
                    "Amla, fenugreek, soapnut, neem, glycerin, orange oil, jasmine oil and more"
                ],
                [
                    "How to Use",
                    "Use as a regular shampoo."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkAntiDandruffShampoo: {
        "id": "EM-MTK-058",
        "gstRate": 5,
        "name": "SORIG Anti Dandruff Shampoo",
        "price": 434,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "100 ml",
                "quantity": 1,
                "price": 434
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-anti-dandruff-shampoo.jpg"
        ],
        "description": "A Sowa Rigpa herbal anti-dandruff shampoo from Men-Tsee-Khang for a clean, fresh scalp.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "100 ml"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTajukDawoeSmoothSilkyHair: {
        "id": "EM-MTK-059",
        "gstRate": 18,
        "name": "SORIG Tajuk Dawoe-Smooth & Silky Hair",
        "price": 217,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "40 g",
                "quantity": 1,
                "price": 217
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-tajuk-dawoe-smooth-silky-hair.jpg"
        ],
        "description": "A Sowa Rigpa herbal hair cream that nourishes, smooths and strengthens hair, and helps protect against hair fall, dandruff and itchy scalp.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "40 g"
                ],
                [
                    "Ingredients",
                    "Safflower, silk cotton tree, neem, clearing nut, glyceryl monostearate, cetyl alcohol, orange oil, mineral oil"
                ],
                [
                    "How to Use",
                    "Apply regularly, or after each hair wash."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTajukDawoeSmoothSilkyHairTube: {
        "id": "EM-MTK-060",
        "gstRate": 18,
        "name": "SORIG Tajuk Dawoe-Smooth & Silky Hair (Tube)",
        "price": 202,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "50 g",
                "quantity": 1,
                "price": 202
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-tajuk-dawoe-smooth-silky-hair.jpg"
        ],
        "description": "A Sowa Rigpa herbal hair cream that nourishes, smooths and strengthens hair, and helps protect against hair fall, dandruff and itchy scalp.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "50 g"
                ],
                [
                    "Ingredients",
                    "Safflower, silk cotton tree, neem, clearing nut, glyceryl monostearate, cetyl alcohol, orange oil, mineral oil"
                ],
                [
                    "How to Use",
                    "Apply regularly, or after each hair wash."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkLoongJukLoongLotion: {
        "id": "EM-MTK-061",
        "gstRate": 18,
        "name": "SORIG Loong-Juk-Loong Lotion",
        "price": 171,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "100 ml",
                "quantity": 1,
                "price": 171
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-loong-juk-loong-lotion.jpg"
        ],
        "description": "A Sowa Rigpa body lotion for dry, rough and sensitive skin. Moisturises, soothes and relaxes; also helps with swelling and aches in the hands and feet and supports circulation.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "100 ml"
                ],
                [
                    "Ingredients",
                    "Glyceryl monostearate, stearic acid, cetyl alcohol, petroleum jelly, apricot oil, sesame oil, caraway, cinnamon and nutmeg oils, water, preservatives"
                ],
                [
                    "How to Use",
                    "Apply to the skin as needed."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTrieJukTripaLotion: {
        "id": "EM-MTK-062",
        "gstRate": 18,
        "name": "SORIG Trie-Juk-Tripa Lotion",
        "price": 171,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "100 ml",
                "quantity": 1,
                "price": 171
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-trie-juk-tripa-lotion.jpg"
        ],
        "description": "A cooling Sowa Rigpa body lotion that helps prevent and soothe prickly heat, itching and dry, cracked skin, and keeps skin moisturised.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "100 ml"
                ],
                [
                    "Ingredients",
                    "Glyceryl monostearate, stearic acid, cetyl alcohol, beeswax, petroleum jelly, apricot oil, bitter gourd, orange and cucumber oils, water, preservative"
                ],
                [
                    "How to Use",
                    "Apply to the skin as needed."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkBaeJukBaekanLotion: {
        "id": "EM-MTK-063",
        "gstRate": 18,
        "name": "SORIG Bae-Juk-Baekan Lotion",
        "price": 155,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "100 ml",
                "quantity": 1,
                "price": 155
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-bae-juk-baekan-lotion.jpg"
        ],
        "description": "A warming Sowa Rigpa body lotion that boosts body warmth, eases muscle stiffness and swollen joints, and soothes itchy skin.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "100 ml"
                ],
                [
                    "Ingredients",
                    "Glyceryl monostearate, stearic acid, cetyl alcohol, beeswax, petroleum jelly, soybean, pomegranate and ginger oils, water, preservatives"
                ],
                [
                    "How to Use",
                    "Apply to the skin as needed."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkDailyGlowCreamJar: {
        "id": "EM-MTK-064",
        "gstRate": 18,
        "name": "SORIG Daily Glow Cream Jar",
        "price": 163,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "40 g",
                "quantity": 1,
                "price": 163
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-daily-glow-cream-jar-1.jpg",
            "mtk-sorig-daily-glow-cream-jar-2.jpg",
            "mtk-sorig-daily-glow-cream-back.jpg"
        ],
        "description": "Formulated in accordance with the Tibetan Science of Healing for the brightening and lightening of skin, keeping it smooth, soft and supple. It also helps protect skin from the harmful effects of sun rays and dust pollutants, and regular use can reduce wrinkles and fade fine lines.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "40 g"
                ],
                [
                    "Ingredients",
                    "Safflower, ginger, bindii, shatavari, sweet flag, cetyl alcohol, beeswax, aloe vera gel, lemon oil, glyceryl monostearate and aqua"
                ],
                [
                    "How to Use",
                    "Apply a small amount to clean face and neck daily."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place.",
                "Keep out of reach of children.",
                "For external use only."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkDailyGlowCreamTube: {
        "id": "EM-MTK-065",
        "gstRate": 18,
        "name": "SORIG Daily Glow Cream Tube",
        "price": 132,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "50 g",
                "quantity": 1,
                "price": 132
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-daily-glow-cream-tube-1.jpg",
            "mtk-sorig-daily-glow-cream-back.jpg"
        ],
        "description": "Formulated in accordance with the Tibetan Science of Healing for the brightening and lightening of skin, keeping it smooth, soft and supple. It also helps protect skin from the harmful effects of sun rays and dust pollutants, and regular use can reduce wrinkles and fade fine lines.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "50 g"
                ],
                [
                    "Ingredients",
                    "Safflower, ginger, bindii, shatavari, olive oil, sweet flag, cetyl alcohol, beeswax, aloe vera gel, lemon oil, glyceryl monostearate, ylang ylang oil and aqua"
                ],
                [
                    "How to Use",
                    "Apply a small amount to clean face and neck daily."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place.",
                "Keep out of reach of children.",
                "For external use only."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkHerbalTalc: {
        "id": "EM-MTK-066",
        "gstRate": 5,
        "name": "SORIG Herbal Talc",
        "price": 140,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "100 g",
                "quantity": 1,
                "price": 140
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-herbal-talc.jpg"
        ],
        "description": "A Sowa Rigpa herbal talc that prevents body odour, controls sweating, soothes rashes and irritation and leaves skin fresh and smooth.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "100 g"
                ],
                [
                    "Ingredients",
                    "Calcium carbonate, talc, geranium, menthol, jasmine and rose oils"
                ],
                [
                    "How to Use",
                    "Dust onto clean, dry skin."
                ]
            ],
            "careInstructions": [
                "For external use only.",
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkZathiDuknuum: {
        "id": "EM-MTK-067",
        "gstRate": 5,
        "name": "SORIG Zathi-Duknuum",
        "price": 171,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "100 ml",
                "quantity": 1,
                "price": 171
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-zathi-duknuum.jpg"
        ],
        "description": "A Sowa Rigpa heat-compress oil for calming Loong imbalance — traditionally used for restlessness, poor sleep, ringing in the ears, dizziness, palpitations, stiff limbs and upper back pain.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "100 ml"
                ],
                [
                    "Ingredients",
                    "Nutmeg, caraway, clove and sesame oils"
                ],
                [
                    "How to Use",
                    "Warm the oil (or rub between your palms) and apply to the affected areas. Best used with the Zathi Dukpa heat compress."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkZathiDukpa: {
        "id": "EM-MTK-068",
        "gstRate": 5,
        "name": "SORIG Zathi-Dukpa",
        "price": 186,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "50 g",
                "quantity": 1,
                "price": 186
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-zathi-dukpa.jpg"
        ],
        "description": "A Sowa Rigpa herbal heat-compress pack, applied warm to Loong points — traditionally used for dizziness, stiff limbs, palpitations, poor sleep and ringing in the ears.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "50 g"
                ],
                [
                    "How to Use",
                    "Apply as a warm compress on the Loong points, following the leaflet inside."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkDhutseNgalumMedicinalBathTherapy: {
        "id": "EM-MTK-069",
        "gstRate": 5,
        "name": "SORIG DHUTSE-NGALUM-Medicinal Bath Therapy",
        "price": 388,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "250 g",
                "quantity": 1,
                "price": 388
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-dhutse-ngalum-medicinal-bath-therapy.jpg"
        ],
        "description": "A Sowa Rigpa medicinal herbal bath that relaxes the body, eases stiffness, strengthens muscles, calms the mind and rejuvenates; also used for joint swelling, chronic wounds and skin problems.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "250 g"
                ],
                [
                    "Ingredients",
                    "Ephedra, rhododendron, Artemisia, Myricaria, juniper, processed calcite and trona, sulphur, Tribulus, sal and flowers"
                ],
                [
                    "How to Use",
                    "Follow the leaflet inside the pouch."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkDhutseNgaduk: {
        "id": "EM-MTK-070",
        "gstRate": 5,
        "name": "SORIG Dhutse Ngaduk",
        "price": 233,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "175 g",
                "quantity": 1,
                "price": 233
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-photo-coming-soon.jpg"
        ],
        "description": "A traditional Sowa Rigpa herbal bath therapy product from Men-Tsee-Khang. 175 g.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "175 g"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkDaebhuSoomDuk: {
        "id": "EM-MTK-071",
        "gstRate": 5,
        "name": "SORIG Daebhu Soom Duk",
        "price": 341,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "200 g",
                "quantity": 1,
                "price": 341
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-photo-coming-soon.jpg"
        ],
        "description": "A traditional Sowa Rigpa therapy product from Men-Tsee-Khang. 200 g.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "200 g"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkChingLumWetDressingTherapy: {
        "id": "EM-MTK-072",
        "gstRate": 5,
        "name": "SORIG Ching Lum-Wet Dressing Therapy",
        "price": 248,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "180 g",
                "quantity": 1,
                "price": 248
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-ching-lum-wet-dressing-therapy.jpg"
        ],
        "description": "A Sowa Rigpa herbal wet-dressing pouch for Loong imbalance — used for stiff nerves, tendons and ligaments, swelling and pain in the back and knees, muscle weakness and skin problems.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "180 g"
                ],
                [
                    "Ingredients",
                    "Tanacetum, black juniper, rhododendron, Ephedra, barley, processed calcite, shilajit, Indian frankincense and more"
                ],
                [
                    "How to Use",
                    "Follow the leaflet. The pouch can be dried or refrigerated and reused."
                ]
            ],
            "careInstructions": [
                "Not for people with cold or 'hot' disorders, swelling, inflammation or fever.",
                "Avoid eyes, cheeks, big toes, elbows, genitals, heart and stomach.",
                "External use only.",
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkSoNuumDhunpaDentalSoother: {
        "id": "EM-MTK-073",
        "gstRate": 5,
        "name": "SORIG So-Nuum Dhunpa-Dental Soother",
        "price": 62,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "5 ml",
                "quantity": 1,
                "price": 62
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-photo-coming-soon.jpg"
        ],
        "description": "A traditional Sowa Rigpa dental oil from Men-Tsee-Khang. 5 ml.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "5 ml"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place away from direct sunlight.",
                "Keep out of reach of children.",
                "Please consult a doctor or qualified Sowa Rigpa practitioner before use, especially if you are pregnant, nursing, taking other medicines or giving it to a child."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkOogchoeNgapaEarDrops: {
        "id": "EM-MTK-074",
        "gstRate": 5,
        "name": "SORIG Oogchoe Ngapa-Ear Drops",
        "price": 62,
        "stock": 10,
        "category": "Men-Tsee-Khang Skin, Hair & Body Care",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "8 ml",
                "quantity": 1,
                "price": 62
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-oogchoe-ngapa-ear-drops-1.jpg"
        ],
        "description": "SORIG ear drops made to a recipe from the traditional Tibetan Science of Well-being, which has a history of more than 2,500 years. Used to help combat deafness, improve hearing and relieve ear ringing.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "8 ml"
                ],
                [
                    "Ingredients",
                    "Sprague incarvillea 50% and radish 50%"
                ],
                [
                    "How to Use",
                    "Squeeze the bottle to release 1–2 drops into the ear. Keep the drops in by keeping the head tilted or placing cotton in the ear. Adults and children 2 years and over: 1–2 drops, or as directed by a doctor."
                ]
            ],
            "careInstructions": [
                "For external use only.",
                "Stop use and ask a doctor if symptoms do not improve in 7 days.",
                "Store in a cool, dark and dry place.",
                "Keep out of reach of children."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTibetanIncenseBig: {
        "id": "EM-MTK-075",
        "gstRate": 5,
        "name": "SORIG Tibetan Incense big",
        "price": 163,
        "stock": 10,
        "category": "Incense & Herbal Products",
        "collection": ["incense", "herbal"],
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "60 sticks",
                "quantity": 1,
                "price": 163
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-tibetan-incense-big.jpg"
        ],
        "description": "Traditional SORIG Tibetan herbal incense for offerings, prayer and meditation — best in the morning. Purifies and refreshes the room and the senses.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "60 sticks"
                ],
                [
                    "Ingredients",
                    "Safflower, rhododendron, juniper, Picrorhiza, saffron, Selinum, Dracocephalum, Artemisia, sandalwood"
                ],
                [
                    "How to Use",
                    "Light and offer, especially during morning prayer and meditation."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place.",
                "Keep out of reach of children and pets.",
                "Burn in a suitable holder and never leave burning incense unattended."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTibetanIncenseMedium: {
        "id": "EM-MTK-076",
        "gstRate": 5,
        "name": "SORIG Tibetan Incense medium",
        "price": 115,
        "stock": 10,
        "category": "Incense & Herbal Products",
        "collection": ["incense", "herbal"],
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "40 sticks",
                "quantity": 1,
                "price": 115
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-tibetan-incense-medium.jpg"
        ],
        "description": "Traditional SORIG Tibetan herbal incense for offerings, prayer and meditation — best in the morning. Purifies and refreshes the room and the senses.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "40 sticks"
                ],
                [
                    "Ingredients",
                    "Safflower, rhododendron, juniper, Picrorhiza, saffron, Selinum, Dracocephalum, Artemisia, sandalwood"
                ],
                [
                    "How to Use",
                    "Light and offer, especially during morning prayer and meditation."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place.",
                "Keep out of reach of children and pets.",
                "Burn in a suitable holder and never leave burning incense unattended."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTibetanIncenseSmall: {
        "id": "EM-MTK-077",
        "gstRate": 5,
        "name": "SORIG Tibetan Incense small",
        "price": 59,
        "stock": 10,
        "category": "Incense & Herbal Products",
        "collection": ["incense", "herbal"],
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "20 sticks",
                "quantity": 1,
                "price": 59
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-tibetan-incense-small.jpg"
        ],
        "description": "Traditional SORIG Tibetan herbal incense for offerings, prayer and meditation — best in the morning. Purifies and refreshes the room and the senses.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "20 sticks"
                ],
                [
                    "Ingredients",
                    "Safflower, rhododendron, juniper, Picrorhiza, saffron, Selinum, Dracocephalum, Artemisia, sandalwood"
                ],
                [
                    "How to Use",
                    "Light and offer, especially during morning prayer and meditation."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place.",
                "Keep out of reach of children and pets.",
                "Burn in a suitable holder and never leave burning incense unattended."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkTibetanStressIncense: {
        "id": "EM-MTK-078",
        "gstRate": 5,
        "name": "Tibetan Sorig Stress Incense",
        "price": 124,
        "stock": 10,
        "category": "Incense & Herbal Products",
        "collection": ["incense", "herbal"],
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "24 sticks",
                "quantity": 1,
                "price": 124
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-tibetan-sorig-stress-incense.jpg"
        ],
        "description": "A SORIG herbal incense made to ease stress and calm Loong (wind) imbalance — traditionally used for tension, stiff shoulders, restlessness and poor sleep.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "24 sticks"
                ],
                [
                    "Ingredients",
                    "Silk cotton tree, Pegaeophyton, Rhodiola and more"
                ],
                [
                    "How to Use",
                    "Burn like regular incense, or sit close and breathe in the smoke with your head covered."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place.",
                "Keep out of reach of children and pets.",
                "Burn in a suitable holder and never leave burning incense unattended."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkMensangIncensePowder: {
        "id": "EM-MTK-079",
        "gstRate": 5,
        "name": "SORIG Mensang (Incense Powder)",
        "price": 65,
        "stock": 10,
        "category": "Incense & Herbal Products",
        "collection": ["incense", "herbal"],
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "60 g",
                "quantity": 1,
                "price": 65
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-mensang-incense-powder.jpg"
        ],
        "description": "SORIG herbal incense powder for morning offerings, prayer and meditation. Purifies the air and refreshes the room.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "60 g"
                ],
                [
                    "How to Use",
                    "Sprinkle over warm ash in an incense holder, or between two burning incense sticks."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place.",
                "Keep out of reach of children and pets.",
                "Burn in a suitable holder and never leave burning incense unattended."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkLhasaIncenseBig: {
        "id": "EM-MTK-080",
        "gstRate": 5,
        "name": "SORIG Lhasa Incense Big",
        "price": 186,
        "stock": 10,
        "category": "Incense & Herbal Products",
        "collection": ["incense", "herbal"],
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "50 sticks",
                "quantity": 1,
                "price": 186
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-lhasa-incense-big.jpg"
        ],
        "description": "Traditional Lhasa-style Tibetan herbal incense for offerings, prayer and meditation — best in the morning. Purifies and refreshes the room and the senses.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "50 sticks"
                ],
                [
                    "Ingredients",
                    "Safflower, rhododendron, juniper, Picrorhiza, saffron, Selinum, Dracocephalum, Artemisia, sandalwood"
                ],
                [
                    "How to Use",
                    "Light and offer, especially during morning prayer and meditation."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place.",
                "Keep out of reach of children and pets.",
                "Burn in a suitable holder and never leave burning incense unattended."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkLhasaIncenseSmall: {
        "id": "EM-MTK-081",
        "gstRate": 5,
        "name": "SORIG Lhasa Incense Small",
        "price": 109,
        "stock": 10,
        "category": "Incense & Herbal Products",
        "collection": ["incense", "herbal"],
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "50 sticks",
                "quantity": 1,
                "price": 109
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-lhasa-incense-big.jpg"
        ],
        "description": "Traditional Lhasa-style Tibetan herbal incense for offerings, prayer and meditation — best in the morning. Purifies and refreshes the room and the senses.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "50 sticks"
                ],
                [
                    "Ingredients",
                    "Safflower, rhododendron, juniper, Picrorhiza, saffron, Selinum, Dracocephalum, Artemisia, sandalwood"
                ],
                [
                    "How to Use",
                    "Light and offer, especially during morning prayer and meditation."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place.",
                "Keep out of reach of children and pets.",
                "Burn in a suitable holder and never leave burning incense unattended."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkMenchey: {
        "id": "EM-MTK-082",
        "gstRate": 5,
        "name": "SORIG Menchey",
        "price": 109,
        "stock": 10,
        "category": "Incense & Herbal Products",
        "collection": ["incense", "herbal"],
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "50 g",
                "quantity": 1,
                "price": 109
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-menchey.jpg"
        ],
        "description": "SORIG ritual powder for puja offerings and quiet reflection. Mixed into ritual offerings to purify them and gather merit.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "50 g"
                ],
                [
                    "Ingredients",
                    "Agate, nutmeg, cardamom, clove, bamboo, safflower, black cardamom, gentian, Saxifraga"
                ],
                [
                    "How to Use",
                    "Mix into offerings during puja."
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place.",
                "Keep out of reach of children and pets.",
                "Burn in a suitable holder and never leave burning incense unattended."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkBumzaeNyernga: {
        "id": "EM-MTK-083",
        "gstRate": 5,
        "name": "SORIG Bumzae Nyernga",
        "price": 147,
        "stock": 10,
        "category": "Incense & Herbal Products",
        "collection": ["incense", "herbal"],
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "100 g",
                "quantity": 1,
                "price": 147
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-bumzae-nyernga.jpg"
        ],
        "description": "SORIG Bumzae Nyernga ritual powder — the traditional mix used for filling treasure vases and ritual offerings.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "100 g"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place.",
                "Keep out of reach of children and pets.",
                "Burn in a suitable holder and never leave burning incense unattended."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkSangoDrukPowder: {
        "id": "EM-MTK-084",
        "gstRate": 5,
        "name": "SORIG Sango Druk Powder",
        "price": 202,
        "stock": 10,
        "category": "Incense & Herbal Products",
        "collection": ["incense", "herbal"],
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "100 g",
                "quantity": 1,
                "price": 202
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-sango-druk-powder.jpg"
        ],
        "description": "SORIG powder for sang (smoke) offerings. 100 g.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "100 g"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place.",
                "Keep out of reach of children and pets.",
                "Burn in a suitable holder and never leave burning incense unattended."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkLumenLuzaeChema: {
        "id": "EM-MTK-085",
        "gstRate": 5,
        "name": "SORIG Lumen/Luzae Chema",
        "price": 118,
        "stock": 10,
        "category": "Incense & Herbal Products",
        "collection": ["incense", "herbal"],
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "50 g",
                "quantity": 1,
                "price": 118
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-sorig-lumen-luzae-chema.jpg"
        ],
        "description": "SORIG offering powder for naga (lu) puja. 50 g.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "50 g"
                ]
            ],
            "careInstructions": [
                "Store in a cool, dry place.",
                "Keep out of reach of children and pets.",
                "Burn in a suitable holder and never leave burning incense unattended."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkPillCrusher: {
        "id": "EM-MTK-086",
        "gstRate": 18,
        "name": "Men-Tsee-Khang Pill Crusher",
        "price": 341,
        "stock": 10,
        "category": "Men-Tsee-Khang Therapy Items",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "1 piece",
                "quantity": 1,
                "price": 341
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-pill-crusher-1.jpg"
        ],
        "description": "A food-grade pill crusher from Men-Tsee-Khang for grinding Sowa Rigpa herbal pills into powder before taking. Put the pill inside, then twist the two halves; the metal grinding plates inside crush it evenly.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "1 piece"
                ],
                [
                    "Material",
                    "Food-grade plastic body with metal grinding plates"
                ]
            ],
            "careInstructions": [
                "Wash and dry after use.",
                "Keep out of reach of children."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkDiffuser: {
        "id": "EM-MTK-087",
        "gstRate": 18,
        "name": "Men-Tsee-Khang Diffuser",
        "price": 248,
        "stock": 10,
        "category": "Men-Tsee-Khang Therapy Items",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "1 piece",
                "quantity": 1,
                "price": 248
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-photo-coming-soon.jpg"
        ],
        "description": "A diffuser from Men-Tsee-Khang.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "1 piece"
                ]
            ],
            "careInstructions": [
                "Keep clean and dry after use.",
                "Keep out of reach of children."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkCopperCuppingSetBig: {
        "id": "EM-MTK-088",
        "gstRate": 18,
        "name": "Men-Tsee-Khang Copper Cupping Set (Big)",
        "price": 1705,
        "stock": 10,
        "category": "Men-Tsee-Khang Therapy Items",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "1 set",
                "quantity": 1,
                "price": 1705
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-photo-coming-soon.jpg"
        ],
        "description": "Copper cupping set for traditional Sowa Rigpa cupping therapy.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "1 set"
                ]
            ],
            "careInstructions": [
                "Keep clean and dry after use.",
                "Keep out of reach of children."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    mtkCopperCuppingSetSmall: {
        "id": "EM-MTK-089",
        "gstRate": 18,
        "name": "Men-Tsee-Khang Copper Cupping Set (Small)",
        "price": 1550,
        "stock": 10,
        "category": "Men-Tsee-Khang Therapy Items",
        "collection": "herbal",
        "optionTitle": "Size",
        "packOptions": [
            {
                "label": "1 set",
                "quantity": 1,
                "price": 1550
            }
        ],
        "wholesale": true,
        "images": [
            "mtk-photo-coming-soon.jpg"
        ],
        "description": "Copper cupping set for traditional Sowa Rigpa cupping therapy.",
        "details": {
            "productDetails": [
                [
                    "Brand",
                    "SORIG by Men-Tsee-Khang (Tibetan Medical & Astro. Institute), Dharamsala"
                ],
                [
                    "Size",
                    "1 set"
                ]
            ],
            "careInstructions": [
                "Keep clean and dry after use.",
                "Keep out of reach of children."
            ],
            "shipping": [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    carpetSetMandala: {
        id: "EM-CARPET-002",
        name: "Tibetan Carpet Seating Set – Mandala",
        price: 99999,
        stock: 2,
        category: "Tibetan Carpets",
        collection: "traditional",
        optionTitle: "Choose Set",
        packOptions: [
            { label: "2 Carpets + 4 Backrests", quantity: 1, price: 99999 },
            { label: "2 Carpets only (no backrests)", quantity: 1, price: 61999 }
        ],
        wholesale: false,
        images: [
            "carpet-mandala-1.jpg",
            "carpet-mandala-2.jpg",
            "carpet-mandala-3.jpg",
            "carpet-mandala-4.jpg",
            "carpet-mandala-5.jpg"
        ],
        description:
            "A complete Tibetan floor seating set in 150-knot wool: two 3 × 6 ft carpets and four matching backrests (also available as the two carpets only, without backrests). The design features a golden field with a large lotus mandala at the centre, scattered auspicious flower motifs and a bold rainbow border of stepped clouds. Lay the carpets side by side along a wall with the backrests behind for a traditional Tibetan sitting area in a living room, prayer room, meditation space or reception.",
        details: {
            productDetails: [
                ["Set Includes", "2 carpets + 4 backrests (₹99,999) or 2 carpets only (₹61,999)"],
                ["Carpet Size", "3 × 6 ft each"],
                ["Material", "Wool"],
                ["Knot Count", "150 knots per square inch"],
                ["Design", "Mandala"],
                ["Suitable For", "Living rooms, prayer and meditation rooms, offices and receptions"]
            ],
            careInstructions: [
                "Vacuum gently or shake out regularly to remove dust.",
                "Blot spills straight away with a clean, dry cloth; do not rub.",
                "Do not machine wash or soak in water.",
                "Professional rug cleaning is recommended for deep cleaning.",
                "Rotate the carpets occasionally so they wear evenly.",
                "Keep out of strong direct sunlight for long periods to protect the colours."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    carpetSetDragon: {
        id: "EM-CARPET-003",
        name: "Tibetan Carpet Seating Set – Dragon",
        price: 99999,
        stock: 2,
        category: "Tibetan Carpets",
        collection: "traditional",
        featured: true,
        optionTitle: "Choose Set",
        packOptions: [
            { label: "2 Carpets + 4 Backrests", quantity: 1, price: 99999 },
            { label: "2 Carpets only (no backrests)", quantity: 1, price: 61999 }
        ],
        wholesale: false,
        images: [
            "carpet-dragon-1.jpg",
            "carpet-dragon-2.jpg",
            "carpet-dragon-3.jpg",
            "carpet-dragon-4.jpg",
            "carpet-dragon-5.jpg"
        ],
        description:
            "A complete Tibetan floor seating set in 150-knot wool: two 3 × 6 ft carpets and four matching backrests (also available as the two carpets only, without backrests). The design features a rich golden field with coiling dragons, swirling blue clouds and colourful cloud-and-wave borders at each end. Lay the carpets side by side along a wall with the backrests behind for a traditional Tibetan sitting area in a living room, prayer room, meditation space or reception.",
        details: {
            productDetails: [
                ["Set Includes", "2 carpets + 4 backrests (₹99,999) or 2 carpets only (₹61,999)"],
                ["Carpet Size", "3 × 6 ft each"],
                ["Material", "Wool"],
                ["Knot Count", "150 knots per square inch"],
                ["Design", "Dragon"],
                ["Suitable For", "Living rooms, prayer and meditation rooms, offices and receptions"]
            ],
            careInstructions: [
                "Vacuum gently or shake out regularly to remove dust.",
                "Blot spills straight away with a clean, dry cloth; do not rub.",
                "Do not machine wash or soak in water.",
                "Professional rug cleaning is recommended for deep cleaning.",
                "Rotate the carpets occasionally so they wear evenly.",
                "Keep out of strong direct sunlight for long periods to protect the colours."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    carpetSetCrane: {
        id: "EM-CARPET-004",
        name: "Tibetan Carpet Seating Set – Crane",
        price: 99999,
        stock: 2,
        category: "Tibetan Carpets",
        collection: "traditional",
        optionTitle: "Choose Set",
        packOptions: [
            { label: "2 Carpets + 4 Backrests", quantity: 1, price: 99999 },
            { label: "2 Carpets only (no backrests)", quantity: 1, price: 61999 }
        ],
        wholesale: false,
        images: [
            "carpet-crane-1.jpg",
            "carpet-crane-2.jpg",
            "carpet-crane-3.jpg",
            "carpet-crane-4.jpg",
            "carpet-crane-5.jpg"
        ],
        description:
            "A complete Tibetan floor seating set in 150-knot wool: two 3 × 6 ft carpets and four matching backrests (also available as the two carpets only, without backrests). The design features a golden field with three medallions of paired cranes, auspicious symbols and a deep blue border with a red-and-gold key pattern. Lay the carpets side by side along a wall with the backrests behind for a traditional Tibetan sitting area in a living room, prayer room, meditation space or reception.",
        details: {
            productDetails: [
                ["Set Includes", "2 carpets + 4 backrests (₹99,999) or 2 carpets only (₹61,999)"],
                ["Carpet Size", "3 × 6 ft each"],
                ["Material", "Wool"],
                ["Knot Count", "150 knots per square inch"],
                ["Design", "Crane"],
                ["Suitable For", "Living rooms, prayer and meditation rooms, offices and receptions"]
            ],
            careInstructions: [
                "Vacuum gently or shake out regularly to remove dust.",
                "Blot spills straight away with a clean, dry cloth; do not rub.",
                "Do not machine wash or soak in water.",
                "Professional rug cleaning is recommended for deep cleaning.",
                "Rotate the carpets occasionally so they wear evenly.",
                "Keep out of strong direct sunlight for long periods to protect the colours."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    carpetSetMaroonLotus: {
        id: "EM-CARPET-005",
        name: "Tibetan Carpet Seating Set – Maroon Lotus",
        price: 99999,
        stock: 2,
        category: "Tibetan Carpets",
        collection: "traditional",
        optionTitle: "Choose Set",
        packOptions: [
            { label: "2 Carpets + 4 Backrests", quantity: 1, price: 99999 },
            { label: "2 Carpets only (no backrests)", quantity: 1, price: 61999 }
        ],
        wholesale: false,
        images: [
            "carpet-maroon-1.jpg",
            "carpet-maroon-2.jpg",
            "carpet-maroon-3.jpg",
            "carpet-maroon-4.jpg"
        ],
        description:
            "A complete Tibetan floor seating set in 150-knot wool: two 3 × 6 ft carpets and four matching backrests (also available as the two carpets only, without backrests). The design features large green lotus medallions on a maroon, orange and gold geometric ground, framed by a blue key-pattern border. Lay the carpets side by side along a wall with the backrests behind for a traditional Tibetan sitting area in a living room, prayer room, meditation space or reception.",
        details: {
            productDetails: [
                ["Set Includes", "2 carpets + 4 backrests (₹99,999) or 2 carpets only (₹61,999)"],
                ["Carpet Size", "3 × 6 ft each"],
                ["Material", "Wool"],
                ["Knot Count", "150 knots per square inch"],
                ["Design", "Maroon Lotus"],
                ["Suitable For", "Living rooms, prayer and meditation rooms, offices and receptions"]
            ],
            careInstructions: [
                "Vacuum gently or shake out regularly to remove dust.",
                "Blot spills straight away with a clean, dry cloth; do not rub.",
                "Do not machine wash or soak in water.",
                "Professional rug cleaning is recommended for deep cleaning.",
                "Rotate the carpets occasionally so they wear evenly.",
                "Keep out of strong direct sunlight for long periods to protect the colours."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    carpetSetSymbols: {
        id: "EM-CARPET-006",
        name: "Tibetan Carpet Seating Set – Auspicious Symbols",
        price: 99999,
        stock: 2,
        category: "Tibetan Carpets",
        collection: "traditional",
        optionTitle: "Choose Set",
        packOptions: [
            { label: "2 Carpets + 4 Backrests", quantity: 1, price: 99999 },
            { label: "2 Carpets only (no backrests)", quantity: 1, price: 61999 }
        ],
        wholesale: false,
        images: [
            "carpet-symbols-1.jpg",
            "carpet-symbols-2.jpg",
            "carpet-symbols-3.jpg",
            "carpet-symbols-4.jpg",
            "carpet-symbols-5.jpg"
        ],
        description:
            "A complete Tibetan floor seating set in 150-knot wool: two 3 × 6 ft carpets and four matching backrests (also available as the two carpets only, without backrests). The design features a light gold field with lotus flowers, blossoming branches and auspicious symbols, framed by rolling hills, clouds and rainbow stripes. Lay the carpets side by side along a wall with the backrests behind for a traditional Tibetan sitting area in a living room, prayer room, meditation space or reception.",
        details: {
            productDetails: [
                ["Set Includes", "2 carpets + 4 backrests (₹99,999) or 2 carpets only (₹61,999)"],
                ["Carpet Size", "3 × 6 ft each"],
                ["Material", "Wool"],
                ["Knot Count", "150 knots per square inch"],
                ["Design", "Auspicious Symbols"],
                ["Suitable For", "Living rooms, prayer and meditation rooms, offices and receptions"]
            ],
            careInstructions: [
                "Vacuum gently or shake out regularly to remove dust.",
                "Blot spills straight away with a clean, dry cloth; do not rub.",
                "Do not machine wash or soak in water.",
                "Professional rug cleaning is recommended for deep cleaning.",
                "Rotate the carpets occasionally so they wear evenly.",
                "Keep out of strong direct sunlight for long periods to protect the colours."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    carpetSetPhoenixGold: {
        id: "EM-CARPET-007",
        name: "Tibetan Carpet Seating Set – Dragon & Phoenix – Blue Border",
        price: 99999,
        stock: 2,
        category: "Tibetan Carpets",
        collection: "traditional",
        optionTitle: "Choose Set",
        packOptions: [
            { label: "2 Carpets + 4 Backrests", quantity: 1, price: 99999 },
            { label: "2 Carpets only (no backrests)", quantity: 1, price: 61999 }
        ],
        wholesale: false,
        images: [
            "carpet-phoenix-gold-1.jpg",
            "carpet-phoenix-gold-2.jpg",
            "carpet-phoenix-gold-3.jpg",
            "carpet-phoenix-gold-4.jpg"
        ],
        description:
            "A complete Tibetan floor seating set in 150-knot wool: two 3 × 6 ft carpets and four matching backrests (also available as the two carpets only, without backrests). The design features blue dragons and phoenixes flying across a bright golden field, framed by a gold-and-blue key-pattern border. Lay the carpets side by side along a wall with the backrests behind for a traditional Tibetan sitting area in a living room, prayer room, meditation space or reception.",
        details: {
            productDetails: [
                ["Set Includes", "2 carpets + 4 backrests (₹99,999) or 2 carpets only (₹61,999)"],
                ["Carpet Size", "3 × 6 ft each"],
                ["Material", "Wool"],
                ["Knot Count", "150 knots per square inch"],
                ["Design", "Dragon & Phoenix – Blue Border"],
                ["Suitable For", "Living rooms, prayer and meditation rooms, offices and receptions"]
            ],
            careInstructions: [
                "Vacuum gently or shake out regularly to remove dust.",
                "Blot spills straight away with a clean, dry cloth; do not rub.",
                "Do not machine wash or soak in water.",
                "Professional rug cleaning is recommended for deep cleaning.",
                "Rotate the carpets occasionally so they wear evenly.",
                "Keep out of strong direct sunlight for long periods to protect the colours."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    carpetSetPhoenixCloud: {
        id: "EM-CARPET-008",
        name: "Tibetan Carpet Seating Set – Dragon & Phoenix – Rainbow Clouds",
        price: 99999,
        stock: 2,
        category: "Tibetan Carpets",
        collection: "traditional",
        optionTitle: "Choose Set",
        packOptions: [
            { label: "2 Carpets + 4 Backrests", quantity: 1, price: 99999 },
            { label: "2 Carpets only (no backrests)", quantity: 1, price: 61999 }
        ],
        wholesale: false,
        images: [
            "carpet-phoenix-cloud-1.jpg",
            "carpet-phoenix-cloud-2.jpg",
            "carpet-phoenix-cloud-3.jpg",
            "carpet-phoenix-cloud-4.jpg",
            "carpet-phoenix-cloud-5.jpg"
        ],
        description:
            "A complete Tibetan floor seating set in 150-knot wool: two 3 × 6 ft carpets and four matching backrests (also available as the two carpets only, without backrests). The design features a blue dragon chasing the flaming jewel opposite a phoenix on a soft beige field, with rainbow cloud-and-wave borders. Lay the carpets side by side along a wall with the backrests behind for a traditional Tibetan sitting area in a living room, prayer room, meditation space or reception.",
        details: {
            productDetails: [
                ["Set Includes", "2 carpets + 4 backrests (₹99,999) or 2 carpets only (₹61,999)"],
                ["Carpet Size", "3 × 6 ft each"],
                ["Material", "Wool"],
                ["Knot Count", "150 knots per square inch"],
                ["Design", "Dragon & Phoenix – Rainbow Clouds"],
                ["Suitable For", "Living rooms, prayer and meditation rooms, offices and receptions"]
            ],
            careInstructions: [
                "Vacuum gently or shake out regularly to remove dust.",
                "Blot spills straight away with a clean, dry cloth; do not rub.",
                "Do not machine wash or soak in water.",
                "Professional rug cleaning is recommended for deep cleaning.",
                "Rotate the carpets occasionally so they wear evenly.",
                "Keep out of strong direct sunlight for long periods to protect the colours."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    carpetSetPhoenixOlive: {
        id: "EM-CARPET-009",
        name: "Tibetan Carpet Seating Set – Dragon & Phoenix – Olive",
        price: 99999,
        stock: 2,
        category: "Tibetan Carpets",
        collection: "traditional",
        optionTitle: "Choose Set",
        packOptions: [
            { label: "2 Carpets + 4 Backrests", quantity: 1, price: 99999 },
            { label: "2 Carpets only (no backrests)", quantity: 1, price: 61999 }
        ],
        wholesale: false,
        images: [
            "carpet-phoenix-olive-1.jpg",
            "carpet-phoenix-olive-2.jpg",
            "carpet-phoenix-olive-3.jpg",
            "carpet-phoenix-olive-4.jpg"
        ],
        description:
            "A complete Tibetan floor seating set in 150-knot wool: two 3 × 6 ft carpets and four matching backrests (also available as the two carpets only, without backrests). The design features blue dragons and colourful phoenixes on an olive-gold field, framed by a gold-and-blue key-pattern border. Lay the carpets side by side along a wall with the backrests behind for a traditional Tibetan sitting area in a living room, prayer room, meditation space or reception.",
        details: {
            productDetails: [
                ["Set Includes", "2 carpets + 4 backrests (₹99,999) or 2 carpets only (₹61,999)"],
                ["Carpet Size", "3 × 6 ft each"],
                ["Material", "Wool"],
                ["Knot Count", "150 knots per square inch"],
                ["Design", "Dragon & Phoenix – Olive"],
                ["Suitable For", "Living rooms, prayer and meditation rooms, offices and receptions"]
            ],
            careInstructions: [
                "Vacuum gently or shake out regularly to remove dust.",
                "Blot spills straight away with a clean, dry cloth; do not rub.",
                "Do not machine wash or soak in water.",
                "Professional rug cleaning is recommended for deep cleaning.",
                "Rotate the carpets occasionally so they wear evenly.",
                "Keep out of strong direct sunlight for long periods to protect the colours."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    dalaiLamaScrollSmall: {
        id: "EM-DECOR-004",
        name: "Dalai Lama Quote Velvet Scroll – Small",
        price: 79,
        stock: 10,
        category: "Wall Hangings",
        collection: "home-decor",
        optionTitle: "Choose Message & Colour",
        packOptions: [
            { label: "Never Give Up – Green", quantity: 1, price: 79 },
            { label: "Never Give Up – Saffron Yellow", quantity: 1, price: 79 },
            { label: "Never Give Up – Orange", quantity: 1, price: 79 },
            { label: "Never Give Up – Purple", quantity: 1, price: 79 },
            { label: "Never Give Up – Rust Brown", quantity: 1, price: 79 },
            { label: "Never Give Up – Sky Blue", quantity: 1, price: 79 },
            { label: "Never Give Up – Dark Green", quantity: 1, price: 79 },
            { label: "Never Give Up – Maroon", quantity: 1, price: 79 },
            { label: "Never Give Up – White", quantity: 1, price: 79 },
            { label: "The Paradox of Our Age – Green", quantity: 1, price: 79 },
            { label: "The Paradox of Our Age – Saffron Yellow", quantity: 1, price: 79 },
            { label: "The Paradox of Our Age – Orange", quantity: 1, price: 79 },
            { label: "The Paradox of Our Age – Purple", quantity: 1, price: 79 },
            { label: "The Paradox of Our Age – Rust Brown", quantity: 1, price: 79 },
            { label: "The Paradox of Our Age – Sky Blue", quantity: 1, price: 79 },
            { label: "The Paradox of Our Age – Dark Green", quantity: 1, price: 79 },
            { label: "The Paradox of Our Age – Maroon", quantity: 1, price: 79 },
            { label: "The Paradox of Our Age – White", quantity: 1, price: 79 },
            { label: "The True Meaning of Life – Green", quantity: 1, price: 79 },
            { label: "The True Meaning of Life – Saffron Yellow", quantity: 1, price: 79 },
            { label: "The True Meaning of Life – Orange", quantity: 1, price: 79 },
            { label: "The True Meaning of Life – Purple", quantity: 1, price: 79 },
            { label: "The True Meaning of Life – Rust Brown", quantity: 1, price: 79 },
            { label: "The True Meaning of Life – Sky Blue", quantity: 1, price: 79 },
            { label: "The True Meaning of Life – Dark Green", quantity: 1, price: 79 },
            { label: "The True Meaning of Life – Maroon", quantity: 1, price: 79 },
            { label: "The True Meaning of Life – White", quantity: 1, price: 79 },
            { label: "A Precious Human Life – Green", quantity: 1, price: 79 },
            { label: "A Precious Human Life – Saffron Yellow", quantity: 1, price: 79 },
            { label: "A Precious Human Life – Orange", quantity: 1, price: 79 },
            { label: "A Precious Human Life – Purple", quantity: 1, price: 79 },
            { label: "A Precious Human Life – Rust Brown", quantity: 1, price: 79 },
            { label: "A Precious Human Life – Sky Blue", quantity: 1, price: 79 },
            { label: "A Precious Human Life – Dark Green", quantity: 1, price: 79 },
            { label: "A Precious Human Life – Maroon", quantity: 1, price: 79 },
            { label: "A Precious Human Life – White", quantity: 1, price: 79 },
            { label: "Compassion – Green", quantity: 1, price: 79 },
            { label: "Compassion – Saffron Yellow", quantity: 1, price: 79 },
            { label: "Compassion – Orange", quantity: 1, price: 79 },
            { label: "Compassion – Purple", quantity: 1, price: 79 },
            { label: "Compassion – Rust Brown", quantity: 1, price: 79 },
            { label: "Compassion – Sky Blue", quantity: 1, price: 79 },
            { label: "Compassion – Dark Green", quantity: 1, price: 79 },
            { label: "Compassion – Maroon", quantity: 1, price: 79 },
            { label: "Compassion – White", quantity: 1, price: 79 }
        ],
        wholesale: true,
        images: [
            "scroll-small-1.jpg",
            "scroll-small-2.jpg",
            "scroll-small-3.jpg",
            "scroll-small-4.jpg"
        ],
        description:
            "A small Tibetan velvet wall scroll printed with a message from His Holiness the 14th Dalai Lama, with a gold Tibetan endless-knot border, light wooden rollers and a braided five-colour hanging cord with a wooden bead. It suits a desk wall, a study or a meditation corner, and makes a thoughtful small gift. Choose from five messages (Never Give Up, The Paradox of Our Age, The True Meaning of Life, A Precious Human Life, Compassion), each available in nine colours.",
        details: {
            productDetails: [
                ["Size", "27.3 × 9.5 cm (approx. 10.7 × 3.7 inches)"],
                ["Material", "Velvet fabric with printed message"],
                ["Messages", "Never Give Up, The Paradox of Our Age, The True Meaning of Life, A Precious Human Life, Compassion"],
                ["Colours", "Green, Saffron Yellow, Orange, Purple, Rust Brown, Sky Blue, Dark Green, Maroon, White"],
                ["Finish", "Gold Tibetan border, wooden rollers, braided five-colour hanging cord with wooden bead"],
                ["Suitable For", "Desks, studies, meditation corners and gifting"]
            ],
            careInstructions: [
                "Dust gently with a soft dry cloth or brush.",
                "Spot clean only with a slightly damp cloth; do not machine wash or soak.",
                "Keep away from long periods of strong direct sunlight to protect the colours.",
                "Roll loosely around the rod for storage; do not fold."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    dalaiLamaScrollLarge: {
        id: "EM-DECOR-005",
        name: "Dalai Lama Quote Framed Scroll – Large",
        price: 119,
        stock: 10,
        category: "Wall Hangings",
        collection: "home-decor",
        optionTitle: "Choose Message & Colour",
        packOptions: [
            { label: "Never Give Up – Red", quantity: 1, price: 119 },
            { label: "Never Give Up – Maroon", quantity: 1, price: 119 },
            { label: "Never Give Up – Navy Blue", quantity: 1, price: 119 },
            { label: "Never Give Up – Light Purple", quantity: 1, price: 119 },
            { label: "Never Give Up – Yellow", quantity: 1, price: 119 },
            { label: "The Paradox of Our Age – Red", quantity: 1, price: 119 },
            { label: "The Paradox of Our Age – Maroon", quantity: 1, price: 119 },
            { label: "The Paradox of Our Age – Navy Blue", quantity: 1, price: 119 },
            { label: "The Paradox of Our Age – Light Purple", quantity: 1, price: 119 },
            { label: "The Paradox of Our Age – Yellow", quantity: 1, price: 119 },
            { label: "The True Meaning of Life – Red", quantity: 1, price: 119 },
            { label: "The True Meaning of Life – Maroon", quantity: 1, price: 119 },
            { label: "The True Meaning of Life – Navy Blue", quantity: 1, price: 119 },
            { label: "The True Meaning of Life – Light Purple", quantity: 1, price: 119 },
            { label: "The True Meaning of Life – Yellow", quantity: 1, price: 119 },
            { label: "A Precious Human Life – Red", quantity: 1, price: 119 },
            { label: "A Precious Human Life – Maroon", quantity: 1, price: 119 },
            { label: "A Precious Human Life – Navy Blue", quantity: 1, price: 119 },
            { label: "A Precious Human Life – Light Purple", quantity: 1, price: 119 },
            { label: "A Precious Human Life – Yellow", quantity: 1, price: 119 },
            { label: "Compassion – Red", quantity: 1, price: 119 },
            { label: "Compassion – Maroon", quantity: 1, price: 119 },
            { label: "Compassion – Navy Blue", quantity: 1, price: 119 },
            { label: "Compassion – Light Purple", quantity: 1, price: 119 },
            { label: "Compassion – Yellow", quantity: 1, price: 119 }
        ],
        wholesale: true,
        images: [
            "scroll-large-1.jpg",
            "scroll-large-2.jpg"
        ],
        description:
            "A Tibetan wall scroll with a message from His Holiness the 14th Dalai Lama printed on a coloured panel, set in a black fabric frame with ornate gold Tibetan endless-knot corner designs. It has light wooden rods top and bottom and a braided five-colour hanging cord. Choose from five messages (Never Give Up, The Paradox of Our Age, The True Meaning of Life, A Precious Human Life, Compassion), each available in five colours.",
        details: {
            productDetails: [
                ["Size", "14.3 × 8.3 inches (approx. 36.3 × 21.1 cm)"],
                ["Messages", "Never Give Up, The Paradox of Our Age, The True Meaning of Life, A Precious Human Life, Compassion"],
                ["Colours", "Red, Maroon, Navy Blue, Light Purple, Yellow"],
                ["Finish", "Black fabric frame, gold Tibetan corner designs, wooden rods, braided five-colour hanging cord"],
                ["Suitable For", "Homes, offices, studies, meditation spaces and gifting"]
            ],
            careInstructions: [
                "Dust gently with a soft dry cloth or brush.",
                "Spot clean only with a slightly damp cloth; do not machine wash or soak.",
                "Keep away from long periods of strong direct sunlight to protect the colours.",
                "Roll loosely around the rod for storage; do not fold."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    buddhaWisdomScroll: {
        id: "EM-DECOR-006",
        name: "Buddha Wisdom Quote Scroll",
        price: 99,
        stock: 10,
        category: "Wall Hangings",
        collection: "home-decor",
        optionTitle: "Choose Design",
        packOptions: [
            { label: "Blue – All That We Are", quantity: 1, price: 99 },
            { label: "Yellow – Smile", quantity: 1, price: 99 },
            { label: "Navy – Thousands of Candles", quantity: 1, price: 99 },
            { label: "Olive Brown – Hate Is Never Conquered by Hate", quantity: 1, price: 99 },
            { label: "Rust Red – All Conditioned Things Are Impermanent", quantity: 1, price: 99 },
            { label: "Green – There Is No Fear", quantity: 1, price: 99 },
            { label: "Dark Green – One Moment Can Change a Day", quantity: 1, price: 99 },
            { label: "Sky Blue – The Mind Is Like Water", quantity: 1, price: 99 },
            { label: "Cream – Love Yourself", quantity: 1, price: 99 }
        ],
        wholesale: true,
        images: [
            "buddha-scroll-1.jpg",
            "buddha-scroll-2.jpg",
            "buddha-scroll-3.jpg"
        ],
        description:
            "A Tibetan canvas wall scroll with a teaching of the Buddha, the mantra Om Mani Padme Hum in Tibetan script, the eight auspicious symbols and a Himalayan stupa landscape, finished with a colourful Tibetan border and a wooden rod. Nine designs, each with its own quote and colour, so you can pick the message that speaks to you.",
        details: {
            productDetails: [
                ["Size", "14.5 × 8.3 inches (approx. 36.8 × 21.1 cm)"],
                ["Material", "Printed canvas with fabric border"],
                ["Designs", "9 designs, each with its own quote and colour (see the last photo)"],
                ["Features", "Om Mani Padme Hum, eight auspicious symbols, Himalayan stupa landscape"],
                ["Finish", "Colourful Tibetan border, wooden rod, fabric hanging loop"],
                ["Suitable For", "Homes, offices, meditation spaces, shrine rooms and gifting"]
            ],
            careInstructions: [
                "Dust gently with a soft dry cloth or brush.",
                "Spot clean only with a slightly damp cloth; do not machine wash or soak.",
                "Keep away from long periods of strong direct sunlight to protect the colours.",
                "Roll loosely around the rod for storage; do not fold."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    journalBlueCotton: {
        id: "EM-JOURNAL-001",
        name: "Blue Cotton Paper Pocket Journal",
        price: 89,
        stock: 9,
        category: "Handmade Journals",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "journal-blue-cotton-1.jpg",
            "journal-blue-cotton-2.jpg",
            "journal-blue-cotton-3.jpg"
        ],
        description:
            "A tiny pocket journal with a shimmering blue handmade-paper cover, a fold-over flap, a bamboo toggle and a colourful braided cord. Small enough for a shirt pocket or travel bag, it is perfect for notes, mantras, travel jottings or as a small gift. The pages are 100% cotton handmade paper, tree-free and handmade by Tibetan refugee artisans in India; small flecks and fibres are natural marks of handmade paper, so every journal is unique.",
        details: {
            productDetails: [
                ["Size", "A7 · 7.5 × 10 cm (approx. 3 × 4 in)"],
                ["Paper", "100% cotton handmade paper (tree-free)"],
                ["Cover", "Shimmering crinkle-textured blue handmade paper, hard cover with fold-over flap"],
                ["Closure", "Bamboo toggle with a braided five-colour cord and wooden bead"],
                ["Binding", "Hand-sewn"],
                ["Made By", "Handmade by Tibetan refugee artisans, Made in India"],
                ["Suitable For", "Journaling, sketching, travel notes, prayers and mantras, and gifting"]
            ],
            careInstructions: [
                "Keep dry and away from moisture.",
                "Works well with pencil, ballpoint and gel pens; test fountain pens and markers first, as handmade paper can feather.",
                "Wipe the cover gently with a soft dry cloth; do not wash.",
                "Slight variations in colour and texture are natural in handmade products."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    journalPurpleCotton: {
        id: "EM-JOURNAL-002",
        name: "Purple Cotton Paper Pocket Journal",
        price: 99,
        stock: 9,
        category: "Handmade Journals",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "journal-purple-cotton-1.jpg",
            "journal-purple-cotton-2.jpg",
            "journal-purple-cotton-3.jpg"
        ],
        description:
            "A small journal with a shimmering violet handmade-paper cover, a fold-over flap and a bamboo toggle laced with a colourful braided cord. A handy size for daily notes, sketches, prayers or gifting. The pages are 100% cotton handmade paper, tree-free and handmade by Tibetan refugee artisans in India; small flecks and fibres are natural marks of handmade paper, so every journal is unique.",
        details: {
            productDetails: [
                ["Size", "B7 · 9.5 × 12.5 cm (approx. 3.75 × 5 in)"],
                ["Paper", "100% cotton handmade paper (tree-free)"],
                ["Cover", "Shimmering crinkle-textured purple handmade paper, hard cover with fold-over flap"],
                ["Closure", "Bamboo toggle with a braided five-colour cord laced through the flap and a wooden bead"],
                ["Binding", "Hand-sewn"],
                ["Made By", "Handmade by Tibetan refugee artisans, Made in India"],
                ["Suitable For", "Journaling, sketching, travel notes, prayers and mantras, and gifting"]
            ],
            careInstructions: [
                "Keep dry and away from moisture.",
                "Works well with pencil, ballpoint and gel pens; test fountain pens and markers first, as handmade paper can feather.",
                "Wipe the cover gently with a soft dry cloth; do not wash.",
                "Slight variations in colour and texture are natural in handmade products."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    journalOmLeather: {
        id: "EM-JOURNAL-003",
        name: "Om Leather Pocket Journal",
        price: 89,
        stock: 9,
        category: "Handmade Journals",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "journal-om-leather-1.jpg",
            "journal-om-leather-2.jpg",
            "journal-om-leather-3.jpg"
        ],
        description:
            "A pocket journal bound in brown leather, embossed with the sacred Om symbol on the front and a floral pattern on the back, closed with a leather button and wrap cord. A meaningful companion for mantras, gratitude notes and daily reflections. The pages are 100% cotton handmade paper, tree-free and handmade by Tibetan refugee artisans in India; small flecks and fibres are natural marks of handmade paper, so every journal is unique.",
        details: {
            productDetails: [
                ["Size", "A7 · 7.4 × 10.5 cm (approx. 2.9 × 4.1 in)"],
                ["Paper", "100% cotton handmade paper (tree-free)"],
                ["Cover", "Brown leather embossed with Om on the front and a floral pattern on the back"],
                ["Closure", "Leather button with wrap-around cord"],
                ["Binding", "Hand-sewn"],
                ["Made By", "Handmade by Tibetan refugee artisans, Made in India"],
                ["Suitable For", "Journaling, sketching, travel notes, prayers and mantras, and gifting"]
            ],
            careInstructions: [
                "Keep dry and away from moisture.",
                "Works well with pencil, ballpoint and gel pens; test fountain pens and markers first, as handmade paper can feather.",
                "Wipe the cover gently with a soft dry cloth; do not wash.",
                "Slight variations in colour and texture are natural in handmade products."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    journalElephantLeather: {
        id: "EM-JOURNAL-004",
        name: "Elephant Leather Journal",
        price: 169,
        stock: 9,
        category: "Handmade Journals",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "journal-elephant-leather-1.jpg",
            "journal-elephant-leather-2.jpg",
            "journal-elephant-leather-3.jpg"
        ],
        description:
            "A large journal in natural leather, embossed with a majestic elephant on the front and a traditional pattern on the back, with a button and cord closure. A generous size for journaling, sketching, travel diaries or a special gift. The pages are 100% cotton handmade paper, tree-free and handmade by Tibetan refugee artisans in India; small flecks and fibres are natural marks of handmade paper, so every journal is unique.",
        details: {
            productDetails: [
                ["Size", "A5 · 15 × 22.5 cm (approx. 5.9 × 8.9 in)"],
                ["Paper", "100% cotton handmade paper (tree-free)"],
                ["Cover", "Leather embossed with an elephant on the front and a traditional pattern on the back"],
                ["Closure", "Leather button with wrap-around cord"],
                ["Binding", "Hand-sewn"],
                ["Made By", "Handmade by Tibetan refugee artisans, Made in India"],
                ["Suitable For", "Journaling, sketching, travel notes, prayers and mantras, and gifting"]
            ],
            careInstructions: [
                "Keep dry and away from moisture.",
                "Works well with pencil, ballpoint and gel pens; test fountain pens and markers first, as handmade paper can feather.",
                "Wipe the cover gently with a soft dry cloth; do not wash.",
                "Slight variations in colour and texture are natural in handmade products."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    journalBodhiLeafOrange: {
        id: "EM-JOURNAL-005",
        name: "Bodhi Leaf Journal – Orange",
        price: 99,
        stock: 9,
        category: "Handmade Journals",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "journal-bodhi-leaf-orange-1.jpg",
            "journal-bodhi-leaf-orange-2.jpg"
        ],
        description:
            "A real pressed bodhi leaf, the tree under which the Buddha attained enlightenment, set on a warm orange crinkled handmade-paper cover and tied with a colourful braided cord. A peaceful journal for reflections, prayers and gifting. The pages are 100% cotton handmade paper, tree-free and handmade by Tibetan refugee artisans in India; small flecks and fibres are natural marks of handmade paper, so every journal is unique.",
        details: {
            productDetails: [
                ["Size", "B7 · 9 × 13 cm (approx. 3.5 × 5.1 in)"],
                ["Paper", "100% cotton handmade paper (tree-free)"],
                ["Cover", "Crinkled orange handmade paper with a real pressed bodhi (peepal) leaf on the front"],
                ["Closure", "Braided five-colour wrap cord"],
                ["Binding", "Hand-sewn"],
                ["Made By", "Handmade by Tibetan refugee artisans, Made in India"],
                ["Suitable For", "Journaling, sketching, travel notes, prayers and mantras, and gifting"]
            ],
            careInstructions: [
                "Keep dry and away from moisture.",
                "Works well with pencil, ballpoint and gel pens; test fountain pens and markers first, as handmade paper can feather.",
                "Wipe the cover gently with a soft dry cloth; do not wash.",
                "Slight variations in colour and texture are natural in handmade products."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    journalBodhiLeafPurple: {
        id: "EM-JOURNAL-006",
        name: "Bodhi Leaf Pocket Journal – Purple",
        price: 89,
        stock: 9,
        category: "Handmade Journals",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "journal-bodhi-leaf-purple-1.jpg",
            "journal-bodhi-leaf-purple-2.jpg"
        ],
        description:
            "A pocket journal with a real pressed bodhi leaf on a shimmering purple crinkled handmade-paper cover, tied with a braided five-colour cord. Small, light and meaningful, ideal for mantras, notes and gifts. The pages are 100% cotton handmade paper, tree-free and handmade by Tibetan refugee artisans in India; small flecks and fibres are natural marks of handmade paper, so every journal is unique.",
        details: {
            productDetails: [
                ["Size", "A7 · 7 × 10 cm (approx. 2.75 × 4 in)"],
                ["Paper", "100% cotton handmade paper (tree-free)"],
                ["Cover", "Crinkled purple handmade paper with a real pressed bodhi (peepal) leaf on the front"],
                ["Closure", "Braided five-colour wrap cord"],
                ["Binding", "Hand-sewn"],
                ["Made By", "Handmade by Tibetan refugee artisans, Made in India"],
                ["Suitable For", "Journaling, sketching, travel notes, prayers and mantras, and gifting"]
            ],
            careInstructions: [
                "Keep dry and away from moisture.",
                "Works well with pencil, ballpoint and gel pens; test fountain pens and markers first, as handmade paper can feather.",
                "Wipe the cover gently with a soft dry cloth; do not wash.",
                "Slight variations in colour and texture are natural in handmade products."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    journalBrocadeMaroonCord: {
        id: "EM-JOURNAL-007",
        name: "Maroon Brocade Journal – Cord Tie",
        price: 169,
        stock: 9,
        category: "Handmade Journals",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "journal-brocade-maroon-cord-1.jpg",
            "journal-brocade-maroon-cord-2.jpg"
        ],
        description:
            "A large journal wrapped in rich maroon brocade woven with a gold-green floral pattern, with a fold-over flap and black cord tie. Elegant enough for gifting and roomy enough for journaling, planning and sketching. The pages are 100% cotton handmade paper, tree-free and handmade by Tibetan refugee artisans in India; small flecks and fibres are natural marks of handmade paper, so every journal is unique.",
        details: {
            productDetails: [
                ["Size", "A5 · 16 × 21 cm (approx. 6.3 × 8.3 in)"],
                ["Paper", "100% cotton handmade paper (tree-free)"],
                ["Cover", "Maroon brocade fabric woven with a gold-green floral pattern, with fold-over flap"],
                ["Closure", "Black cord tie"],
                ["Binding", "Hand-sewn"],
                ["Made By", "Handmade by Tibetan refugee artisans, Made in India"],
                ["Suitable For", "Journaling, sketching, travel notes, prayers and mantras, and gifting"]
            ],
            careInstructions: [
                "Keep dry and away from moisture.",
                "Works well with pencil, ballpoint and gel pens; test fountain pens and markers first, as handmade paper can feather.",
                "Wipe the cover gently with a soft dry cloth; do not wash.",
                "Slight variations in colour and texture are natural in handmade products."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    journalBrocadeMaroonClasp: {
        id: "EM-JOURNAL-008",
        name: "Maroon Brocade Journal – Metal Clasp",
        price: 149,
        stock: 9,
        category: "Handmade Journals",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "journal-brocade-maroon-clasp-1.jpg",
            "journal-brocade-maroon-clasp-2.jpg"
        ],
        description:
            "A brocade-covered journal in deep maroon with a gold-green floral weave, closed with an antique-finish metal clasp on a fold-over flap. A classic, gift-ready journal for writing and keepsakes. The pages are 100% cotton handmade paper, tree-free and handmade by Tibetan refugee artisans in India; small flecks and fibres are natural marks of handmade paper, so every journal is unique.",
        details: {
            productDetails: [
                ["Size", "B6 · 14 × 18 cm (approx. 5.5 × 7.1 in)"],
                ["Paper", "100% cotton handmade paper (tree-free)"],
                ["Cover", "Maroon brocade fabric woven with a gold-green floral pattern, with fold-over flap"],
                ["Closure", "Antique-finish metal clasp"],
                ["Binding", "Hand-sewn"],
                ["Made By", "Handmade by Tibetan refugee artisans, Made in India"],
                ["Suitable For", "Journaling, sketching, travel notes, prayers and mantras, and gifting"]
            ],
            careInstructions: [
                "Keep dry and away from moisture.",
                "Works well with pencil, ballpoint and gel pens; test fountain pens and markers first, as handmade paper can feather.",
                "Wipe the cover gently with a soft dry cloth; do not wash.",
                "Slight variations in colour and texture are natural in handmade products."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    journalChakra: {
        id: "EM-JOURNAL-009",
        name: "Chakra (Dharma Wheel) Journal",
        price: 189,
        stock: 9,
        category: "Handmade Journals",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "journal-chakra-1.jpg",
            "journal-chakra-2.jpg"
        ],
        description:
            "A tall journal featuring the Dharma Wheel (Chakra), one of the Eight Auspicious Symbols of Tibetan Buddhism, printed in gold and brown within traditional Tibetan borders, tied with a braided five-colour cord. A meaningful journal for study notes, reflections and gifting. The pages are 100% cotton handmade paper, tree-free and handmade by Tibetan refugee artisans in India; small flecks and fibres are natural marks of handmade paper, so every journal is unique.",
        details: {
            productDetails: [
                ["Size", "A5 tall · 14 × 24 cm (approx. 5.5 × 9.4 in)"],
                ["Paper", "100% cotton handmade paper (tree-free)"],
                ["Cover", "Light blue printed handmade paper with the Dharma Wheel in gold and traditional Tibetan borders; patterned back"],
                ["Closure", "Braided five-colour wrap cord"],
                ["Binding", "Hand-sewn"],
                ["Made By", "Handmade by Tibetan refugee artisans, Made in India"],
                ["Suitable For", "Journaling, sketching, travel notes, prayers and mantras, and gifting"]
            ],
            careInstructions: [
                "Keep dry and away from moisture.",
                "Works well with pencil, ballpoint and gel pens; test fountain pens and markers first, as handmade paper can feather.",
                "Wipe the cover gently with a soft dry cloth; do not wash.",
                "Slight variations in colour and texture are natural in handmade products."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    journalPaintedElephant: {
        id: "EM-JOURNAL-010",
        name: "Painted Elephant Journal (Landscape)",
        price: 129,
        stock: 9,
        category: "Handmade Journals",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "journal-painted-elephant-1.jpg",
            "journal-painted-elephant-2.jpg",
            "journal-painted-elephant-3.jpg"
        ],
        description:
            "A landscape-format journal with a hand-painted royal elephant in gold, green and grey on a peach cover with a decorative blue border, tied with a braided five-colour cord. Opens sideways, great for sketching, travel notes and gifting. The pages are 100% cotton handmade paper, tree-free and handmade by Tibetan refugee artisans in India; small flecks and fibres are natural marks of handmade paper, so every journal is unique.",
        details: {
            productDetails: [
                ["Size", "A6 landscape · 16.5 × 11 cm (approx. 6.5 × 4.3 in)"],
                ["Paper", "100% cotton handmade paper (tree-free)"],
                ["Cover", "Hand-painted royal elephant with gold details and a blue border on peach handmade paper"],
                ["Closure", "Braided five-colour wrap cord"],
                ["Binding", "Hand-sewn"],
                ["Made By", "Handmade by Tibetan refugee artisans, Made in India"],
                ["Suitable For", "Journaling, sketching, travel notes, prayers and mantras, and gifting"]
            ],
            careInstructions: [
                "Keep dry and away from moisture.",
                "Works well with pencil, ballpoint and gel pens; test fountain pens and markers first, as handmade paper can feather.",
                "Wipe the cover gently with a soft dry cloth; do not wash.",
                "Slight variations in colour and texture are natural in handmade products."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    journalBrocadeSilver: {
        id: "EM-JOURNAL-011",
        name: "Silver Brocade Journal – Button Closure",
        price: 99,
        stock: 9,
        category: "Handmade Journals",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "journal-brocade-silver-1.jpg",
            "journal-brocade-silver-2.jpg"
        ],
        description:
            "A small journal covered in silver brocade with black dots and a gold and orange floral design, finished with a fold-over flap and wooden button closure. Compact, stylish and ready to gift. The pages are 100% cotton handmade paper, tree-free and handmade by Tibetan refugee artisans in India; small flecks and fibres are natural marks of handmade paper, so every journal is unique.",
        details: {
            productDetails: [
                ["Size", "B7 · 9.5 × 12.5 cm (approx. 3.75 × 5 in)"],
                ["Paper", "100% cotton handmade paper (tree-free)"],
                ["Cover", "Silver brocade with black polka dots and a gold and orange floral design, with fold-over flap"],
                ["Closure", "Wooden button with elastic cord loop"],
                ["Binding", "Hand-sewn"],
                ["Made By", "Handmade by Tibetan refugee artisans, Made in India"],
                ["Suitable For", "Journaling, sketching, travel notes, prayers and mantras, and gifting"]
            ],
            careInstructions: [
                "Keep dry and away from moisture.",
                "Works well with pencil, ballpoint and gel pens; test fountain pens and markers first, as handmade paper can feather.",
                "Wipe the cover gently with a soft dry cloth; do not wash.",
                "Slight variations in colour and texture are natural in handmade products."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    journalBrocadeGreen: {
        id: "EM-JOURNAL-012",
        name: "Green Brocade Journal",
        price: 149,
        stock: 9,
        category: "Handmade Journals",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "journal-brocade-green-1.jpg",
            "journal-brocade-green-2.jpg"
        ],
        description:
            "An olive-green brocade journal with black dots and cream and orange floral circles, with a fold-over flap and black cord tie. A comfortable medium size for journaling, planning and gifting. The pages are 100% cotton handmade paper, tree-free and handmade by Tibetan refugee artisans in India; small flecks and fibres are natural marks of handmade paper, so every journal is unique.",
        details: {
            productDetails: [
                ["Size", "B6 · 13.5 × 18 cm (approx. 5.3 × 7.1 in)"],
                ["Paper", "100% cotton handmade paper (tree-free)"],
                ["Cover", "Olive green brocade with black polka dots and a cream and orange floral design, with fold-over flap"],
                ["Closure", "Black cord tie"],
                ["Binding", "Hand-sewn"],
                ["Made By", "Handmade by Tibetan refugee artisans, Made in India"],
                ["Suitable For", "Journaling, sketching, travel notes, prayers and mantras, and gifting"]
            ],
            careInstructions: [
                "Keep dry and away from moisture.",
                "Works well with pencil, ballpoint and gel pens; test fountain pens and markers first, as handmade paper can feather.",
                "Wipe the cover gently with a soft dry cloth; do not wash.",
                "Slight variations in colour and texture are natural in handmade products."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    journalKalasa: {
        id: "EM-JOURNAL-013",
        name: "Kalasa (Treasure Vase) Journal",
        price: 99,
        stock: 9,
        category: "Handmade Journals",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "journal-kalasa-1.jpg",
            "journal-kalasa-2.jpg"
        ],
        description:
            "A small journal featuring the Kalasa (Treasure Vase), one of the Eight Auspicious Symbols of Tibetan Buddhism and a symbol of abundance, printed in blue and gold within traditional Tibetan borders and tied with a braided five-colour cord. The pages are 100% cotton handmade paper, tree-free and handmade by Tibetan refugee artisans in India; small flecks and fibres are natural marks of handmade paper, so every journal is unique.",
        details: {
            productDetails: [
                ["Size", "B7 · 9 × 13 cm (approx. 3.5 × 5.1 in)"],
                ["Paper", "100% cotton handmade paper (tree-free)"],
                ["Cover", "Rose-red printed handmade paper with the Treasure Vase in blue and gold and traditional Tibetan borders; patterned back"],
                ["Closure", "Braided five-colour wrap cord"],
                ["Binding", "Hand-sewn"],
                ["Made By", "Handmade by Tibetan refugee artisans, Made in India"],
                ["Suitable For", "Journaling, sketching, travel notes, prayers and mantras, and gifting"]
            ],
            careInstructions: [
                "Keep dry and away from moisture.",
                "Works well with pencil, ballpoint and gel pens; test fountain pens and markers first, as handmade paper can feather.",
                "Wipe the cover gently with a soft dry cloth; do not wash.",
                "Slight variations in colour and texture are natural in handmade products."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    journalWovenStripe: {
        id: "EM-JOURNAL-014",
        name: "Himalayan Woven Stripe Journal",
        price: 169,
        stock: 9,
        category: "Handmade Journals",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "journal-woven-stripe-1.jpg",
            "journal-woven-stripe-2.jpg"
        ],
        description:
            "A large journal wrapped in vibrant Himalayan woven fabric with bands of traditional motifs in red, blue, gold and pink, with a fold-over flap and black cord tie. Bright, durable and full of mountain character. The pages are 100% cotton handmade paper, tree-free and handmade by Tibetan refugee artisans in India; small flecks and fibres are natural marks of handmade paper, so every journal is unique.",
        details: {
            productDetails: [
                ["Size", "A5 · 16.5 × 21.5 cm (approx. 6.5 × 8.5 in)"],
                ["Paper", "100% cotton handmade paper (tree-free)"],
                ["Cover", "Colourful Himalayan woven fabric with traditional motifs, with fold-over flap"],
                ["Closure", "Black cord tie"],
                ["Binding", "Hand-sewn"],
                ["Made By", "Handmade by Tibetan refugee artisans, Made in India"],
                ["Suitable For", "Journaling, sketching, travel notes, prayers and mantras, and gifting"]
            ],
            careInstructions: [
                "Keep dry and away from moisture.",
                "Works well with pencil, ballpoint and gel pens; test fountain pens and markers first, as handmade paper can feather.",
                "Wipe the cover gently with a soft dry cloth; do not wash.",
                "Slight variations in colour and texture are natural in handmade products."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    journalBuddhaQuote: {
        id: "EM-JOURNAL-015",
        name: "Buddha Quote Journal",
        price: 199,
        stock: 9,
        category: "Handmade Journals",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "journal-buddha-quote-1.jpg",
            "journal-buddha-quote-2.jpg"
        ],
        description:
            "A large hardcover journal in green crinkled handmade paper with a gold Buddha print and a teaching of the Buddha set in a window on the front, closed with a black elastic band. A thoughtful journal for daily writing, study notes and reflection. The pages are 100% cotton handmade paper, tree-free and handmade by Tibetan refugee artisans in India; small flecks and fibres are natural marks of handmade paper, so every journal is unique.",
        details: {
            productDetails: [
                ["Size", "B5 · 16 × 25.5 cm (approx. 6.3 × 10 in)"],
                ["Paper", "100% cotton handmade paper (tree-free)"],
                ["Cover", "Green crinkled handmade paper with a framed gold Buddha print and quote under a clear window"],
                ["Closure", "Black elastic band"],
                ["Binding", "Hand-sewn"],
                ["Made By", "Handmade by Tibetan refugee artisans, Made in India"],
                ["Suitable For", "Journaling, sketching, travel notes, prayers and mantras, and gifting"]
            ],
            careInstructions: [
                "Keep dry and away from moisture.",
                "Works well with pencil, ballpoint and gel pens; test fountain pens and markers first, as handmade paper can feather.",
                "Wipe the cover gently with a soft dry cloth; do not wash.",
                "Slight variations in colour and texture are natural in handmade products."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    doorCurtainNavy: {
        id: "EM-DECOR-001",
        name: "Tibetan Door Curtain – Navy & White",
        price: 799,
        stock: 10,
        category: "Tibetan Door Curtains",
        collection: "home-decor",
        wholesale: true,
        images: [
            "curtain-navy-1.jpg",
            "curtain-navy-2.jpg",
            "curtain-navy-3.jpg"
        ],
        description: "A traditional Tibetan door curtain (go-yol) with a see-through navy blue lace panel that lets soft light and air pass through while keeping your privacy. It is framed with a white border and a large white appliqué Endless Knot (Pelbeu), the auspicious symbol of harmony and lasting good fortune, with navy diamond accents and a pleated five-colour valance (blue, yellow, red, green) at the top. Suitable for indoor doorways and outer entrance doors, as well as balconies, altar rooms and meditation spaces.",
        details: {
            productDetails: [
                [
                    "Size",
                    "70\" × 39\" (approx. 178 × 99 cm)"
                ],
                [
                    "Panel",
                    "Sheer, see-through navy blue lace with floral pattern"
                ],
                [
                    "Design",
                    "Large white appliqué Endless Knot with white border and navy diamond accents"
                ],
                [
                    "Valance",
                    "Pleated five-colour valance (blue, yellow, red, green)"
                ],
                [
                    "Hanging",
                    "Fabric loops at the top, for a curtain rod or hooks"
                ],
                [
                    "Suitable For",
                    "Indoor doorways, outer entrance doors, balconies, altar rooms and meditation spaces"
                ]
            ],
            careInstructions: [
                "Gentle cold hand wash.",
                "Do not bleach or wring.",
                "Dry in the shade to protect the colours.",
                "Iron on low heat from the back, not directly on the appliqué."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    doorCurtainGreen: {
        id: "EM-DECOR-002",
        name: "Tibetan Door Curtain – Green & White",
        price: 799,
        stock: 10,
        category: "Tibetan Door Curtains",
        collection: "home-decor",
        wholesale: true,
        images: [
            "curtain-green-1.jpg",
            "curtain-green-2.jpg",
            "curtain-green-3.jpg"
        ],
        description: "A traditional Tibetan door curtain (go-yol) with a see-through bright green lace panel that lets soft light and air pass through while keeping your privacy. It is framed with a white border and a large white appliqué Endless Knot (Pelbeu), the auspicious symbol of harmony and lasting good fortune, with dark green diamond accents and a pleated five-colour valance (blue, yellow, red, green) at the top. Suitable for indoor doorways and outer entrance doors, as well as balconies, altar rooms and meditation spaces.",
        details: {
            productDetails: [
                [
                    "Size",
                    "66\" × 38\" (approx. 168 × 96.5 cm)"
                ],
                [
                    "Panel",
                    "Sheer, see-through bright green lace with floral pattern"
                ],
                [
                    "Design",
                    "Large white appliqué Endless Knot with white border and dark green diamond accents"
                ],
                [
                    "Valance",
                    "Pleated five-colour valance (blue, yellow, red, green)"
                ],
                [
                    "Hanging",
                    "Fabric loops at the top, for a curtain rod or hooks"
                ],
                [
                    "Suitable For",
                    "Indoor doorways, outer entrance doors, balconies, altar rooms and meditation spaces"
                ]
            ],
            careInstructions: [
                "Gentle cold hand wash.",
                "Do not bleach or wring.",
                "Dry in the shade to protect the colours.",
                "Iron on low heat from the back, not directly on the appliqué."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    doorCurtainRoyalBlue: {
        id: "EM-DECOR-003",
        name: "Tibetan Door Curtain – Royal Blue & White",
        price: 799,
        stock: 10,
        category: "Tibetan Door Curtains",
        collection: "home-decor",
        wholesale: true,
        images: [
            "curtain-royal-blue-1.jpg",
            "curtain-royal-blue-2.jpg",
            "curtain-royal-blue-3.jpg"
        ],
        description: "A traditional Tibetan door curtain (go-yol) with a see-through royal blue lace panel that lets soft light and air pass through while keeping your privacy. It is framed with a white border and a large white appliqué Endless Knot (Pelbeu), the auspicious symbol of harmony and lasting good fortune, with royal blue diamond accents and a pleated five-colour valance (blue, yellow, red, green) at the top. Suitable for indoor doorways and outer entrance doors, as well as balconies, altar rooms and meditation spaces.",
        details: {
            productDetails: [
                [
                    "Size",
                    "71\" × 38\" (approx. 180 × 96.5 cm)"
                ],
                [
                    "Panel",
                    "Sheer, see-through royal blue lace with floral pattern"
                ],
                [
                    "Design",
                    "Large white appliqué Endless Knot with white border and royal blue diamond accents"
                ],
                [
                    "Valance",
                    "Pleated five-colour valance (blue, yellow, red, green)"
                ],
                [
                    "Hanging",
                    "Fabric loops at the top, for a curtain rod or hooks"
                ],
                [
                    "Suitable For",
                    "Indoor doorways, outer entrance doors, balconies, altar rooms and meditation spaces"
                ]
            ],
            careInstructions: [
                "Gentle cold hand wash.",
                "Do not bleach or wring.",
                "Dry in the shade to protect the colours.",
                "Iron on low heat from the back, not directly on the appliqué."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    doorCurtainMaroonSaffron: {
        id: "EM-DECOR-004",
        name: "Tibetan Door Curtain – Maroon & Saffron",
        price: 799,
        stock: 10,
        category: "Tibetan Door Curtains",
        collection: "home-decor",
        wholesale: true,
        images: [
            "curtain-maroon-saffron-1.jpg",
            "curtain-maroon-saffron-2.jpg",
            "curtain-maroon-saffron-3.jpg"
        ],
        description: "A traditional Tibetan door curtain (go-yol) with a see-through deep maroon lace panel that lets soft light and air pass through while keeping your privacy. It is framed with a saffron yellow border and a large saffron yellow appliqué Endless Knot (Pelbeu), the auspicious symbol of harmony and lasting good fortune, with maroon diamond accents and a pleated five-colour valance (blue, yellow, red, green) at the top. Suitable for indoor doorways and outer entrance doors, as well as balconies, altar rooms and meditation spaces.",
        details: {
            productDetails: [
                [
                    "Size",
                    "71\" × 37\" (approx. 180 × 94 cm)"
                ],
                [
                    "Panel",
                    "Sheer, see-through deep maroon lace with floral pattern"
                ],
                [
                    "Design",
                    "Large saffron yellow appliqué Endless Knot with saffron yellow border and maroon diamond accents"
                ],
                [
                    "Valance",
                    "Pleated five-colour valance (blue, yellow, red, green)"
                ],
                [
                    "Hanging",
                    "Fabric loops at the top, for a curtain rod or hooks"
                ],
                [
                    "Suitable For",
                    "Indoor doorways, outer entrance doors, balconies, altar rooms and meditation spaces"
                ]
            ],
            careInstructions: [
                "Gentle cold hand wash.",
                "Do not bleach or wring.",
                "Dry in the shade to protect the colours.",
                "Iron on low heat from the back, not directly on the appliqué."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    doorCurtainWhiteBlue: {
        id: "EM-DECOR-005",
        name: "Tibetan Door Curtain – White & Royal Blue",
        price: 799,
        stock: 10,
        category: "Tibetan Door Curtains",
        collection: "home-decor",
        wholesale: true,
        images: [
            "curtain-white-blue-1.jpg",
            "curtain-white-blue-2.jpg",
            "curtain-white-blue-3.jpg"
        ],
        description: "A traditional Tibetan door curtain (go-yol) with a see-through white lace panel that lets soft light and air pass through while keeping your privacy. It is framed with a royal blue border and a large royal blue appliqué Endless Knot (Pelbeu), the auspicious symbol of harmony and lasting good fortune, with white diamond accents and a pleated five-colour valance (blue, yellow, red, green) at the top. Suitable for indoor doorways and outer entrance doors, as well as balconies, altar rooms and meditation spaces.",
        details: {
            productDetails: [
                [
                    "Size",
                    "71\" × 39\" (approx. 180 × 99 cm)"
                ],
                [
                    "Panel",
                    "Sheer, see-through white lace with floral pattern"
                ],
                [
                    "Design",
                    "Large royal blue appliqué Endless Knot with royal blue border and white diamond accents"
                ],
                [
                    "Valance",
                    "Pleated five-colour valance (blue, yellow, red, green)"
                ],
                [
                    "Hanging",
                    "Fabric loops at the top, for a curtain rod or hooks"
                ],
                [
                    "Suitable For",
                    "Indoor doorways, outer entrance doors, balconies, altar rooms and meditation spaces"
                ]
            ],
            careInstructions: [
                "Gentle cold hand wash.",
                "Do not bleach or wring.",
                "Dry in the shade to protect the colours.",
                "Iron on low heat from the back, not directly on the appliqué."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    doorCurtainTurquoise: {
        id: "EM-DECOR-006",
        name: "Tibetan Door Curtain – Turquoise & White",
        price: 799,
        stock: 10,
        category: "Tibetan Door Curtains",
        collection: "home-decor",
        wholesale: true,
        images: [
            "curtain-turquoise-1.jpg",
            "curtain-turquoise-2.jpg",
            "curtain-turquoise-3.jpg"
        ],
        description: "A traditional Tibetan door curtain (go-yol) with a see-through turquoise lace panel that lets soft light and air pass through while keeping your privacy. It is framed with a white border and a large white appliqué Endless Knot (Pelbeu), the auspicious symbol of harmony and lasting good fortune, with red diamond accents and a pleated five-colour valance (blue, yellow, red, green) at the top. Suitable for indoor doorways and outer entrance doors, as well as balconies, altar rooms and meditation spaces.",
        details: {
            productDetails: [
                [
                    "Size",
                    "70\" × 39\" (approx. 178 × 99 cm)"
                ],
                [
                    "Panel",
                    "Sheer, see-through turquoise lace with floral pattern"
                ],
                [
                    "Design",
                    "Large white appliqué Endless Knot with white border and red diamond accents"
                ],
                [
                    "Valance",
                    "Pleated five-colour valance (blue, yellow, red, green)"
                ],
                [
                    "Hanging",
                    "Fabric loops at the top, for a curtain rod or hooks"
                ],
                [
                    "Suitable For",
                    "Indoor doorways, outer entrance doors, balconies, altar rooms and meditation spaces"
                ]
            ],
            careInstructions: [
                "Gentle cold hand wash.",
                "Do not bleach or wring.",
                "Dry in the shade to protect the colours.",
                "Iron on low heat from the back, not directly on the appliqué."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    doorCurtainOrange: {
        id: "EM-DECOR-007",
        name: "Tibetan Door Curtain – Orange & White",
        price: 799,
        stock: 10,
        category: "Tibetan Door Curtains",
        collection: "home-decor",
        wholesale: true,
        images: [
            "curtain-orange-1.jpg",
            "curtain-orange-2.jpg",
            "curtain-orange-3.jpg"
        ],
        description: "A traditional Tibetan door curtain (go-yol) with a see-through bright orange lace panel that lets soft light and air pass through while keeping your privacy. It is framed with a white border and a large white appliqué Endless Knot (Pelbeu), the auspicious symbol of harmony and lasting good fortune, with saffron yellow diamond accents and a pleated five-colour valance (blue, yellow, red, green) at the top. Suitable for indoor doorways and outer entrance doors, as well as balconies, altar rooms and meditation spaces.",
        details: {
            productDetails: [
                [
                    "Size",
                    "70\" × 39\" (approx. 178 × 99 cm)"
                ],
                [
                    "Panel",
                    "Sheer, see-through bright orange lace with floral pattern"
                ],
                [
                    "Design",
                    "Large white appliqué Endless Knot with white border and saffron yellow diamond accents"
                ],
                [
                    "Valance",
                    "Pleated five-colour valance (blue, yellow, red, green)"
                ],
                [
                    "Hanging",
                    "Fabric loops at the top, for a curtain rod or hooks"
                ],
                [
                    "Suitable For",
                    "Indoor doorways, outer entrance doors, balconies, altar rooms and meditation spaces"
                ]
            ],
            careInstructions: [
                "Gentle cold hand wash.",
                "Do not bleach or wring.",
                "Dry in the shade to protect the colours.",
                "Iron on low heat from the back, not directly on the appliqué."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    doorCurtainMustard: {
        id: "EM-DECOR-008",
        name: "Tibetan Door Curtain – Mustard & Maroon",
        price: 899,
        stock: 10,
        category: "Tibetan Door Curtains",
        collection: "home-decor",
        wholesale: true,
        images: [
            "curtain-mustard-1.jpg",
            "curtain-mustard-2.jpg",
            "curtain-mustard-3.jpg"
        ],
        description: "A traditional Tibetan door curtain (go-yol) in rich monastery colours. The solid, non-see-through mustard gold fabric gives full privacy, divided by a bold maroon border and cross-band in the classic go-yol layout. A large maroon appliqué Endless Knot (Pelbeu), the auspicious symbol of harmony and lasting good fortune, sits in the upper panel, finished with a pleated five-colour valance (blue, yellow, red, green). Suitable for indoor doorways and outer entrance doors, as well as bedrooms, shrine rooms and meditation spaces.",
        details: {
            productDetails: [
                [
                    "Size",
                    "72\" × 39\" (approx. 183 × 99 cm)"
                ],
                [
                    "Panel",
                    "Solid, opaque mustard gold fabric (not see-through), full privacy"
                ],
                [
                    "Design",
                    "Large maroon appliqué Endless Knot with maroon border, cross-band and centre strip, mustard diamond accents"
                ],
                [
                    "Valance",
                    "Pleated five-colour valance (blue, yellow, red, green)"
                ],
                [
                    "Hanging",
                    "Fabric loops at the top, for a curtain rod or hooks"
                ],
                [
                    "Suitable For",
                    "Indoor doorways, outer entrance doors, bedrooms, shrine rooms and meditation spaces"
                ]
            ],
            careInstructions: [
                "Gentle cold hand wash.",
                "Do not bleach or wring.",
                "Dry in the shade to protect the colours.",
                "Iron on low heat from the back, not directly on the appliqué."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    meditationMattress: {
        id: "EM-TRAD-002",
        name: "Tibetan Meditation Mattress (Den) with Carry Bag",
        price: 349,
        stock: 10,
        category: "Meditation & Prayer",
        collection: "traditional",
        wholesale: true,
        images: [
            "meditation-mattress-1.jpg",
            "meditation-mattress-2.jpg",
            "meditation-mattress-3.jpg",
            "meditation-mattress-4.jpg"
        ],
        description: "A compact padded meditation seat in the traditional Tibetan style. The quilted mustard top has pink printed Endless Knot and cloud-scroll corner designs, the edges are wrapped in classic Tibetan striped fabric with a cross motif, and the base is smooth navy satin. It folds in half, so you can use it flat or folded for a higher, firmer seat. Comes with a navy drawstring carry bag printed with \"Love Peace Compassion\", ready to take to teachings, retreats or the monastery. Includes 1 mattress + 1 carry bag.",
        details: {
            productDetails: [
                [
                    "Set Includes",
                    "1 meditation mattress + 1 drawstring carry bag"
                ],
                [
                    "Size",
                    "11.5\" × 10\" × 1\" thick (approx. 29 × 25.5 × 2.5 cm)"
                ],
                [
                    "Foldable",
                    "Yes, folds in half for a raised seat or easy carrying"
                ],
                [
                    "Material",
                    "Printed cotton top, Tibetan striped cotton edging, navy satin base, soft padded filling"
                ],
                [
                    "Carry Bag",
                    "Navy satin drawstring bag with Endless Knot corner prints and \"Love Peace Compassion\" text"
                ],
                [
                    "Suitable For",
                    "Meditation, prayer, puja, floor seating and yoga"
                ]
            ],
            careInstructions: [
                "Spot clean only with a damp cloth.",
                "Do not machine wash.",
                "Air it in the sun now and then to keep it fresh.",
                "Store folded in its carry bag when not in use."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    bagLamaYellow: {
        id: "EM-BAG-001",
        name: "Tibetan Lama Bag (Monk Bag) – Yellow, Precious Parasol",
        price: 599,
        stock: 10,
        category: "Tibetan Bags",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "bag-lama-yellow-1.jpg",
            "bag-lama-yellow-2.jpg",
            "bag-lama-yellow-3.jpg"
        ],
        description: "A traditional Tibetan lama bag, the kind of shoulder bag monks carry, in bright yellow with an embroidered Precious Parasol (Dug), one of the Eight Auspicious Symbols. The parasol stands for protection from harm and obstacles. It has a zipped main compartment hidden under a fabric flap, two zip pockets (one on the front behind a side placket, one inside) and a wide folded shoulder strap. Practical for daily use, travel, dharma teachings or gifting.",
        details: {
            productDetails: [
                [
                    "Size",
                    "13.4\" H × 14\" L (approx. 34 × 35.5 cm)"
                ],
                [
                    "Colour",
                    "Yellow"
                ],
                [
                    "Design",
                    "Embroidered Precious Parasol (Dug, one of the Eight Auspicious Symbols) in red, blue, purple and lilac"
                ],
                [
                    "Compartments",
                    "Zipped main compartment under a fabric flap"
                ],
                [
                    "Pockets",
                    "2 zip pockets: one on the front behind a side placket, one inside"
                ],
                [
                    "Strap",
                    "Wide folded shoulder strap in the classic lama-bag style"
                ]
            ],
            careInstructions: [
                "Gentle cold hand wash.",
                "Do not bleach or wring.",
                "Dry in the shade.",
                "Do not iron directly on the embroidery."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    bagLamaMaroon: {
        id: "EM-BAG-002",
        name: "Tibetan Lama Bag (Monk Bag) – Maroon, Double Vajra",
        price: 599,
        stock: 10,
        category: "Tibetan Bags",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "bag-lama-maroon-1.jpg"
        ],
        description: "A traditional Tibetan lama bag, the kind of shoulder bag monks carry, in classic monastic maroon with an embroidered Double Vajra (Vishvavajra) in blue and lavender with gold outlines. The Double Vajra stands for stability, strength and unshakable protection. It has a zipped main compartment hidden under a fabric flap, two zip pockets (one on the front behind a side placket, one inside) and a wide folded shoulder strap. Practical for daily use, travel, dharma teachings or gifting.",
        details: {
            productDetails: [
                [
                    "Size",
                    "13.4\" H × 14\" L (approx. 34 × 35.5 cm)"
                ],
                [
                    "Colour",
                    "Maroon"
                ],
                [
                    "Design",
                    "Embroidered Double Vajra (Vishvavajra) in blue, lavender and gold"
                ],
                [
                    "Compartments",
                    "Zipped main compartment under a fabric flap"
                ],
                [
                    "Pockets",
                    "2 zip pockets: one on the front behind a side placket, one inside"
                ],
                [
                    "Strap",
                    "Wide folded shoulder strap in the classic lama-bag style"
                ]
            ],
            careInstructions: [
                "Gentle cold hand wash.",
                "Do not bleach or wring.",
                "Dry in the shade.",
                "Do not iron directly on the embroidery."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    bagToteVajraBlack: {
        id: "EM-BAG-003",
        name: "Tibetan Double Vajra Tote Bag – Black",
        price: 599,
        stock: 10,
        category: "Tibetan Bags",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "bag-tote-black-1.jpg",
            "bag-tote-black-2.jpg"
        ],
        description: "A sturdy black tote with a pink embroidered Double Vajra, the crossed-dorje symbol of stability, strength and protection in Tibetan Buddhism. Simple enough for everyday life and meaningful enough for monastery visits, it suits monks and lay people alike: for college, work, shopping or teachings. Spacious open main compartment with an inner velcro pocket.",
        details: {
            productDetails: [
                [
                    "Size",
                    "14\" H × 14\" W (approx. 35.5 × 35.5 cm)"
                ],
                [
                    "Colour",
                    "Black with pink embroidery"
                ],
                [
                    "Design",
                    "Embroidered Double Vajra (Vishvavajra) on the front"
                ],
                [
                    "Compartments",
                    "Spacious open main compartment"
                ],
                [
                    "Pockets",
                    "Inner pocket with velcro closure"
                ],
                [
                    "Handles",
                    "Two sturdy shoulder handles with reinforced box-stitching"
                ]
            ],
            careInstructions: [
                "Gentle cold hand wash.",
                "Do not bleach or wring.",
                "Dry in the shade.",
                "Do not iron directly on the embroidery."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    bagToteYak: {
        id: "EM-BAG-004",
        name: "Tibet Yak Embroidered Tote Bag – Green",
        price: 599,
        stock: 10,
        category: "Tibetan Bags",
        collection: "lifestyle",
        wholesale: true,
        images: [
            "bag-tote-yak-1.jpg",
            "bag-tote-yak-2.jpg",
            "bag-tote-yak-3.jpg"
        ],
        description: "A sturdy forest-green canvas tote with a cheerful embroidered row of five fluffy Tibetan yaks, framed by \"TIBET\" above and \"Yak Yak Yak Yak Yak\" below in yellow thread. The yak is the heart of life on the Tibetan plateau, and this bag carries that spirit with a smile. Zip-top closure and three pockets (two on the back, one inside). Perfect for college, work, shopping, travel or as a souvenir gift.",
        details: {
            productDetails: [
                [
                    "Size",
                    "16\" H × 14\" W (approx. 40.6 × 35.5 cm)"
                ],
                [
                    "Colour",
                    "Forest green with yellow and grey embroidery"
                ],
                [
                    "Design",
                    "Five embroidered yaks with \"TIBET\" and \"Yak\" lettering"
                ],
                [
                    "Closure",
                    "Zip top"
                ],
                [
                    "Pockets",
                    "3 pockets: two open pockets on the back and one slip pocket inside"
                ],
                [
                    "Handles",
                    "Two sturdy handles with reinforced box-stitching"
                ]
            ],
            careInstructions: [
                "Gentle cold hand wash.",
                "Do not bleach or wring.",
                "Dry in the shade.",
                "Do not iron directly on the embroidery."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },

    bagBifoldWallet: {
        id: "EM-BAG-005",
        name: "Bifold Wallet",
        price: 850,
        stock: 5,
        category: "Wallets & Purses",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Design 1 (photo 2)",
                "quantity": 1,
                "price": 850
            },
            {
                "label": "Design 2 (photo 3)",
                "quantity": 1,
                "price": 850
            },
            {
                "label": "Design 3 (photo 4)",
                "quantity": 1,
                "price": 850
            },
            {
                "label": "Design 4 (photo 5)",
                "quantity": 1,
                "price": 850
            },
            {
                "label": "Design 5 (photo 6)",
                "quantity": 1,
                "price": 850
            }
        ],
        images: [
            "eb-bifold-wallet-1.jpg",
            "eb-bifold-wallet-2.jpg",
            "eb-bifold-wallet-3.jpg",
            "eb-bifold-wallet-4.jpg",
            "eb-bifold-wallet-5.jpg",
            "eb-bifold-wallet-6.jpg"
        ],
        description: "A sleek leather bifold wallet featuring multiple card slots, an ID window, and a spacious cash compartment. Crafted for everyday elegance and effortless organization.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Leather"
                ],
                [
                    "Designs",
                    "Design 1 (photo 2), Design 2 (photo 3), Design 3 (photo 4), Design 4 (photo 5), Design 5 (photo 6)"
                ],
                [
                    "Features",
                    "Premium leather finish · Bifold construction · Multiple card slots · ID window · Cash compartment · Signature embossed logo"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagCompactWallet: {
        id: "EM-BAG-006",
        name: "Compact Wallet",
        price: 1100,
        stock: 5,
        category: "Wallets & Purses",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Design 1 (photo 2)",
                "quantity": 1,
                "price": 1100
            },
            {
                "label": "Design 2 (photo 3)",
                "quantity": 1,
                "price": 1100
            },
            {
                "label": "Design 3 (photo 4)",
                "quantity": 1,
                "price": 1100
            },
            {
                "label": "Design 4 (photo 5)",
                "quantity": 1,
                "price": 1100
            },
            {
                "label": "Design 5 (photo 6)",
                "quantity": 1,
                "price": 1100
            },
            {
                "label": "Design 6",
                "quantity": 1,
                "price": 1100
            },
            {
                "label": "Design 7 (photo 1)",
                "quantity": 1,
                "price": 1100
            },
            {
                "label": "Design 8",
                "quantity": 1,
                "price": 1100
            },
            {
                "label": "Design 9",
                "quantity": 1,
                "price": 1100
            },
            {
                "label": "Design 10",
                "quantity": 1,
                "price": 1100
            },
            {
                "label": "Design 11",
                "quantity": 1,
                "price": 1100
            }
        ],
        images: [
            "eb-compact-wallet-1.jpg",
            "eb-compact-wallet-2.jpg",
            "eb-compact-wallet-3.jpg",
            "eb-compact-wallet-4.jpg",
            "eb-compact-wallet-5.jpg",
            "eb-compact-wallet-6.jpg"
        ],
        description: "A compact black wallet featuring a textured leather finish paired with an elegant woven floral panel. Designed for everyday convenience, it offers dedicated compartments for cash, cards, coins, and IDs while maintaining a sleek and organized profile.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Leather"
                ],
                [
                    "Designs",
                    "Design 1 (photo 2), Design 2 (photo 3), Design 3 (photo 4), Design 4 (photo 5), Design 5 (photo 6), Design 6, Design 7 (photo 1), Design 8, Design 9, Design 10, Design 11"
                ],
                [
                    "Features",
                    "Premium textured leather exterior · Black floral woven fabric accent · Multiple card slots · ID window compartment · Zippered coin pocket · Dedicated cash compartment · Secure snap-button closure · Compact everyday design"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagPocketWallet: {
        id: "EM-BAG-007",
        name: "Pocket Wallet",
        price: 1000,
        stock: 5,
        category: "Wallets & Purses",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Design 1 (photo 1)",
                "quantity": 1,
                "price": 1000
            },
            {
                "label": "Design 2 (photo 2)",
                "quantity": 1,
                "price": 1000
            },
            {
                "label": "Design 3 (photo 3)",
                "quantity": 1,
                "price": 1000
            },
            {
                "label": "Design 4 (photo 4)",
                "quantity": 1,
                "price": 1000
            },
            {
                "label": "Design 5 (photo 5)",
                "quantity": 1,
                "price": 1000
            },
            {
                "label": "Design 6 (photo 6)",
                "quantity": 1,
                "price": 1000
            },
            {
                "label": "Design 7",
                "quantity": 1,
                "price": 1000
            },
            {
                "label": "Design 8",
                "quantity": 1,
                "price": 1000,
                "available": false
            },
            {
                "label": "Design 9",
                "quantity": 1,
                "price": 1000
            },
            {
                "label": "Design 10",
                "quantity": 1,
                "price": 1000,
                "available": false
            },
            {
                "label": "Design 11",
                "quantity": 1,
                "price": 1000
            },
            {
                "label": "Design 12",
                "quantity": 1,
                "price": 1000
            },
            {
                "label": "Design 13",
                "quantity": 1,
                "price": 1000
            },
            {
                "label": "Design 14",
                "quantity": 1,
                "price": 1000
            },
            {
                "label": "Design 15",
                "quantity": 1,
                "price": 1000
            }
        ],
        images: [
            "eb-pocket-wallet-1.jpg",
            "eb-pocket-wallet-2.jpg",
            "eb-pocket-wallet-3.jpg",
            "eb-pocket-wallet-4.jpg",
            "eb-pocket-wallet-5.jpg",
            "eb-pocket-wallet-6.jpg"
        ],
        description: "A compact wallet featuring a textured red exterior with an elegant floral woven panel. Designed with dedicated card slots, a cash compartment, ID window, zippered coin pocket, and an external snap pocket for everyday organization in a slim profile.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Leather"
                ],
                [
                    "Designs",
                    "Design 1 (photo 1), Design 2 (photo 2), Design 3 (photo 3), Design 4 (photo 4), Design 5 (photo 5), Design 6 (photo 6), Design 7, Design 8, Design 9, Design 10, Design 11, Design 12, Design 13, Design 14, Design 15"
                ],
                [
                    "Features",
                    "Premium textured leather finish · Floral woven fabric accent · Multiple card slots · ID window compartment · Zippered coin pocket · Snap-button exterior pocket · Slim and compact design · Secure snap closure"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagLongWallet: {
        id: "EM-BAG-008",
        name: "Long Wallet",
        price: 1900,
        stock: 5,
        category: "Wallets & Purses",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Olive",
                "quantity": 1,
                "price": 1900,
                "available": false
            },
            {
                "label": "Blue",
                "quantity": 1,
                "price": 1900,
                "available": false
            },
            {
                "label": "Red",
                "quantity": 1,
                "price": 1900,
                "available": false
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 1900
            },
            {
                "label": "Green",
                "quantity": 1,
                "price": 1900,
                "available": false
            },
            {
                "label": "Black",
                "quantity": 1,
                "price": 1900,
                "available": false
            },
            {
                "label": "Gold",
                "quantity": 1,
                "price": 1900
            }
        ],
        images: [
            "eb-long-wallet-1.jpg",
            "eb-long-wallet-2.jpg",
            "eb-long-wallet-3.jpg",
            "eb-long-wallet-4.jpg",
            "eb-long-wallet-5.jpg",
            "eb-long-wallet-6.jpg"
        ],
        description: "A sophisticated leather wallet designed for everyday elegance and practicality. Crafted with a refined pebbled texture and a structured interior, it combines spacious storage with a polished, timeless finish.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Leather"
                ],
                [
                    "Colours",
                    "Olive, Blue, Red, Brown, Green, Black, Gold"
                ],
                [
                    "Features",
                    "Premium pebbled leather with a soft, refined texture · Multiple card slots for organised everyday essentials · Secure zippered compartments for coins and smaller valuables · Spacious sections for cash and other essentials · Gold-tone hardware for an elegant finish · Neat tonal stitching for a clean, premium look · Functional snap closure for added security · Classic taupe colour that pairs effortlessly with any style"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagHybridCanvasTotePack: {
        id: "EM-BAG-009",
        name: "Hybrid Canvas Tote-Pack",
        price: 2800,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Black",
                "quantity": 1,
                "price": 2800
            },
            {
                "label": "Grey",
                "quantity": 1,
                "price": 2800
            },
            {
                "label": "Mustard",
                "quantity": 1,
                "price": 2800
            },
            {
                "label": "Taupe",
                "quantity": 1,
                "price": 2800,
                "available": false
            },
            {
                "label": "Maroon",
                "quantity": 1,
                "price": 2800
            },
            {
                "label": "Blue",
                "quantity": 1,
                "price": 2800
            }
        ],
        images: [
            "eb-hybrid-canvas-tote-pack-1.jpg",
            "eb-hybrid-canvas-tote-pack-2.jpg",
            "eb-hybrid-canvas-tote-pack-3.jpg",
            "eb-hybrid-canvas-tote-pack-4.jpg",
            "eb-hybrid-canvas-tote-pack-5.jpg",
            "eb-hybrid-canvas-tote-pack-6.jpg"
        ],
        description: "Crafted from durable, premium canvas, this versatile convertible tote backpack seamlessly blends urban style with functional design. Built for everyday adaptability, it functions both as a structured tote bag with top carry handles and an ergonomic backpack with padded, adjustable shoulder straps. The interior features a vibrant contrast lining equipped with a dedicated padded laptop compartment, organized slip pockets, and secure zippered sections. Finished with a protective leatherette base and front flap pocket detailing featuring an signature symbol, it provides an ideal mix of security, comfort, and modern aesthetic.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Canvas with leatherette trim"
                ],
                [
                    "Thoughtful Interior Storage",
                    "Fully lined contrast interior including a padded laptop sleeve with a securing strap, zippered pouch, and organization pockets."
                ],
                [
                    "Quick-Access External Pockets",
                    "Front magnetic flap pocket, side slots for water bottles or small items, and a rear hidden anti-theft zipper pocket."
                ],
                [
                    "Comfort & Security",
                    "Padded back panel, attachment loops on shoulder straps, and a secure top main zipper closure."
                ],
                [
                    "Colours",
                    "Black, Grey, Mustard, Taupe, Maroon, Blue"
                ],
                [
                    "Features",
                    "Durable Canvas & Reinforced Base: High-grade canvas exterior paired with a wipe-clean bottom panel for extra longevity and structure · 2-in-1 Convertible Design: Easily transitions between a backpack and a tote bag using integrated top grab handles and padded, breathable mesh shoulder straps"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagZipPurse: {
        id: "EM-BAG-010",
        name: "Zip Purse",
        price: 1600,
        stock: 5,
        category: "Wallets & Purses",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Mustard",
                "quantity": 1,
                "price": 1600
            },
            {
                "label": "Maroon",
                "quantity": 1,
                "price": 1600
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 1600
            },
            {
                "label": "Blue",
                "quantity": 1,
                "price": 1600
            },
            {
                "label": "Mustard 2",
                "quantity": 1,
                "price": 1600
            },
            {
                "label": "Orange",
                "quantity": 1,
                "price": 1600,
                "available": false
            },
            {
                "label": "Black",
                "quantity": 1,
                "price": 1600
            },
            {
                "label": "Orange 2",
                "quantity": 1,
                "price": 1600
            },
            {
                "label": "Brown 2",
                "quantity": 1,
                "price": 1600
            }
        ],
        images: [
            "eb-zip-purse-1.jpg",
            "eb-zip-purse-2.jpg",
            "eb-zip-purse-3.jpg",
            "eb-zip-purse-4.jpg",
            "eb-zip-purse-5.jpg",
            "eb-zip-purse-6.jpg"
        ],
        description: "A spacious zip-around wallet crafted with a premium textured finish and an intricately woven front panel. Designed for everyday organization, it features multiple compartments for cards, cash, coins, and other essentials, along with a detachable wrist strap for convenient carrying.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Leather"
                ],
                [
                    "Colours",
                    "Mustard, Maroon, Brown, Blue, Mustard 2, Orange, Black, Orange 2, Brown 2"
                ],
                [
                    "Features",
                    "Premium textured leather finish · Intricate woven front panel design · Secure zip-around closure · Multiple card slots and compartments · Dedicated zippered coin pocket · Spacious interior organization · Detachable wrist strap · Lightweight and travel-friendly"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagTwoSidedPurse: {
        id: "EM-BAG-011",
        name: "Two Sided Purse",
        price: 2200,
        stock: 5,
        category: "Wallets & Purses",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Design 1 (photo 1)",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Design 2 (photo 2)",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Design 3 (photo 3)",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Design 4 (photo 4)",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Design 5 (photo 5)",
                "quantity": 1,
                "price": 2200,
                "available": false
            },
            {
                "label": "Design 6 (photo 6)",
                "quantity": 1,
                "price": 2200,
                "available": false
            },
            {
                "label": "Design 7",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Design 8",
                "quantity": 1,
                "price": 2200,
                "available": false
            },
            {
                "label": "Design 9",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Design 10",
                "quantity": 1,
                "price": 2200,
                "available": false
            },
            {
                "label": "Design 11",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Design 12",
                "quantity": 1,
                "price": 2200
            }
        ],
        images: [
            "eb-two-sided-purse-1.jpg",
            "eb-two-sided-purse-2.jpg",
            "eb-two-sided-purse-3.jpg",
            "eb-two-sided-purse-4.jpg",
            "eb-two-sided-purse-5.jpg",
            "eb-two-sided-purse-6.jpg"
        ],
        description: "A refined long wallet crafted from premium leather and woven heritage textiles. Featuring multiple card slots, ID windows, a coin pocket, and spacious compartments for everyday organization.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Leather"
                ],
                [
                    "Designs",
                    "Design 1 (photo 1), Design 2 (photo 2), Design 3 (photo 3), Design 4 (photo 4), Design 5 (photo 5), Design 6 (photo 6), Design 7, Design 8, Design 9, Design 10, Design 11, Design 12"
                ],
                [
                    "Features",
                    "Premium leather finish · Heritage woven fabric panel · Magnetic closure · Multiple card slots · Dual ID windows · Zippered coin pocket · Full-length cash compartments"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagNorWallet: {
        id: "EM-BAG-012",
        name: "Nor Wallet",
        price: 1250,
        stock: 5,
        category: "Wallets & Purses",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Black",
                "quantity": 1,
                "price": 1250
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 1250
            },
            {
                "label": "Taupe",
                "quantity": 1,
                "price": 1250,
                "available": false
            }
        ],
        images: [
            "eb-nor-wallet-1.jpg",
            "eb-nor-wallet-2.jpg",
            "eb-nor-wallet-3.jpg"
        ],
        description: "A refined leather wallet designed for everyday elegance and practicality. Crafted with a textured finish and featuring an embossed Tibetan-inspired endless knot motif, it combines a timeless look with thoughtful organization. The compact design keeps your essentials neatly secured while remaining easy to carry.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Leather"
                ],
                [
                    "Colours",
                    "Black, Brown, Taupe"
                ],
                [
                    "Features",
                    "Genuine leather construction with a textured, premium finish · Embossed Tibetan Endless Knot motif for a distinctive cultural touch · Multiple card slots for organized storage · Dedicated cash compartment for notes · Zipped inner compartment for coins and small valuables · Snap-button closure for secure storage · Compact and practical design for everyday use · Striped fabric lining adds a subtle refined detail"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagPrintedHoboBag: {
        id: "EM-BAG-013",
        name: "Printed Hobo Bag",
        price: 4300,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Cream",
                "quantity": 1,
                "price": 4300
            },
            {
                "label": "Maroon",
                "quantity": 1,
                "price": 4300
            },
            {
                "label": "Blue",
                "quantity": 1,
                "price": 4300
            },
            {
                "label": "Silver",
                "quantity": 1,
                "price": 4300
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 4300
            },
            {
                "label": "Black",
                "quantity": 1,
                "price": 4300
            },
            {
                "label": "Red",
                "quantity": 1,
                "price": 4300
            },
            {
                "label": "Gray",
                "quantity": 1,
                "price": 4300
            },
            {
                "label": "Mustard",
                "quantity": 1,
                "price": 4300
            },
            {
                "label": "Light Brown",
                "quantity": 1,
                "price": 4300
            },
            {
                "label": "Ivory",
                "quantity": 1,
                "price": 4300
            }
        ],
        images: [
            "eb-printed-hobo-bag-1.jpg",
            "eb-printed-hobo-bag-2.jpg",
            "eb-printed-hobo-bag-3.jpg",
            "eb-printed-hobo-bag-4.jpg",
            "eb-printed-hobo-bag-5.jpg",
            "eb-printed-hobo-bag-6.jpg"
        ],
        description: "A stylish everyday hobo bag crafted from vegan leather, featuring a distinctive printed Tibetan-inspired pattern and a comfortable single shoulder strap. Designed for both style and practicality, it has a spacious interior with a small matching pouch to keep your essentials organized.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Vegan leather"
                ],
                [
                    "Pattern",
                    "Printed Tibetan-inspired motif"
                ],
                [
                    "Interior",
                    "Spacious main compartment"
                ],
                [
                    "Includes",
                    "Small inner pouch for easy organization"
                ],
                [
                    "Closure",
                    "Secure magnetic snap"
                ],
                [
                    "Strap",
                    "Adjustable shoulder strap with gold-tone hardware"
                ],
                [
                    "Style",
                    "Everyday hobo / shoulder bag"
                ],
                [
                    "Colours",
                    "Cream, Maroon, Blue, Silver, Brown, Black, Red, Gray, Mustard, Light Brown, Ivory"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagMiniTopHandleBag: {
        id: "EM-BAG-014",
        name: "Mini Top Handle Bag",
        price: 2800,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Crimson",
                "quantity": 1,
                "price": 2800
            },
            {
                "label": "Blue",
                "quantity": 1,
                "price": 2800,
                "available": false
            },
            {
                "label": "Orange",
                "quantity": 1,
                "price": 2800,
                "available": false
            },
            {
                "label": "Red",
                "quantity": 1,
                "price": 2800,
                "available": false
            },
            {
                "label": "Black",
                "quantity": 1,
                "price": 2800,
                "available": false
            },
            {
                "label": "Teal",
                "quantity": 1,
                "price": 2800,
                "available": false
            },
            {
                "label": "Sage",
                "quantity": 1,
                "price": 2800,
                "available": false
            },
            {
                "label": "Gold",
                "quantity": 1,
                "price": 2800,
                "available": false
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 2800,
                "available": false
            }
        ],
        images: [
            "eb-mini-top-handle-bag-1.jpg",
            "eb-mini-top-handle-bag-2.jpg",
            "eb-mini-top-handle-bag-3.jpg",
            "eb-mini-top-handle-bag-4.jpg",
            "eb-mini-top-handle-bag-5.jpg",
            "eb-mini-top-handle-bag-6.jpg"
        ],
        description: "A timeless blend of craftsmanship and tradition, this elegant handbag combines genuine leather with intricately woven brocade fabric. The structured silhouette, detailed textile work, and polished gold-tone hardware give it a refined look that works beautifully for both special occasions and everyday styling.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Leather"
                ],
                [
                    "Colours",
                    "Crimson, Blue, Orange, Red, Black, Teal, Sage, Gold, Brown"
                ],
                [
                    "Features",
                    "Made with genuine leather · Intricately woven brocade fabric detailing · Structured, elegant silhouette · Gold-tone metal hardware · Secure flap closure with signature clasp · Zippered central compartment for organized storage · Spacious interior with multiple compartments · Adjustable and detachable shoulder strap · Protective metal feet on the base · Available in multiple color and brocade combinations"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagSpaciousSlingBag: {
        id: "EM-BAG-015",
        name: "Spacious Sling Bag",
        price: 1700,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Olive",
                "quantity": 1,
                "price": 1700
            },
            {
                "label": "Maroon",
                "quantity": 1,
                "price": 1700
            },
            {
                "label": "Grey",
                "quantity": 1,
                "price": 1700
            },
            {
                "label": "Black",
                "quantity": 1,
                "price": 1700
            },
            {
                "label": "Silver",
                "quantity": 1,
                "price": 1700
            }
        ],
        images: [
            "eb-spacious-sling-bag-1.jpg",
            "eb-spacious-sling-bag-2.jpg",
            "eb-spacious-sling-bag-3.jpg",
            "eb-spacious-sling-bag-4.jpg",
            "eb-spacious-sling-bag-5.jpg"
        ],
        description: "A stylish and functional crossbody bag designed for everyday use, combining a sleek contemporary look with practical organization. Its spacious compartments, multiple zippered pockets, and adjustable strap make it ideal for keeping essentials secure and easily accessible while on the go.",
        details: {
            productDetails: [
                [
                    "Colours",
                    "Olive, Maroon, Grey, Black, Silver"
                ],
                [
                    "Features",
                    "Spacious multi-compartment design for organized storage · Multiple zippered pockets for secure access to essentials · Adjustable crossbody strap for comfortable, customized wear · Durable, lightweight construction suitable for everyday use · Front decorative woven detailing adds a distinctive touch · Back zippered pocket provides additional secure storage · Organized interior with dedicated pockets and compartments · Versatile design suitable for travel, work, shopping, and daily outings"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagKotaTote: {
        id: "EM-BAG-016",
        name: "Kota Tote",
        price: 1450,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Mustard",
                "quantity": 1,
                "price": 1450,
                "available": false
            },
            {
                "label": "Black",
                "quantity": 1,
                "price": 1450
            },
            {
                "label": "Tan",
                "quantity": 1,
                "price": 1450
            },
            {
                "label": "Navy",
                "quantity": 1,
                "price": 1450,
                "available": false
            },
            {
                "label": "Grey",
                "quantity": 1,
                "price": 1450,
                "available": false
            },
            {
                "label": "Beige",
                "quantity": 1,
                "price": 1450,
                "available": false
            }
        ],
        images: [
            "eb-kota-tote-1.jpg",
            "eb-kota-tote-2.jpg",
            "eb-kota-tote-3.jpg",
            "eb-kota-tote-4.jpg",
            "eb-kota-tote-5.jpg",
            "eb-kota-tote-6.jpg"
        ],
        description: "A versatile everyday tote designed for effortless carry and understated style. Crafted in durable canvas with thoughtful detailing, the Kora combines a spacious interior with a secure zippered compartment, sturdy handles, and an adjustable shoulder strap—making it easy to carry from workdays to weekends.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Canvas with leatherette trim"
                ],
                [
                    "Colours",
                    "Mustard, Black, Tan, Navy, Grey, Beige"
                ],
                [
                    "Features",
                    "Durable canvas construction · Spacious everyday interior · Inner zippered compartment for essentials · Dual top handles for hand carry · Adjustable, detachable shoulder strap · Front slip pocket for quick-access items · Signature motif embroidery · Antique-finish metal hardware · Designed for everyday use · Available in multiple colours"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagDualSlingBag: {
        id: "EM-BAG-017",
        name: "Dual Sling Bag",
        price: 2200,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Black",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Maroon",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Red",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Blue",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Hazel",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Orange",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Navy",
                "quantity": 1,
                "price": 2200
            }
        ],
        images: [
            "eb-dual-sling-bag-1.jpg",
            "eb-dual-sling-bag-2.jpg",
            "eb-dual-sling-bag-3.jpg",
            "eb-dual-sling-bag-4.jpg",
            "eb-dual-sling-bag-5.jpg",
            "eb-dual-sling-bag-6.jpg"
        ],
        description: "A sleek and versatile mini pouch designed for effortless everyday use. Its structured silhouette, textured finish, and refined gold hardware give it a timeless, elevated look, while the compact design makes it perfect for carrying your essentials without the bulk.",
        details: {
            productDetails: [
                [
                    "Colours",
                    "Black, Brown, Maroon, Red, Blue, Hazel, Orange, Navy"
                ],
                [
                    "Features",
                    "Premium textured black finish · Compact and lightweight design · Secure gold-tone zipper closure · Elegant gold-tone hardware · Spacious enough for everyday essentials · Clean, minimal silhouette · Easy to style for both casual and formal looks"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagGochenShoulderBag: {
        id: "EM-BAG-018",
        name: "Gochen Shoulder Bag",
        price: 3300,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Black",
                "quantity": 1,
                "price": 3300,
                "available": false
            },
            {
                "label": "Beige",
                "quantity": 1,
                "price": 3300
            },
            {
                "label": "Maroon",
                "quantity": 1,
                "price": 3300
            },
            {
                "label": "Green",
                "quantity": 1,
                "price": 3300
            },
            {
                "label": "Olive",
                "quantity": 1,
                "price": 3300,
                "available": false
            },
            {
                "label": "Blue",
                "quantity": 1,
                "price": 3300
            }
        ],
        images: [
            "eb-gochen-shoulder-bag-1.jpg",
            "eb-gochen-shoulder-bag-2.jpg",
            "eb-gochen-shoulder-bag-3.jpg",
            "eb-gochen-shoulder-bag-4.jpg",
            "eb-gochen-shoulder-bag-5.jpg",
            "eb-gochen-shoulder-bag-6.jpg"
        ],
        description: "A sleek and versatile shoulder bag designed with a clean silhouette and refined detailing. Its textured finish, polished gold hardware, and convenient front zip pocket make it an elegant everyday companion while keeping your essentials organized.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Textured leather finish"
                ],
                [
                    "Design",
                    "Structured shoulder bag with a curved silhouette"
                ],
                [
                    "Front",
                    "Secure zip pocket for easy-access essentials"
                ],
                [
                    "Hardware",
                    "Gold-tone hardware and zipper detailing"
                ],
                [
                    "Strap",
                    "Adjustable shoulder strap"
                ],
                [
                    "Interior",
                    "Spacious main compartment for everyday essentials"
                ],
                [
                    "Colours",
                    "Black, Beige, Maroon, Green, Olive, Blue"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagMiniMoonBag: {
        id: "EM-BAG-019",
        name: "Mini Moon Bag",
        price: 1300,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Black",
                "quantity": 1,
                "price": 1300
            },
            {
                "label": "Tan",
                "quantity": 1,
                "price": 1300
            },
            {
                "label": "Beige",
                "quantity": 1,
                "price": 1300,
                "available": false
            },
            {
                "label": "Maroon",
                "quantity": 1,
                "price": 1300,
                "available": false
            },
            {
                "label": "Navy",
                "quantity": 1,
                "price": 1300
            }
        ],
        images: [
            "eb-mini-moon-bag-1.jpg",
            "eb-mini-moon-bag-2.jpg",
            "eb-mini-moon-bag-3.jpg",
            "eb-mini-moon-bag-4.jpg",
            "eb-mini-moon-bag-5.jpg"
        ],
        description: "A practical everyday crossbody bag crafted from durable canvas fabric, designed with a compact yet spacious profile. It features multiple zippered compartments and a neatly finished interior lining, making it easy to keep your essentials organized while maintaining a clean, understated look.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Canvas with leatherette trim"
                ],
                [
                    "Colours",
                    "Black, Tan, Beige, Maroon, Navy"
                ],
                [
                    "Features",
                    "Durable canvas fabric · Spacious main compartment with inner zip pocket · Front zippered pocket for quick access · Adjustable woven shoulder strap · Secure metal zipper closures · Lightweight and comfortable for everyday use · Suitable for casual outings, travel, and daily essentials"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagEmbossedToteBag: {
        id: "EM-BAG-020",
        name: "Embossed Tote Bag",
        price: 3700,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Black",
                "quantity": 1,
                "price": 3700
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 3700
            },
            {
                "label": "Light Brown",
                "quantity": 1,
                "price": 3700
            }
        ],
        images: [
            "eb-embossed-tote-bag-1.jpg",
            "eb-embossed-tote-bag-2.jpg",
            "eb-embossed-tote-bag-3.jpg"
        ],
        description: "A structured everyday tote designed for work, travel, and daily essentials. Featuring a secure zip-top closure, spacious interior with a center zip divider, and dedicated pockets to keep everything organized while maintaining a clean, elegant silhouette. Comes with a matching detachable pouch for cosmetics, accessories, or everyday essentials. Spacious interior with ample room for daily necessities. Secure full-zip closure for added security. Center zip divider compartment for better organization. Interior zip pocket for valuables. Durable structured design that holds its shape. Comfortable shoulder straps for everyday comfort. Elegant embossed exterior with premium metal logo. Designed for work, travel, and everyday elegance.",
        details: {
            productDetails: [
                [
                    "Colours",
                    "Black, Brown, Light Brown"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagUltimateBackpack: {
        id: "EM-BAG-021",
        name: "Ultimate Backpack",
        price: 3300,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Black",
                "quantity": 1,
                "price": 3300,
                "available": false
            },
            {
                "label": "Mustard",
                "quantity": 1,
                "price": 3300,
                "available": false
            },
            {
                "label": "Orange",
                "quantity": 1,
                "price": 3300,
                "available": false
            },
            {
                "label": "Green",
                "quantity": 1,
                "price": 3300,
                "available": false
            },
            {
                "label": "Beige",
                "quantity": 1,
                "price": 3300
            },
            {
                "label": "Olive",
                "quantity": 1,
                "price": 3300,
                "available": false
            },
            {
                "label": "Sage",
                "quantity": 1,
                "price": 3300,
                "available": false
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 3300
            }
        ],
        images: [
            "eb-ultimate-backpack-1.jpg",
            "eb-ultimate-backpack-2.jpg",
            "eb-ultimate-backpack-3.jpg",
            "eb-ultimate-backpack-4.jpg",
            "eb-ultimate-backpack-5.jpg",
            "eb-ultimate-backpack-6.jpg"
        ],
        description: "Featuring a spacious main compartment, a dedicated padded laptop sleeve, and quick-access pockets, it keeps your essentials organized while maintaining a sleek, modern look.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Vegan leather"
                ],
                [
                    "Colours",
                    "Black, Mustard, Orange, Green, Beige, Olive, Sage, Brown"
                ],
                [
                    "Features",
                    "Spacious main compartment with drawstring and flap closure · Padded laptop compartment for secure device storage · Full clamshell opening for easy packing and access · Quick-access side zipper to the main compartment · Front zip pocket for everyday essentials · Side utility pocket for a bottle or umbrella · Padded shoulder straps and breathable back panel for all-day comfort · Durable, water-resistant fabric with premium vegan leather accents · Adjustable front compression straps for a secure fit · Ideal for work, college, travel, and daily commuting"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagMuseHoboBag: {
        id: "EM-BAG-022",
        name: "Muse Hobo Bag",
        price: 4600,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Light Brown",
                "quantity": 1,
                "price": 4600
            },
            {
                "label": "Burgundy",
                "quantity": 1,
                "price": 4600
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 4600
            },
            {
                "label": "Black",
                "quantity": 1,
                "price": 4600
            }
        ],
        images: [
            "eb-muse-hobo-bag-1.jpg",
            "eb-muse-hobo-bag-2.jpg",
            "eb-muse-hobo-bag-3.jpg",
            "eb-muse-hobo-bag-4.jpg"
        ],
        description: "Elevate your everyday style with this elegant hobo bag, crafted from premium embossed PU leather featuring a signature monogram pattern for a refined, textured finish. Designed with a spacious interior and a relaxed silhouette, it’s the perfect blend of sophistication and practicality for work, travel, or everyday use.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Leather"
                ],
                [
                    "Colours",
                    "Light Brown, Burgundy, Brown, Black"
                ],
                [
                    "Features",
                    "Premium embossed PU leather · Signature embossed monogram pattern · Spacious main compartment · Interior zip pocket for valuables · Slip pocket for quick-access essentials · Magnetic snap closure · Comfortable single shoulder strap · Lightweight, durable, and easy to maintain · Ideal for daily use, office, shopping, and travel"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagTraverseBag: {
        id: "EM-BAG-023",
        name: "Traverse Bag",
        price: 3000,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Mustard",
                "quantity": 1,
                "price": 3000,
                "available": false
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 3000,
                "available": false
            },
            {
                "label": "Navy",
                "quantity": 1,
                "price": 3000,
                "available": false
            },
            {
                "label": "Black",
                "quantity": 1,
                "price": 3000
            },
            {
                "label": "Grey",
                "quantity": 1,
                "price": 3000,
                "available": false
            },
            {
                "label": "Beige",
                "quantity": 1,
                "price": 3000
            }
        ],
        images: [
            "eb-traverse-bag-1.jpg",
            "eb-traverse-bag-2.jpg",
            "eb-traverse-bag-3.jpg",
            "eb-traverse-bag-4.jpg",
            "eb-traverse-bag-5.jpg",
            "eb-traverse-bag-6.jpg"
        ],
        description: "Designed for everyday movement, this backpack combines a clean, structured silhouette with practical organization for work, travel, or daily commutes. Crafted with durable materials and a spacious interior, it keeps your essentials organized while maintaining a sleek, modern look.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Leather"
                ],
                [
                    "Colours",
                    "Mustard, Brown, Navy, Black, Grey, Beige"
                ],
                [
                    "Features",
                    "Spacious main compartment with padded laptop sleeve · Front quick-access zip pocket for everyday essentials · Multiple interior organizer pockets and secure zip compartment · Side utility pockets for accessories and bottles · Padded breathable back panel for enhanced comfort · Adjustable shoulder straps with chest buckle for added support · Durable, water-resistant fabric with premium leatherette accents · Comfortable top carry handle · Signature endless knot emblem · Ideal for work, college, travel, and everyday use"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagMiniCompactBackpack: {
        id: "EM-BAG-024",
        name: "Mini Compact Backpack",
        price: 1700,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Gray",
                "quantity": 1,
                "price": 1700
            },
            {
                "label": "Beige",
                "quantity": 1,
                "price": 1700
            },
            {
                "label": "Green",
                "quantity": 1,
                "price": 1700
            },
            {
                "label": "Olive",
                "quantity": 1,
                "price": 1700,
                "available": false
            },
            {
                "label": "Black",
                "quantity": 1,
                "price": 1700
            },
            {
                "label": "Yellow",
                "quantity": 1,
                "price": 1700
            },
            {
                "label": "Silver",
                "quantity": 1,
                "price": 1700
            },
            {
                "label": "Light Blue",
                "quantity": 1,
                "price": 1700
            },
            {
                "label": "Dark Brown",
                "quantity": 1,
                "price": 1700,
                "available": false
            },
            {
                "label": "Tan",
                "quantity": 1,
                "price": 1700,
                "available": false
            }
        ],
        images: [
            "eb-mini-compact-backpack-1.jpg",
            "eb-mini-compact-backpack-2.jpg",
            "eb-mini-compact-backpack-3.jpg",
            "eb-mini-compact-backpack-4.jpg",
            "eb-mini-compact-backpack-5.jpg",
            "eb-mini-compact-backpack-6.jpg"
        ],
        description: "A practical backpack designed for everyday use, featuring a main compartment, multiple zip pockets, and adjustable shoulder straps for comfortable carrying. Its compact size makes it ideal for organizing daily essentials while maintaining a clean and functional design. Height of 12”.",
        details: {
            productDetails: [
                [
                    "Colours",
                    "Gray, Beige, Green, Olive, Black, Yellow, Silver, Light Blue, Dark Brown, Tan"
                ],
                [
                    "Features",
                    "Spacious main compartment · Front zip pocket for quick-access items · Interior zip pocket for secure storage · Adjustable shoulder straps · Top carry handle · Lightweight construction · Multiple storage compartments · Secure zipper closures · Durable hardware details · Compact and easy-to-carry design"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagCompactBackpack: {
        id: "EM-BAG-025",
        name: "Compact Backpack",
        price: 2200,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Tan",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Grey",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Slate Blue",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Lime",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Black",
                "quantity": 1,
                "price": 2200
            },
            {
                "label": "Olive",
                "quantity": 1,
                "price": 2200
            }
        ],
        images: [
            "eb-compact-backpack-1.jpg",
            "eb-compact-backpack-2.jpg",
            "eb-compact-backpack-3.jpg",
            "eb-compact-backpack-4.jpg",
            "eb-compact-backpack-5.jpg",
            "eb-compact-backpack-6.jpg"
        ],
        description: "Designed for everyday commutes, work, and travel, this backpack blends a clean, modern aesthetic with practical functionality. Made from durable, lightweight, water-resistant fabric, it features a spacious main compartment, a padded laptop sleeve, and thoughtfully placed pockets to keep your essentials organized throughout the day.",
        details: {
            productDetails: [
                [
                    "Colours",
                    "Tan, Grey, Slate Blue, Brown, Lime, Black, Olive"
                ],
                [
                    "Features",
                    "Fits laptops up to 14 inches · Dedicated padded laptop compartment · Spacious main compartment for daily essentials · Quick-access front zip pocket · Dual side pockets for bottles or umbrellas · Comfortable padded back panel & shoulder straps · Adjustable chest strap for added stability · Durable, lightweight & water-resistant fabric · Premium smooth-glide zippers · Ideal for work, college, travel & everyday use"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagLaptopBackpack: {
        id: "EM-BAG-026",
        name: "Laptop Backpack",
        price: 3100,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Black",
                "quantity": 1,
                "price": 3100
            },
            {
                "label": "Grey",
                "quantity": 1,
                "price": 3100
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 3100,
                "available": false
            },
            {
                "label": "Light Brown",
                "quantity": 1,
                "price": 3100
            },
            {
                "label": "Lime",
                "quantity": 1,
                "price": 3100
            },
            {
                "label": "Beige",
                "quantity": 1,
                "price": 3100
            }
        ],
        images: [
            "eb-laptop-backpack-1.jpg",
            "eb-laptop-backpack-2.jpg",
            "eb-laptop-backpack-3.jpg",
            "eb-laptop-backpack-4.jpg",
            "eb-laptop-backpack-5.jpg",
            "eb-laptop-backpack-6.jpg"
        ],
        description: "Designed for everyday versatility, this backpack combines a clean, modern silhouette with practical organization. Its spacious interior, dedicated compartments, and comfortable padded back panel make it an ideal companion for work, college, travel, or daily commutes.",
        details: {
            productDetails: [
                [
                    "Colours",
                    "Black, Grey, Brown, Light Brown, Lime, Beige"
                ],
                [
                    "Features",
                    "Spacious main compartment with multiple organizer pockets · Padded laptop sleeve with secure retaining strap · Front quick-access zip pocket for everyday essentials · Breathable padded back panel for enhanced comfort · Ergonomic adjustable shoulder straps · Durable, lightweight, water-resistant fabric · Premium YKK zippers for smooth, reliable performance · Side compartment for bottles or accessories · Minimalist design suitable for work, travel, and everyday use"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagMiniBag: {
        id: "EM-BAG-027",
        name: "Mini Bag",
        price: 3100,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Green",
                "quantity": 1,
                "price": 3100,
                "available": false
            },
            {
                "label": "Black",
                "quantity": 1,
                "price": 3100,
                "available": false
            },
            {
                "label": "Burgundy",
                "quantity": 1,
                "price": 3100,
                "available": false
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 3100,
                "available": false
            },
            {
                "label": "Blue",
                "quantity": 1,
                "price": 3100,
                "available": false
            },
            {
                "label": "Navy",
                "quantity": 1,
                "price": 3100,
                "available": false
            },
            {
                "label": "Orange",
                "quantity": 1,
                "price": 3100,
                "available": false
            },
            {
                "label": "Light Brown",
                "quantity": 1,
                "price": 3100
            }
        ],
        images: [
            "eb-mini-bag-1.jpg",
            "eb-mini-bag-2.jpg",
            "eb-mini-bag-3.jpg",
            "eb-mini-bag-4.jpg",
            "eb-mini-bag-5.jpg",
            "eb-mini-bag-6.jpg"
        ],
        description: "Featuring an intricately woven brocade exterior with premium vegan leather accents, this versatile piece can be carried as a backpack, shoulder bag, or handbag, making it the perfect companion for work, travel, or casual outings.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Vegan leather"
                ],
                [
                    "Colours",
                    "Green, Black, Burgundy, Brown, Blue, Navy, Orange, Light Brown"
                ],
                [
                    "Features",
                    "Premium brocade fabric with vegan leather trim · 3-in-1 design – use as a backpack, shoulder bag, or handbag · Spacious main compartment for daily essentials · Interior zip pocket for valuables · Slip pocket for quick-access items · Secure flap closure with zippered main compartment · Adjustable and detachable straps for versatile carrying · Gold-tone hardware for a premium finish · Soft interior lining to help protect your belongings"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagMessengerBag: {
        id: "EM-BAG-028",
        name: "Messenger Bag",
        price: 3300,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Black",
                "quantity": 1,
                "price": 3300
            },
            {
                "label": "Grey",
                "quantity": 1,
                "price": 3300
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 3300
            }
        ],
        images: [
            "eb-messenger-bag-1.jpg",
            "eb-messenger-bag-2.jpg",
            "eb-messenger-bag-3.jpg"
        ],
        description: "A compact crossbody bag designed for everyday convenience. Featuring a spacious dual-compartment interior, secure zip closure, and an adjustable padded shoulder strap, it offers practical storage in a clean, modern design.",
        details: {
            productDetails: [
                [
                    "Colours",
                    "Black, Grey, Brown"
                ],
                [
                    "Features",
                    "Dual-compartment interior for organized storage · Internal divider pocket · Secure top zip closure · Adjustable shoulder strap · Padded shoulder support for added comfort · Signature endless knot embossing · Premium metal logo and hardware · Ideal for everyday use, work, and travel"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagAtlasCardHolder: {
        id: "EM-BAG-029",
        name: "Atlas Card Holder",
        price: 950,
        stock: 5,
        category: "Wallets & Purses",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Black",
                "quantity": 1,
                "price": 950
            },
            {
                "label": "Dark Blue",
                "quantity": 1,
                "price": 950,
                "available": false
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 950
            },
            {
                "label": "Silver",
                "quantity": 1,
                "price": 950
            },
            {
                "label": "Red",
                "quantity": 1,
                "price": 950,
                "available": false
            },
            {
                "label": "Green",
                "quantity": 1,
                "price": 950
            }
        ],
        images: [
            "eb-atlas-card-holder-1.jpg",
            "eb-atlas-card-holder-2.jpg",
            "eb-atlas-card-holder-3.jpg",
            "eb-atlas-card-holder-4.jpg",
            "eb-atlas-card-holder-5.jpg",
            "eb-atlas-card-holder-6.jpg"
        ],
        description: "A compact leather card holder featuring multiple card slots, a magnetic closure, and an expandable compartment for cash and coins. Designed for effortless everyday organization.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Leather"
                ],
                [
                    "Colours",
                    "Black, Dark Blue, Brown, Silver, Red, Green"
                ],
                [
                    "Features",
                    "Premium leather finish · Magnetic closure · Multiple card slots · Expandable storage compartment · Compact design · Signature embossed logo"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagLaptopBriefcase135Inch: {
        id: "EM-BAG-030",
        name: "Laptop Briefcase 13.5 inch",
        price: 2300,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Dark Blue",
                "quantity": 1,
                "price": 2300
            },
            {
                "label": "Black",
                "quantity": 1,
                "price": 2300
            },
            {
                "label": "Beige",
                "quantity": 1,
                "price": 2300
            },
            {
                "label": "Orange",
                "quantity": 1,
                "price": 2300,
                "available": false
            },
            {
                "label": "Taupe",
                "quantity": 1,
                "price": 2300
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 2300,
                "available": false
            },
            {
                "label": "Gray",
                "quantity": 1,
                "price": 2300,
                "available": false
            }
        ],
        images: [
            "eb-laptop-briefcase-13-5-inch-1.jpg",
            "eb-laptop-briefcase-13-5-inch-2.jpg",
            "eb-laptop-briefcase-13-5-inch-3.jpg",
            "eb-laptop-briefcase-13-5-inch-4.jpg",
            "eb-laptop-briefcase-13-5-inch-5.jpg",
            "eb-laptop-briefcase-13-5-inch-6.jpg"
        ],
        description: "A sleek and functional briefcase designed to keep work essentials organized and protected. Featuring a structured silhouette, secure zip-top closure, dual carry handles, and a detachable shoulder strap, it offers versatile carrying options for daily commutes, business meetings, and travel.",
        details: {
            productDetails: [
                [
                    "Colours",
                    "Dark Blue, Black, Beige, Orange, Taupe, Brown, Gray"
                ],
                [
                    "Features",
                    "Spacious main compartment · Dedicated laptop storage section · Secure zip-top closure · Dual carry handles · Detachable and adjustable shoulder strap · Padded shoulder support · Structured design for added protection · Durable metal hardware · Lightweight and easy to carry · Suitable for work, travel, and everyday use"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagFannyPack: {
        id: "EM-BAG-031",
        name: "Fanny Pack",
        price: 1200,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Grey",
                "quantity": 1,
                "price": 1200,
                "available": false
            },
            {
                "label": "Black",
                "quantity": 1,
                "price": 1200
            }
        ],
        images: [
            "eb-fanny-pack-1.jpg",
            "eb-fanny-pack-2.jpg",
            "eb-fanny-pack-3.jpg"
        ],
        description: "A compact sling bag designed for everyday convenience, featuring multiple zip compartments, an adjustable shoulder strap, and an organized interior layout. Its lightweight construction and practical storage options make it ideal for carrying daily essentials while keeping them easily accessible.",
        details: {
            productDetails: [
                [
                    "Colours",
                    "Grey, Black"
                ],
                [
                    "Features",
                    "Spacious main compartment · Front zip pocket for quick-access items · Interior zip pocket for secure storage · Multiple organizer compartments · Adjustable shoulder strap · Secure buckle closure · Lightweight and comfortable to carry · Durable zipper closures · Compact everyday size · Organized storage layout for essentials"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagGraceShoulderBag: {
        id: "EM-BAG-032",
        name: "Grace Shoulder Bag",
        price: 3600,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Black",
                "quantity": 1,
                "price": 3600
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 3600
            },
            {
                "label": "Blue",
                "quantity": 1,
                "price": 3600
            },
            {
                "label": "Red",
                "quantity": 1,
                "price": 3600
            },
            {
                "label": "Green",
                "quantity": 1,
                "price": 3600
            },
            {
                "label": "Maroon",
                "quantity": 1,
                "price": 3600
            },
            {
                "label": "Light Blue",
                "quantity": 1,
                "price": 3600
            }
        ],
        images: [
            "eb-grace-shoulder-bag-1.jpg",
            "eb-grace-shoulder-bag-2.jpg",
            "eb-grace-shoulder-bag-3.jpg",
            "eb-grace-shoulder-bag-4.jpg",
            "eb-grace-shoulder-bag-5.jpg",
            "eb-grace-shoulder-bag-6.jpg"
        ],
        description: "A structured shoulder bag featuring detailed woven-inspired panel accents, dual carry handles, and a spacious zippered main compartment. Designed with a clean silhouette and practical interior organization, it offers a balanced blend of everyday functionality and refined craftsmanship.",
        details: {
            productDetails: [
                [
                    "Colours",
                    "Black, Brown, Blue, Red, Green, Maroon, Light Blue"
                ],
                [
                    "Features",
                    "Structured rectangular silhouette for a polished look · Spacious main compartment with secure zip closure · Interior zip pocket for organizing essentials · Dual shoulder straps for comfortable carrying · Decorative woven-inspired front panel detailing · Durable textured exterior finish · Compact yet roomy design suitable for daily use · Reinforced handles and sturdy construction · Multiple color and pattern variants available · Ideal for work, casual outings, and everyday carry"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagAriaHoboBag: {
        id: "EM-BAG-033",
        name: "Aria Hobo Bag",
        price: 3100,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Black",
                "quantity": 1,
                "price": 3100
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 3100
            },
            {
                "label": "Mustard",
                "quantity": 1,
                "price": 3100
            },
            {
                "label": "Beige",
                "quantity": 1,
                "price": 3100
            },
            {
                "label": "Light Brown",
                "quantity": 1,
                "price": 3100
            },
            {
                "label": "Grey",
                "quantity": 1,
                "price": 3100
            }
        ],
        images: [
            "eb-aria-hobo-bag-1.jpg",
            "eb-aria-hobo-bag-2.jpg",
            "eb-aria-hobo-bag-3.jpg",
            "eb-aria-hobo-bag-4.jpg",
            "eb-aria-hobo-bag-5.jpg",
            "eb-aria-hobo-bag-6.jpg"
        ],
        description: "a minimalist shoulder bag crafted from premium faux leather with a soft, slouchy silhouette. Designed for everyday carry, it features an adjustable shoulder strap, magnetic snap closure, and a spacious interior with organized storage compartments for daily essentials.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Leather"
                ],
                [
                    "Colours",
                    "Black, Brown, Mustard, Beige, Light Brown, Grey"
                ],
                [
                    "Features",
                    "• Premium faux leather construction · • Signature Endless Knot logo detail · • Soft hobo silhouette · • Adjustable shoulder strap with buckle detail · • Magnetic snap closure · • Spacious main compartment · • Interior zip pocket for valuables · • Dual interior slip pockets for organization · • Lightweight and comfortable shoulder carry · • Suitable for everyday use, work, travel, and casual outings"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagSuedeHoboBag: {
        id: "EM-BAG-034",
        name: "Suede Hobo Bag",
        price: 3100,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Slate Blue",
                "quantity": 1,
                "price": 3100,
                "available": false
            },
            {
                "label": "White",
                "quantity": 1,
                "price": 3100
            },
            {
                "label": "Beige",
                "quantity": 1,
                "price": 3100
            },
            {
                "label": "Taupe",
                "quantity": 1,
                "price": 3100,
                "available": false
            }
        ],
        images: [
            "eb-suede-hobo-bag-1.jpg",
            "eb-suede-hobo-bag-2.jpg",
            "eb-suede-hobo-bag-3.jpg",
            "eb-suede-hobo-bag-4.jpg"
        ],
        description: "Premium suede tote featuring a detachable inner purse, magnetic button closure, and spacious interior. Designed for everyday elegance, organization, and comfort.",
        details: {
            productDetails: [
                [
                    "Colours",
                    "Slate Blue, White, Beige, Taupe"
                ],
                [
                    "Features",
                    "Premium suede finish · Detachable purse included · Magnetic closure · Spacious interior · Lightweight & versatile"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagTravelPurse: {
        id: "EM-BAG-035",
        name: "Travel Purse",
        price: 2100,
        stock: 5,
        category: "Wallets & Purses",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Dragon Red",
                "quantity": 1,
                "price": 2100,
                "available": false
            },
            {
                "label": "Black & Crimson",
                "quantity": 1,
                "price": 2100
            },
            {
                "label": "Ivory Medallion",
                "quantity": 1,
                "price": 2100
            },
            {
                "label": "Silver Wave",
                "quantity": 1,
                "price": 2100
            },
            {
                "label": "Midnight Black",
                "quantity": 1,
                "price": 2100
            },
            {
                "label": "Royal Turquoise",
                "quantity": 1,
                "price": 2100,
                "available": false
            },
            {
                "label": "Mocha Heritage",
                "quantity": 1,
                "price": 2100
            }
        ],
        images: [
            "eb-travel-purse-1.jpg",
            "eb-travel-purse-2.jpg",
            "eb-travel-purse-3.jpg",
            "eb-travel-purse-4.jpg",
            "eb-travel-purse-5.jpg",
            "eb-travel-purse-6.jpg"
        ],
        description: "A statement wallet crafted from premium leather and traditional woven fabric accents. Featuring a zip-around closure, spacious compartments, and a detachable wrist strap for everyday sophistication.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Leather"
                ],
                [
                    "Colours",
                    "Dragon Red, Black & Crimson, Ivory Medallion, Silver Wave, Midnight Black, Royal Turquoise, Mocha Heritage"
                ],
                [
                    "Features",
                    "Premium leather finish · Handcrafted patterned fabric panel · Zip-around closure · Multiple card slots · Coin zip pocket · Detachable wrist strap · Travel-friendly organization"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagCloudstoneTote: {
        id: "EM-BAG-036",
        name: "Cloudstone Tote",
        price: 4300,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Design 1 (photo 1)",
                "quantity": 1,
                "price": 4300
            },
            {
                "label": "Design 2 (photo 2)",
                "quantity": 1,
                "price": 4300
            },
            {
                "label": "Design 3 (photo 3)",
                "quantity": 1,
                "price": 4300
            }
        ],
        images: [
            "eb-cloudstone-tote-1.jpg",
            "eb-cloudstone-tote-2.jpg",
            "eb-cloudstone-tote-3.jpg"
        ],
        description: "A spacious tote bag featuring a signature patterned fabric exterior with textured trim and adjustable buckle accents. Designed with a structured silhouette and a roomy zippered interior, it offers ample space for daily essentials while maintaining a polished and versatile look.",
        details: {
            productDetails: [
                [
                    "Designs",
                    "Design 1 (photo 1), Design 2 (photo 2), Design 3 (photo 3)"
                ],
                [
                    "Features",
                    "Signature patterned fabric exterior · Structured tote silhouette · Textured trim and handles · Adjustable buckle detailing · Spacious main compartment · Interior zip pocket · Interior slip pockets · Secure zip-top closure · Comfortable shoulder-length handles · Suitable for work, travel, and everyday use"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagRolltopBackpack: {
        id: "EM-BAG-037",
        name: "Rolltop Backpack",
        price: 2900,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Design 1 (photo 2)",
                "quantity": 1,
                "price": 2900
            },
            {
                "label": "Design 2 (photo 1)",
                "quantity": 1,
                "price": 2900
            }
        ],
        images: [
            "eb-rolltop-backpack-1.jpg",
            "eb-rolltop-backpack-2.jpg",
            "eb-rolltop-backpack-3.jpg"
        ],
        description: "A stylish rolltop backpack designed for everyday adventures, work, and travel. Featuring a distinctive patterned front panel, adjustable buckle accents, and a secure drawstring-and-flap closure, it blends classic design with practical functionality. The spacious interior offers plenty of room for daily essentials, while multiple compartments help keep everything organized on the go.",
        details: {
            productDetails: [
                [
                    "Designs",
                    "Design 1 (photo 2), Design 2 (photo 1)"
                ],
                [
                    "Features",
                    "Rolltop design with secure flap closure · Adjustable buckle detailing · Drawstring main compartment · Spacious interior for everyday essentials · Internal zip pocket for valuables · Additional interior organizer pockets · Side slip pockets for quick-access items · Padded and adjustable shoulder straps · Comfortable back panel for daily carry · Ideal for work, college, travel, and casual use · Structured yet lightweight construction · Distinctive patterned front panel for a unique look"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagUtilityDuffleBag: {
        id: "EM-BAG-038",
        name: "Utility Duffle Bag",
        price: 2400,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Design 1 (photo 1)",
                "quantity": 1,
                "price": 2400,
                "available": false
            },
            {
                "label": "Design 2 (photo 2)",
                "quantity": 1,
                "price": 2400
            },
            {
                "label": "Design 3 (photo 3)",
                "quantity": 1,
                "price": 2400
            },
            {
                "label": "Design 4 (photo 4)",
                "quantity": 1,
                "price": 2400
            },
            {
                "label": "Design 5 (photo 5)",
                "quantity": 1,
                "price": 2400
            },
            {
                "label": "Design 6 (photo 6)",
                "quantity": 1,
                "price": 2400
            },
            {
                "label": "Design 7",
                "quantity": 1,
                "price": 2400
            },
            {
                "label": "Design 8",
                "quantity": 1,
                "price": 2400
            }
        ],
        images: [
            "eb-utility-duffle-bag-1.jpg",
            "eb-utility-duffle-bag-2.jpg",
            "eb-utility-duffle-bag-3.jpg",
            "eb-utility-duffle-bag-4.jpg",
            "eb-utility-duffle-bag-5.jpg",
            "eb-utility-duffle-bag-6.jpg"
        ],
        description: "A versatile backpack featuring a spacious main compartment, internal divider sleeve, Top-access zip opening, adjustable compression straps, padded shoulder straps, and multiple carry options. The design provides organized storage while maintaining a compact profile, making it suitable for carrying daily essentials, travel gear, documents, and electronic devices.",
        details: {
            productDetails: [
                [
                    "Designs",
                    "Design 1 (photo 1), Design 2 (photo 2), Design 3 (photo 3), Design 4 (photo 4), Design 5 (photo 5), Design 6 (photo 6), Design 7, Design 8"
                ],
                [
                    "Features",
                    "Large main storage compartment · Internal divider sleeve · Top zip-access opening · Adjustable side compression straps · Padded shoulder straps · Top carry handle · Multiple attachment points · Secure buckle and zip closures · Durable construction · Comfortable ergonomic design · Suitable for daily use and travel"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagCrescentShoulderBag: {
        id: "EM-BAG-039",
        name: "Crescent Shoulder Bag",
        price: 1800,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Dark Blue",
                "quantity": 1,
                "price": 1800
            },
            {
                "label": "Black",
                "quantity": 1,
                "price": 1800
            },
            {
                "label": "Brown",
                "quantity": 1,
                "price": 1800
            }
        ],
        images: [
            "eb-crescent-shoulder-bag-1.jpg",
            "eb-crescent-shoulder-bag-2.jpg",
            "eb-crescent-shoulder-bag-3.jpg"
        ],
        description: "A compact shoulder bag featuring a curved silhouette, flap-top closure with twist-lock hardware, single shoulder strap, spacious main compartment, and an internal zip pocket for organizing small essentials. The structured design offers convenient everyday storage while maintaining a sleek and elegant profile.",
        details: {
            productDetails: [
                [
                    "Colours",
                    "Dark Blue, Black, Brown"
                ],
                [
                    "Features",
                    "Flap-top design with twist-lock closure · Spacious main compartment · Internal zip pocket · Structured silhouette · Single shoulder strap · Compact everyday size · Lightweight construction · Easy-access storage · Secure closure system · Suitable for daily essentials"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagClassicSatchel: {
        id: "EM-BAG-040",
        name: "Classic Satchel",
        price: 3100,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Design 1 (photo 1)",
                "quantity": 1,
                "price": 3100
            },
            {
                "label": "Design 2 (photo 2)",
                "quantity": 1,
                "price": 3100
            },
            {
                "label": "Design 3 (photo 3)",
                "quantity": 1,
                "price": 3100
            },
            {
                "label": "Design 4 (photo 4)",
                "quantity": 1,
                "price": 3100
            }
        ],
        images: [
            "eb-classic-satchel-1.jpg",
            "eb-classic-satchel-2.jpg",
            "eb-classic-satchel-3.jpg",
            "eb-classic-satchel-4.jpg"
        ],
        description: "A structured satchel featuring a patterned exterior, dual top handles, detachable shoulder strap, secure zip-top closure, and a spacious interior with multiple compartments for organized storage. Designed for everyday use, it offers the flexibility of carrying by hand or wearing over the shoulder while maintaining a clean and polished silhouette.",
        details: {
            productDetails: [
                [
                    "Designs",
                    "Design 1 (photo 1), Design 2 (photo 2), Design 3 (photo 3), Design 4 (photo 4)"
                ],
                [
                    "Features",
                    "Structured satchel design · Dual top carry handles · Detachable and adjustable shoulder strap · Secure zip-top closure · Multiple interior compartments · Dedicated zip pocket for small essentials · Spacious main storage area · Reinforced base with protective feet · Lightweight and easy to carry · Suitable for daily use, work, and casual outings"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagLuxeTote: {
        id: "EM-BAG-041",
        name: "Luxe Tote",
        price: 4300,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Dark Blue",
                "quantity": 1,
                "price": 4300
            },
            {
                "label": "Burgundy",
                "quantity": 1,
                "price": 4300
            },
            {
                "label": "Grey",
                "quantity": 1,
                "price": 4300,
                "available": false
            },
            {
                "label": "Black",
                "quantity": 1,
                "price": 4300,
                "available": false
            },
            {
                "label": "Mustard",
                "quantity": 1,
                "price": 4300,
                "available": false
            }
        ],
        images: [
            "eb-luxe-tote-1.jpg",
            "eb-luxe-tote-2.jpg",
            "eb-luxe-tote-3.jpg",
            "eb-luxe-tote-4.jpg",
            "eb-luxe-tote-5.jpg"
        ],
        description: "A structured black tote crafted with a refined silhouette, accented by gold-tone hardware and a subtle heritage-inspired central motif. The clean lines, dual carry handles, and detachable shoulder strap create a versatile design that transitions effortlessly from workdays to evening outings. The spacious interior features multiple compartments and pockets for organized storage, while the elegant matte finish adds a sophisticated, timeless appeal.",
        details: {
            productDetails: [
                [
                    "Colours",
                    "Dark Blue, Burgundy, Grey, Black, Mustard"
                ],
                [
                    "Features",
                    "Structured tote bag design · Dual top handles for hand carry · Detachable and adjustable shoulder strap · Spacious main compartment · Internal zip divider compartment · Multiple interior slip pockets · Secure top zipper closure · Gold-tone hardware accents · Durable, easy-to-maintain exterior · Suitable for work, travel, and daily use"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagMoonBag: {
        id: "EM-BAG-042",
        name: "Moon Bag",
        price: 1200,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Mustard",
                "quantity": 1,
                "price": 1200
            },
            {
                "label": "Burgundy",
                "quantity": 1,
                "price": 1200,
                "available": false
            }
        ],
        images: [
            "eb-moon-bag-1.jpg",
            "eb-moon-bag-2.jpg",
            "eb-moon-bag-3.jpg"
        ],
        description: "A lightweight crescent-shaped sling bag designed for everyday convenience. Featuring a spacious main compartment, multiple zippered pockets, and an adjustable shoulder strap, it offers practical storage in a sleek and versatile silhouette.",
        details: {
            productDetails: [
                [
                    "Colours",
                    "Mustard, Burgundy"
                ],
                [
                    "Features",
                    "Crescent-shaped design · Spacious main compartment · Multiple zippered pockets · Adjustable shoulder strap · Lightweight construction · Easy-access storage · Comfortable everyday carry · Available in multiple variants"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagEverydayTote: {
        id: "EM-BAG-043",
        name: "Everyday Tote",
        price: 1500,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Grey",
                "quantity": 1,
                "price": 1500
            },
            {
                "label": "Beige",
                "quantity": 1,
                "price": 1500
            },
            {
                "label": "Taupe",
                "quantity": 1,
                "price": 1500
            },
            {
                "label": "Dark Blue",
                "quantity": 1,
                "price": 1500
            },
            {
                "label": "Orange",
                "quantity": 1,
                "price": 1500
            },
            {
                "label": "Maroon",
                "quantity": 1,
                "price": 1500
            },
            {
                "label": "Black",
                "quantity": 1,
                "price": 1500
            }
        ],
        images: [
            "eb-everyday-tote-1.jpg",
            "eb-everyday-tote-2.jpg",
            "eb-everyday-tote-3.jpg",
            "eb-everyday-tote-4.jpg",
            "eb-everyday-tote-5.jpg",
            "eb-everyday-tote-6.jpg"
        ],
        description: "A spacious tote bag designed for daily organization and convenience. Featuring a structured silhouette, secure zip-top closure, multiple interior compartments, and sturdy shoulder handles, it offers ample space for carrying essentials while keeping them neatly arranged.",
        details: {
            productDetails: [
                [
                    "Colours",
                    "Grey, Beige, Taupe, Dark Blue, Orange, Maroon, Black"
                ],
                [
                    "Features",
                    "Spacious main compartment · Secure zip-top closure · Multiple interior organizer pockets · Dedicated divider compartment · Structured shape for better organization · Comfortable shoulder handles · Durable construction · Easy-access interior storage · Lightweight design · Suitable for everyday use and work essentials"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagSuedeToteBag: {
        id: "EM-BAG-044",
        name: "Suede Tote Bag",
        price: 2180,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Taupe",
                "quantity": 1,
                "price": 2180
            },
            {
                "label": "Light Blue",
                "quantity": 1,
                "price": 2180
            },
            {
                "label": "Beige",
                "quantity": 1,
                "price": 2180
            }
        ],
        images: [
            "eb-suede-tote-bag-1.jpg",
            "eb-suede-tote-bag-2.jpg",
            "eb-suede-tote-bag-3.jpg"
        ],
        description: "A sophisticated suede tote designed for everyday elegance and practicality. Crafted from soft suede fabric and finished with a distinctive genuine leather Tibetan-inspired logo, this spacious tote features a dedicated laptop sleeve, secure zip closure, and thoughtfully designed compartments for effortless organization.",
        details: {
            productDetails: [
                [
                    "Material",
                    "Leather"
                ],
                [
                    "Colours",
                    "Taupe, Light Blue, Beige"
                ],
                [
                    "Features",
                    "Premium suede fabric · Genuine leather logo detailing · Separate padded laptop sleeve compartment · Spacious main compartment · Secure zip closure · Comfortable dual carry handles · Dry clean only · Ideal for work, everyday use, and casual outings"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
    bagMetroTote: {
        id: "EM-BAG-045",
        name: "Metro Tote",
        price: 2800,
        stock: 5,
        category: "Bags",
        collection: "lifestyle",
        wholesale: true,
        packOptions: [
            {
                "label": "Black",
                "quantity": 1,
                "price": 2800
            },
            {
                "label": "Cool Grey",
                "quantity": 1,
                "price": 2800
            },
            {
                "label": "Dark Blue",
                "quantity": 1,
                "price": 2800
            }
        ],
        images: [
            "eb-metro-tote-1.jpg",
            "eb-metro-tote-2.jpg",
            "eb-metro-tote-3.jpg"
        ],
        description: "A lightweight tote bag crafted from durable textured fabric with a subtle woven pattern and spacious interior. Designed for everyday carry, it features multiple organizer pockets, a detachable zip pouch, secure zip closure, and comfortable shoulder straps for work, travel, shopping, or daily essentials.",
        details: {
            productDetails: [
                [
                    "Colours",
                    "Black, Cool Grey, Dark Blue"
                ],
                [
                    "Features",
                    "Durable textured fabric construction · Spacious main compartment · Secure zip-top closure · Multiple interior organizer pockets · Detachable zip pouch included · Interior key holder strap · Comfortable shoulder handles · Lightweight and easy to carry · Organized storage for essentials · Suitable for work, travel, and daily use"
                ]
            ],
            careInstructions: [
                "Wipe clean with a soft, dry or slightly damp cloth.",
                "Do not machine wash or soak in water.",
                "Keep away from direct heat and prolonged sunlight.",
                "Store in a dust bag or cool, dry place, stuffed lightly to keep its shape."
            ],
            shipping: [
                "🚚 Free Shipping across India",
                "📦 Processing time: 2–3 business days",
                "🚚 Estimated delivery: 5–10 business days"
            ]
        }
    },
};
