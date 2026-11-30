import crypto from "crypto";

/* ------------------------------------------------------------------
   PRICE LIST (server copy)
   The server calculates every order total from this list, so a
   customer can never change a price in their browser.
   KEEP IN SYNC with products.js: whenever you change a price,
   pack or stock number there, change it here too.
------------------------------------------------------------------- */
const CATALOG = {
  "Tibetan Traditional Carpet": {
    "id": "EM-CARPET-001",
    "price": 25000,
    "stock": 10,
    "packs": []
  },
  "Potala Incense": {
    "id": "EM-INCENSE-001",
    "price": 100,
    "stock": 50,
    "packs": [
      {
        "label": "1 pc",
        "quantity": 1,
        "price": 100
      },
      {
        "label": "5 pcs",
        "quantity": 5,
        "price": 300
      },
      {
        "label": "10 pcs",
        "quantity": 10,
        "price": 600
      },
      {
        "label": "15 pcs",
        "quantity": 15,
        "price": 900
      },
      {
        "label": "20 pcs",
        "quantity": 20,
        "price": 1200
      },
      {
        "label": "1 Box (25 pcs)",
        "quantity": 25,
        "price": 1400
      }
    ]
  },
  "Himalayan Aroma 10 Inch": {
    "id": "EM-INCENSE-002",
    "price": 500,
    "stock": 25,
    "packs": [
      {
        "label": "1 pc",
        "quantity": 1,
        "price": 500
      },
      {
        "label": "5 pcs",
        "quantity": 5,
        "price": 2249
      }
    ]
  },
  "Himalayan Aroma 6 Inch": {
    "id": "EM-INCENSE-003",
    "price": 349,
    "stock": 25,
    "packs": [
      {
        "label": "1 pc",
        "quantity": 1,
        "price": 349
      },
      {
        "label": "5 pcs",
        "quantity": 5,
        "price": 1500
      }
    ]
  },
  "Red Crystal Incense": {
    "id": "EM-INCENSE-005",
    "price": 1099,
    "stock": 10,
    "packs": [
      {
        "label": "1 pc",
        "quantity": 1,
        "price": 1099
      },
      {
        "label": "5 pcs",
        "quantity": 5,
        "price": 5199
      }
    ]
  },
  "Ratna Incense 10 Inch": {
    "id": "EM-INCENSE-004",
    "price": 250,
    "stock": 20,
    "packs": [
      {
        "label": "1 pc",
        "quantity": 1,
        "price": 250
      },
      {
        "label": "5 pcs",
        "quantity": 5,
        "price": 1149
      }
    ]
  },
  "Prayer Flag Large (Green Tara)": {
    "id": "EM-FLAG-001",
    "price": 119,
    "stock": 50,
    "packs": [
      {
        "label": "Standard",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "Premium",
        "quantity": 1,
        "price": 159
      }
    ]
  },
  "Prayer Flag Medium (Wind Horse)": {
    "id": "EM-FLAG-002",
    "price": 99,
    "stock": 50,
    "packs": [
      {
        "label": "Standard",
        "quantity": 1,
        "price": 99
      },
      {
        "label": "Premium",
        "quantity": 1,
        "price": 120
      }
    ]
  },
  "Prayer Flag Small (Om Mani) 90 cm": {
    "id": "EM-FLAG-003",
    "price": 100,
    "stock": 50,
    "packs": [
      {
        "label": "1 string",
        "quantity": 1,
        "price": 100
      }
    ]
  },
  "Prayer Flag Small (Om Mani) 73 cm": {
    "id": "EM-FLAG-004",
    "price": 85,
    "stock": 50,
    "packs": [
      {
        "label": "1 string",
        "quantity": 1,
        "price": 85
      }
    ]
  },
  "Prayer Flag Mini (Om Mani) 55 cm": {
    "id": "EM-FLAG-005",
    "price": 75,
    "stock": 50,
    "packs": [
      {
        "label": "1 string",
        "quantity": 1,
        "price": 75
      }
    ]
  },
  "Prayer Flag Mini (Om Mani) 43 cm": {
    "id": "EM-FLAG-006",
    "price": 50,
    "stock": 50,
    "packs": [
      {
        "label": "1 string",
        "quantity": 1,
        "price": 50
      }
    ]
  },
  "Handwoven Tibetan Urdo (Yak Herder's Sling)": {
    "id": "EM-TRAD-001",
    "price": 1500,
    "stock": 10,
    "packs": []
  },
  "Embroidered Eight Auspicious Symbols Pocket Wall Hanging (Set of 2)": {
    "id": "EM-DECOR-001",
    "price": 769,
    "stock": 10,
    "packs": []
  },
  "Dalai Lama Quote Pocket Wall Hanging – The True Meaning of Life": {
    "id": "EM-DECOR-002",
    "price": 499,
    "stock": 10,
    "packs": []
  },
  "Dalai Lama Quote Pocket Wall Hanging – The Paradox of Our Age": {
    "id": "EM-DECOR-003",
    "price": 499,
    "stock": 10,
    "packs": []
  },
  "Tibetan Embroidered Varsity Jacket – Maroon": {
    "id": "EM-APPAREL-001",
    "price": 5999,
    "stock": 3,
    "packs": [
      {
        "label": "Size L",
        "quantity": 1,
        "price": 5999
      }
    ]
  },
  "Tibetan Script Varsity Jacket – Black & Maroon": {
    "id": "EM-APPAREL-002",
    "price": 5999,
    "stock": 3,
    "packs": [
      {
        "label": "Size L",
        "quantity": 1,
        "price": 5999
      }
    ]
  },
  "Tibetan Letters Varsity Jacket – Black": {
    "id": "EM-APPAREL-003",
    "price": 5999,
    "stock": 3,
    "packs": [
      {
        "label": "Size L",
        "quantity": 1,
        "price": 5999
      }
    ]
  },
  "Wind Horse Varsity Jacket – Black": {
    "id": "EM-APPAREL-004",
    "price": 5999,
    "stock": 3,
    "packs": [
      {
        "label": "Size L",
        "quantity": 1,
        "price": 5999
      }
    ]
  },
  "SORIG Loong Tea": {
    "id": "EM-MTK-001",
    "price": 279,
    "stock": 10,
    "packs": [
      {
        "label": "40 g",
        "quantity": 1,
        "price": 279
      }
    ]
  },
  "SORIG Tripa Tea": {
    "id": "EM-MTK-002",
    "price": 264,
    "stock": 10,
    "packs": [
      {
        "label": "40 g",
        "quantity": 1,
        "price": 264
      }
    ]
  },
  "SORIG Baekan Tea": {
    "id": "EM-MTK-003",
    "price": 264,
    "stock": 10,
    "packs": [
      {
        "label": "40 g",
        "quantity": 1,
        "price": 264
      }
    ]
  },
  "SORIG Raab-Ga-Yangzin Tea-Everyday Tea": {
    "id": "EM-MTK-004",
    "price": 248,
    "stock": 10,
    "packs": [
      {
        "label": "40 g",
        "quantity": 1,
        "price": 248
      }
    ]
  },
  "SORIG Raab-Ga-Yangzin Tea-Tea Pouch": {
    "id": "EM-MTK-005",
    "price": 186,
    "stock": 10,
    "packs": [
      {
        "label": "75 g",
        "quantity": 1,
        "price": 186
      }
    ]
  },
  "SORIG Garden Tea": {
    "id": "EM-MTK-006",
    "price": 155,
    "stock": 10,
    "packs": [
      {
        "label": "40 g",
        "quantity": 1,
        "price": 155
      }
    ]
  },
  "SORIG Trak-Shey Tea-Hypertension Regulating Tea": {
    "id": "EM-MTK-007",
    "price": 248,
    "stock": 10,
    "packs": [
      {
        "label": "50 g",
        "quantity": 1,
        "price": 248
      }
    ]
  },
  "SORIG Za-Khu-Chee-Nyii Tea-Diabetes Care Tea": {
    "id": "EM-MTK-008",
    "price": 248,
    "stock": 10,
    "packs": [
      {
        "label": "50 g",
        "quantity": 1,
        "price": 248
      }
    ]
  },
  "SORIG Oogmi-Daewae-Menja-Respiratory Care Tea": {
    "id": "EM-MTK-009",
    "price": 171,
    "stock": 10,
    "packs": [
      {
        "label": "15 g",
        "quantity": 1,
        "price": 171
      }
    ]
  },
  "SORIG Shang-Druum-Menja-Piles Relief Tea": {
    "id": "EM-MTK-010",
    "price": 147,
    "stock": 10,
    "packs": [
      {
        "label": "15 g",
        "quantity": 1,
        "price": 147
      }
    ]
  },
  "SORIG Druum-Bue-Menja-Arthritis Relief Tea": {
    "id": "EM-MTK-011",
    "price": 147,
    "stock": 10,
    "packs": [
      {
        "label": "15 g",
        "quantity": 1,
        "price": 147
      }
    ]
  },
  "SORIG Tobkay-Menja-Tonic Tea": {
    "id": "EM-MTK-012",
    "price": 178,
    "stock": 10,
    "packs": [
      {
        "label": "15 g",
        "quantity": 1,
        "price": 178
      }
    ]
  },
  "SORIG Nyiing-Nae-Menja-Heart Care Tea": {
    "id": "EM-MTK-013",
    "price": 178,
    "stock": 10,
    "packs": [
      {
        "label": "15 g",
        "quantity": 1,
        "price": 178
      }
    ]
  },
  "SORIG Loong-Tsab-Menja-Women Wellness Tea": {
    "id": "EM-MTK-014",
    "price": 186,
    "stock": 10,
    "packs": [
      {
        "label": "15 g",
        "quantity": 1,
        "price": 186
      }
    ]
  },
  "SORIG Miggi-Nuepa Sowae Menja-Eye Care Tea": {
    "id": "EM-MTK-015",
    "price": 147,
    "stock": 10,
    "packs": [
      {
        "label": "15 g",
        "quantity": 1,
        "price": 147
      }
    ]
  },
  "SORIG Gonae-Selwae Menja-Headache Relief Tea": {
    "id": "EM-MTK-016",
    "price": 147,
    "stock": 10,
    "packs": [
      {
        "label": "15 g",
        "quantity": 1,
        "price": 147
      }
    ]
  },
  "SORIG Lung Soothing Tea-For Lung Inflammation Relief": {
    "id": "EM-MTK-017",
    "price": 155,
    "stock": 10,
    "packs": [
      {
        "label": "15 g",
        "quantity": 1,
        "price": 155
      }
    ]
  },
  "SORIG Tobmeen Chudue Gyatso (Health Tonic)": {
    "id": "EM-MTK-018",
    "price": 837,
    "stock": 10,
    "packs": [
      {
        "label": "60 g",
        "quantity": 1,
        "price": 837
      }
    ]
  },
  "SORIG Tobmeen Chudue Gyatso (Health Tonic-20 Sachets)": {
    "id": "EM-MTK-019",
    "price": 558,
    "stock": 10,
    "packs": [
      {
        "label": "40 g",
        "quantity": 1,
        "price": 558
      }
    ]
  },
  "SORIG Health Candy": {
    "id": "EM-MTK-020",
    "price": 271,
    "stock": 10,
    "packs": [
      {
        "label": "100 g",
        "quantity": 1,
        "price": 271
      }
    ]
  },
  "SORIG Kaem-Meen Dashun-Slimming Supplement": {
    "id": "EM-MTK-021",
    "price": 279,
    "stock": 10,
    "packs": [
      {
        "label": "60 g",
        "quantity": 1,
        "price": 279
      }
    ]
  },
  "SORIG Gaay-Pa-Sowae-Chulen-Elixir of Rejuvenation": {
    "id": "EM-MTK-022",
    "price": 310,
    "stock": 10,
    "packs": [
      {
        "label": "60 g",
        "quantity": 1,
        "price": 310
      }
    ]
  },
  "SORIG Chongchen Chulen-Vitality Supplement": {
    "id": "EM-MTK-023",
    "price": 295,
    "stock": 10,
    "packs": [
      {
        "label": "60 g",
        "quantity": 1,
        "price": 295
      }
    ]
  },
  "SORIG Lhophel Dhutse-Sharpens Intelligence": {
    "id": "EM-MTK-024",
    "price": 233,
    "stock": 10,
    "packs": [
      {
        "label": "60 g",
        "quantity": 1,
        "price": 233
      }
    ]
  },
  "SORIG Tsephel Dhutse-Boost the Life Span": {
    "id": "EM-MTK-025",
    "price": 233,
    "stock": 10,
    "packs": [
      {
        "label": "60 g",
        "quantity": 1,
        "price": 233
      }
    ]
  },
  "SORIG Kaem-Meen Shonnu-For Slimness": {
    "id": "EM-MTK-026",
    "price": 279,
    "stock": 10,
    "packs": [
      {
        "label": "60 g",
        "quantity": 1,
        "price": 279
      }
    ]
  },
  "SORIG Men-Chik": {
    "id": "EM-MTK-027",
    "price": 428,
    "stock": 10,
    "packs": [
      {
        "label": "75 g",
        "quantity": 1,
        "price": 428
      }
    ]
  },
  "SORIG Men-Nee": {
    "id": "EM-MTK-028",
    "price": 428,
    "stock": 10,
    "packs": [
      {
        "label": "75 g",
        "quantity": 1,
        "price": 428
      }
    ]
  },
  "SORIG Men-Soom": {
    "id": "EM-MTK-029",
    "price": 484,
    "stock": 10,
    "packs": [
      {
        "label": "75 g",
        "quantity": 1,
        "price": 484
      }
    ]
  },
  "SORIG Trulthang (Cold & Flu Relief)": {
    "id": "EM-MTK-030",
    "price": 149,
    "stock": 10,
    "packs": [
      {
        "label": "20 g",
        "quantity": 1,
        "price": 149
      }
    ]
  },
  "SORIG Dawoe Chinchud Chenmo-For Healthy Liver": {
    "id": "EM-MTK-031",
    "price": 465,
    "stock": 10,
    "packs": [
      {
        "label": "37.2 g",
        "quantity": 1,
        "price": 465
      }
    ]
  },
  "SORIG Goyu Dhunjor-For Healthy Kidney": {
    "id": "EM-MTK-032",
    "price": 465,
    "stock": 10,
    "packs": [
      {
        "label": "34 g",
        "quantity": 1,
        "price": 465
      }
    ]
  },
  "SORIG Nyigug Sumthang": {
    "id": "EM-MTK-033",
    "price": 279,
    "stock": 10,
    "packs": [
      {
        "label": "20 g",
        "quantity": 1,
        "price": 279
      }
    ]
  },
  "SORIG Sangthel Nyernga-For Healthy Lungs": {
    "id": "EM-MTK-034",
    "price": 481,
    "stock": 10,
    "packs": [
      {
        "label": "34.21 g",
        "quantity": 1,
        "price": 481
      }
    ]
  },
  "SORIG Sheche Drukpa-Normalize Bowel Function": {
    "id": "EM-MTK-035",
    "price": 341,
    "stock": 10,
    "packs": [
      {
        "label": "60 g",
        "quantity": 1,
        "price": 341
      }
    ]
  },
  "SORIG Laetrae Ngathang-Supports Muscle, Vascular & Joint Pain": {
    "id": "EM-MTK-036",
    "price": 465,
    "stock": 10,
    "packs": [
      {
        "label": "62 g",
        "quantity": 1,
        "price": 465
      }
    ]
  },
  "SORIG Men-Na-Spice": {
    "id": "EM-MTK-037",
    "price": 155,
    "stock": 10,
    "packs": [
      {
        "label": "100 g",
        "quantity": 1,
        "price": 155
      }
    ]
  },
  "SORIG Shasoe-Paekar-Beauty Cream (Tube)": {
    "id": "EM-MTK-038",
    "price": 202,
    "stock": 10,
    "packs": [
      {
        "label": "50 g",
        "quantity": 1,
        "price": 202
      }
    ]
  },
  "SORIG Shasoe-Paekar-Beauty Cream (Jar)": {
    "id": "EM-MTK-039",
    "price": 202,
    "stock": 10,
    "packs": [
      {
        "label": "40 g",
        "quantity": 1,
        "price": 202
      }
    ]
  },
  "SORIG Nyerdak Gamoli-Anti-Wrinkle (Tube)": {
    "id": "EM-MTK-040",
    "price": 217,
    "stock": 10,
    "packs": [
      {
        "label": "50 g",
        "quantity": 1,
        "price": 217
      }
    ]
  },
  "SORIG Nyerdak Gamoli-Anti-Wrinkle (Jar)": {
    "id": "EM-MTK-041",
    "price": 233,
    "stock": 10,
    "packs": [
      {
        "label": "40 g",
        "quantity": 1,
        "price": 233
      }
    ]
  },
  "SORIG Pak-Juk-Da-Ma-Ra (Anti-Vitiligo)": {
    "id": "EM-MTK-042",
    "price": 202,
    "stock": 10,
    "packs": [
      {
        "label": "40 g",
        "quantity": 1,
        "price": 202
      }
    ]
  },
  "SORIG Pak-Juk-Da-Ma-Ra (Anti-Vitiligo) Tube": {
    "id": "EM-MTK-043",
    "price": 186,
    "stock": 10,
    "packs": [
      {
        "label": "50 g",
        "quantity": 1,
        "price": 186
      }
    ]
  },
  "SORIG Mah-Maen Rabjor (Soothing Balm)": {
    "id": "EM-MTK-044",
    "price": 109,
    "stock": 10,
    "packs": [
      {
        "label": "20 g",
        "quantity": 1,
        "price": 109
      }
    ]
  },
  "SORIG Juk-Nuum-Agar-Dhethear-Massage Oil 75ml": {
    "id": "EM-MTK-045",
    "price": 202,
    "stock": 10,
    "packs": [
      {
        "label": "75 ml",
        "quantity": 1,
        "price": 202
      }
    ]
  },
  "SORIG Juk-Nuum-Agar-Dhethear-Massage Oil 150ml": {
    "id": "EM-MTK-046",
    "price": 357,
    "stock": 10,
    "packs": [
      {
        "label": "150 ml",
        "quantity": 1,
        "price": 357
      }
    ]
  },
  "SORIG Jeepae Juknuum-Baby Massage Oil": {
    "id": "EM-MTK-047",
    "price": 186,
    "stock": 10,
    "packs": [
      {
        "label": "100 ml",
        "quantity": 1,
        "price": 186
      }
    ]
  },
  "SORIG Juk-Nuum-Tikta-Dhethear-Cooling Massage Oil": {
    "id": "EM-MTK-048",
    "price": 171,
    "stock": 10,
    "packs": [
      {
        "label": "75 ml",
        "quantity": 1,
        "price": 171
      }
    ]
  },
  "SORIG Druum-Bue-Juknuum-Arthritis Oil": {
    "id": "EM-MTK-049",
    "price": 217,
    "stock": 10,
    "packs": [
      {
        "label": "75 ml",
        "quantity": 1,
        "price": 217
      }
    ]
  },
  "SORIG Saab-Gaay-For Skin Irritation": {
    "id": "EM-MTK-050",
    "price": 202,
    "stock": 10,
    "packs": [
      {
        "label": "50 g",
        "quantity": 1,
        "price": 202
      }
    ]
  },
  "SORIG Tsa-Juk-For Nerve Disorder": {
    "id": "EM-MTK-051",
    "price": 217,
    "stock": 10,
    "packs": [
      {
        "label": "50 g",
        "quantity": 1,
        "price": 217
      }
    ]
  },
  "SORIG Shang Druum-Jukpa (Piles Cream)": {
    "id": "EM-MTK-052",
    "price": 202,
    "stock": 10,
    "packs": [
      {
        "label": "40 g",
        "quantity": 1,
        "price": 202
      }
    ]
  },
  "SORIG Shang Druum-Jukpa (Piles Cream) Tube": {
    "id": "EM-MTK-053",
    "price": 186,
    "stock": 10,
    "packs": [
      {
        "label": "50 g",
        "quantity": 1,
        "price": 186
      }
    ]
  },
  "SORIG Aru-Yacham-Dashun (Aru Balm)": {
    "id": "EM-MTK-054",
    "price": 124,
    "stock": 10,
    "packs": [
      {
        "label": "15 g",
        "quantity": 1,
        "price": 124
      }
    ]
  },
  "SORIG Ta-Nuum-Hair Oil": {
    "id": "EM-MTK-055",
    "price": 279,
    "stock": 10,
    "packs": [
      {
        "label": "100 ml",
        "quantity": 1,
        "price": 279
      }
    ]
  },
  "SORIG Ta-Chu-Daegu-Shampoo 100ml": {
    "id": "EM-MTK-056",
    "price": 186,
    "stock": 10,
    "packs": [
      {
        "label": "100 ml",
        "quantity": 1,
        "price": 186
      }
    ]
  },
  "SORIG Ta-Chu-Daegu-Shampoo 300ml": {
    "id": "EM-MTK-057",
    "price": 434,
    "stock": 10,
    "packs": [
      {
        "label": "300 ml",
        "quantity": 1,
        "price": 434
      }
    ]
  },
  "SORIG Anti Dandruff Shampoo": {
    "id": "EM-MTK-058",
    "price": 434,
    "stock": 10,
    "packs": [
      {
        "label": "100 ml",
        "quantity": 1,
        "price": 434
      }
    ]
  },
  "SORIG Tajuk Dawoe-Smooth & Silky Hair": {
    "id": "EM-MTK-059",
    "price": 217,
    "stock": 10,
    "packs": [
      {
        "label": "40 g",
        "quantity": 1,
        "price": 217
      }
    ]
  },
  "SORIG Tajuk Dawoe-Smooth & Silky Hair (Tube)": {
    "id": "EM-MTK-060",
    "price": 202,
    "stock": 10,
    "packs": [
      {
        "label": "50 g",
        "quantity": 1,
        "price": 202
      }
    ]
  },
  "SORIG Loong-Juk-Loong Lotion": {
    "id": "EM-MTK-061",
    "price": 171,
    "stock": 10,
    "packs": [
      {
        "label": "100 ml",
        "quantity": 1,
        "price": 171
      }
    ]
  },
  "SORIG Trie-Juk-Tripa Lotion": {
    "id": "EM-MTK-062",
    "price": 171,
    "stock": 10,
    "packs": [
      {
        "label": "100 ml",
        "quantity": 1,
        "price": 171
      }
    ]
  },
  "SORIG Bae-Juk-Baekan Lotion": {
    "id": "EM-MTK-063",
    "price": 155,
    "stock": 10,
    "packs": [
      {
        "label": "100 ml",
        "quantity": 1,
        "price": 155
      }
    ]
  },
  "SORIG Daily Glow Cream Jar": {
    "id": "EM-MTK-064",
    "price": 163,
    "stock": 10,
    "packs": [
      {
        "label": "40 g",
        "quantity": 1,
        "price": 163
      }
    ]
  },
  "SORIG Daily Glow Cream Tube": {
    "id": "EM-MTK-065",
    "price": 132,
    "stock": 10,
    "packs": [
      {
        "label": "50 g",
        "quantity": 1,
        "price": 132
      }
    ]
  },
  "SORIG Herbal Talc": {
    "id": "EM-MTK-066",
    "price": 140,
    "stock": 10,
    "packs": [
      {
        "label": "100 g",
        "quantity": 1,
        "price": 140
      }
    ]
  },
  "SORIG Zathi-Duknuum": {
    "id": "EM-MTK-067",
    "price": 171,
    "stock": 10,
    "packs": [
      {
        "label": "100 ml",
        "quantity": 1,
        "price": 171
      }
    ]
  },
  "SORIG Zathi-Dukpa": {
    "id": "EM-MTK-068",
    "price": 186,
    "stock": 10,
    "packs": [
      {
        "label": "50 g",
        "quantity": 1,
        "price": 186
      }
    ]
  },
  "SORIG DHUTSE-NGALUM-Medicinal Bath Therapy": {
    "id": "EM-MTK-069",
    "price": 388,
    "stock": 10,
    "packs": [
      {
        "label": "250 g",
        "quantity": 1,
        "price": 388
      }
    ]
  },
  "SORIG Dhutse Ngaduk": {
    "id": "EM-MTK-070",
    "price": 233,
    "stock": 10,
    "packs": [
      {
        "label": "175 g",
        "quantity": 1,
        "price": 233
      }
    ]
  },
  "SORIG Daebhu Soom Duk": {
    "id": "EM-MTK-071",
    "price": 341,
    "stock": 10,
    "packs": [
      {
        "label": "200 g",
        "quantity": 1,
        "price": 341
      }
    ]
  },
  "SORIG Ching Lum-Wet Dressing Therapy": {
    "id": "EM-MTK-072",
    "price": 248,
    "stock": 10,
    "packs": [
      {
        "label": "180 g",
        "quantity": 1,
        "price": 248
      }
    ]
  },
  "SORIG So-Nuum Dhunpa-Dental Soother": {
    "id": "EM-MTK-073",
    "price": 62,
    "stock": 10,
    "packs": [
      {
        "label": "5 ml",
        "quantity": 1,
        "price": 62
      }
    ]
  },
  "SORIG Oogchoe Ngapa-Ear Drops": {
    "id": "EM-MTK-074",
    "price": 62,
    "stock": 10,
    "packs": [
      {
        "label": "8 ml",
        "quantity": 1,
        "price": 62
      }
    ]
  },
  "SORIG Tibetan Incense big": {
    "id": "EM-MTK-075",
    "price": 163,
    "stock": 10,
    "packs": [
      {
        "label": "60 sticks",
        "quantity": 1,
        "price": 163
      }
    ]
  },
  "SORIG Tibetan Incense medium": {
    "id": "EM-MTK-076",
    "price": 115,
    "stock": 10,
    "packs": [
      {
        "label": "40 sticks",
        "quantity": 1,
        "price": 115
      }
    ]
  },
  "SORIG Tibetan Incense small": {
    "id": "EM-MTK-077",
    "price": 59,
    "stock": 10,
    "packs": [
      {
        "label": "20 sticks",
        "quantity": 1,
        "price": 59
      }
    ]
  },
  "Tibetan Sorig Stress Incense": {
    "id": "EM-MTK-078",
    "price": 124,
    "stock": 10,
    "packs": [
      {
        "label": "24 sticks",
        "quantity": 1,
        "price": 124
      }
    ]
  },
  "SORIG Mensang (Incense Powder)": {
    "id": "EM-MTK-079",
    "price": 65,
    "stock": 10,
    "packs": [
      {
        "label": "60 g",
        "quantity": 1,
        "price": 65
      }
    ]
  },
  "SORIG Lhasa Incense Big": {
    "id": "EM-MTK-080",
    "price": 186,
    "stock": 10,
    "packs": [
      {
        "label": "50 sticks",
        "quantity": 1,
        "price": 186
      }
    ]
  },
  "SORIG Lhasa Incense Small": {
    "id": "EM-MTK-081",
    "price": 109,
    "stock": 10,
    "packs": [
      {
        "label": "50 sticks",
        "quantity": 1,
        "price": 109
      }
    ]
  },
  "SORIG Menchey": {
    "id": "EM-MTK-082",
    "price": 109,
    "stock": 10,
    "packs": [
      {
        "label": "50 g",
        "quantity": 1,
        "price": 109
      }
    ]
  },
  "SORIG Bumzae Nyernga": {
    "id": "EM-MTK-083",
    "price": 147,
    "stock": 10,
    "packs": [
      {
        "label": "100 g",
        "quantity": 1,
        "price": 147
      }
    ]
  },
  "SORIG Sango Druk Powder": {
    "id": "EM-MTK-084",
    "price": 202,
    "stock": 10,
    "packs": [
      {
        "label": "100 g",
        "quantity": 1,
        "price": 202
      }
    ]
  },
  "SORIG Lumen/Luzae Chema": {
    "id": "EM-MTK-085",
    "price": 118,
    "stock": 10,
    "packs": [
      {
        "label": "50 g",
        "quantity": 1,
        "price": 118
      }
    ]
  },
  "Men-Tsee-Khang Pill Crusher": {
    "id": "EM-MTK-086",
    "price": 341,
    "stock": 10,
    "packs": [
      {
        "label": "1 piece",
        "quantity": 1,
        "price": 341
      }
    ]
  },
  "Men-Tsee-Khang Diffuser": {
    "id": "EM-MTK-087",
    "price": 248,
    "stock": 10,
    "packs": [
      {
        "label": "1 piece",
        "quantity": 1,
        "price": 248
      }
    ]
  },
  "Men-Tsee-Khang Copper Cupping Set (Big)": {
    "id": "EM-MTK-088",
    "price": 1705,
    "stock": 10,
    "packs": [
      {
        "label": "1 set",
        "quantity": 1,
        "price": 1705
      }
    ]
  },
  "Men-Tsee-Khang Copper Cupping Set (Small)": {
    "id": "EM-MTK-089",
    "price": 1550,
    "stock": 10,
    "packs": [
      {
        "label": "1 set",
        "quantity": 1,
        "price": 1550
      }
    ]
  },
  "Tibetan Carpet Seating Set – Mandala": {
    "id": "EM-CARPET-002",
    "price": 99999,
    "stock": 2,
    "packs": [
      {
        "label": "2 Carpets + 4 Backrests",
        "quantity": 1,
        "price": 99999
      },
      {
        "label": "2 Carpets only (no backrests)",
        "quantity": 1,
        "price": 61999
      }
    ]
  },
  "Tibetan Carpet Seating Set – Dragon": {
    "id": "EM-CARPET-003",
    "price": 99999,
    "stock": 2,
    "packs": [
      {
        "label": "2 Carpets + 4 Backrests",
        "quantity": 1,
        "price": 99999
      },
      {
        "label": "2 Carpets only (no backrests)",
        "quantity": 1,
        "price": 61999
      }
    ]
  },
  "Tibetan Carpet Seating Set – Crane": {
    "id": "EM-CARPET-004",
    "price": 99999,
    "stock": 2,
    "packs": [
      {
        "label": "2 Carpets + 4 Backrests",
        "quantity": 1,
        "price": 99999
      },
      {
        "label": "2 Carpets only (no backrests)",
        "quantity": 1,
        "price": 61999
      }
    ]
  },
  "Tibetan Carpet Seating Set – Maroon Lotus": {
    "id": "EM-CARPET-005",
    "price": 99999,
    "stock": 2,
    "packs": [
      {
        "label": "2 Carpets + 4 Backrests",
        "quantity": 1,
        "price": 99999
      },
      {
        "label": "2 Carpets only (no backrests)",
        "quantity": 1,
        "price": 61999
      }
    ]
  },
  "Tibetan Carpet Seating Set – Auspicious Symbols": {
    "id": "EM-CARPET-006",
    "price": 99999,
    "stock": 2,
    "packs": [
      {
        "label": "2 Carpets + 4 Backrests",
        "quantity": 1,
        "price": 99999
      },
      {
        "label": "2 Carpets only (no backrests)",
        "quantity": 1,
        "price": 61999
      }
    ]
  },
  "Tibetan Carpet Seating Set – Dragon & Phoenix – Blue Border": {
    "id": "EM-CARPET-007",
    "price": 99999,
    "stock": 2,
    "packs": [
      {
        "label": "2 Carpets + 4 Backrests",
        "quantity": 1,
        "price": 99999
      },
      {
        "label": "2 Carpets only (no backrests)",
        "quantity": 1,
        "price": 61999
      }
    ]
  },
  "Tibetan Carpet Seating Set – Dragon & Phoenix – Rainbow Clouds": {
    "id": "EM-CARPET-008",
    "price": 99999,
    "stock": 2,
    "packs": [
      {
        "label": "2 Carpets + 4 Backrests",
        "quantity": 1,
        "price": 99999
      },
      {
        "label": "2 Carpets only (no backrests)",
        "quantity": 1,
        "price": 61999
      }
    ]
  },
  "Tibetan Carpet Seating Set – Dragon & Phoenix – Olive": {
    "id": "EM-CARPET-009",
    "price": 99999,
    "stock": 2,
    "packs": [
      {
        "label": "2 Carpets + 4 Backrests",
        "quantity": 1,
        "price": 99999
      },
      {
        "label": "2 Carpets only (no backrests)",
        "quantity": 1,
        "price": 61999
      }
    ]
  },
  "Dalai Lama Quote Velvet Scroll – Small": {
    "id": "EM-DECOR-004",
    "price": 79,
    "stock": 10,
    "packs": [
      {
        "label": "Never Give Up – Green",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Never Give Up – Saffron Yellow",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Never Give Up – Orange",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Never Give Up – Purple",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Never Give Up – Rust Brown",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Never Give Up – Sky Blue",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Never Give Up – Dark Green",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Never Give Up – Maroon",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Never Give Up – White",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The Paradox of Our Age – Green",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The Paradox of Our Age – Saffron Yellow",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The Paradox of Our Age – Orange",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The Paradox of Our Age – Purple",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The Paradox of Our Age – Rust Brown",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The Paradox of Our Age – Sky Blue",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The Paradox of Our Age – Dark Green",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The Paradox of Our Age – Maroon",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The Paradox of Our Age – White",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The True Meaning of Life – Green",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The True Meaning of Life – Saffron Yellow",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The True Meaning of Life – Orange",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The True Meaning of Life – Purple",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The True Meaning of Life – Rust Brown",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The True Meaning of Life – Sky Blue",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The True Meaning of Life – Dark Green",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The True Meaning of Life – Maroon",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "The True Meaning of Life – White",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "A Precious Human Life – Green",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "A Precious Human Life – Saffron Yellow",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "A Precious Human Life – Orange",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "A Precious Human Life – Purple",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "A Precious Human Life – Rust Brown",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "A Precious Human Life – Sky Blue",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "A Precious Human Life – Dark Green",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "A Precious Human Life – Maroon",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "A Precious Human Life – White",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Compassion – Green",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Compassion – Saffron Yellow",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Compassion – Orange",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Compassion – Purple",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Compassion – Rust Brown",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Compassion – Sky Blue",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Compassion – Dark Green",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Compassion – Maroon",
        "quantity": 1,
        "price": 79
      },
      {
        "label": "Compassion – White",
        "quantity": 1,
        "price": 79
      }
    ]
  },
  "Dalai Lama Quote Framed Scroll – Large": {
    "id": "EM-DECOR-005",
    "price": 119,
    "stock": 10,
    "packs": [
      {
        "label": "Never Give Up – Red",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "Never Give Up – Maroon",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "Never Give Up – Navy Blue",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "Never Give Up – Light Purple",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "Never Give Up – Yellow",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "The Paradox of Our Age – Red",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "The Paradox of Our Age – Maroon",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "The Paradox of Our Age – Navy Blue",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "The Paradox of Our Age – Light Purple",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "The Paradox of Our Age – Yellow",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "The True Meaning of Life – Red",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "The True Meaning of Life – Maroon",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "The True Meaning of Life – Navy Blue",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "The True Meaning of Life – Light Purple",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "The True Meaning of Life – Yellow",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "A Precious Human Life – Red",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "A Precious Human Life – Maroon",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "A Precious Human Life – Navy Blue",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "A Precious Human Life – Light Purple",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "A Precious Human Life – Yellow",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "Compassion – Red",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "Compassion – Maroon",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "Compassion – Navy Blue",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "Compassion – Light Purple",
        "quantity": 1,
        "price": 119
      },
      {
        "label": "Compassion – Yellow",
        "quantity": 1,
        "price": 119
      }
    ]
  },
  "Buddha Wisdom Quote Scroll": {
    "id": "EM-DECOR-006",
    "price": 99,
    "stock": 10,
    "packs": [
      {
        "label": "Blue – All That We Are",
        "quantity": 1,
        "price": 99
      },
      {
        "label": "Yellow – Smile",
        "quantity": 1,
        "price": 99
      },
      {
        "label": "Navy – Thousands of Candles",
        "quantity": 1,
        "price": 99
      },
      {
        "label": "Olive Brown – Hate Is Never Conquered by Hate",
        "quantity": 1,
        "price": 99
      },
      {
        "label": "Rust Red – All Conditioned Things Are Impermanent",
        "quantity": 1,
        "price": 99
      },
      {
        "label": "Green – There Is No Fear",
        "quantity": 1,
        "price": 99
      },
      {
        "label": "Dark Green – One Moment Can Change a Day",
        "quantity": 1,
        "price": 99
      },
      {
        "label": "Sky Blue – The Mind Is Like Water",
        "quantity": 1,
        "price": 99
      },
      {
        "label": "Cream – Love Yourself",
        "quantity": 1,
        "price": 99
      }
    ]
  },
  "Blue Cotton Paper Pocket Journal": {
    "id": "EM-JOURNAL-001",
    "price": 89,
    "stock": 9,
    "packs": []
  },
  "Purple Cotton Paper Pocket Journal": {
    "id": "EM-JOURNAL-002",
    "price": 99,
    "stock": 9,
    "packs": []
  },
  "Om Leather Pocket Journal": {
    "id": "EM-JOURNAL-003",
    "price": 89,
    "stock": 9,
    "packs": []
  },
  "Elephant Leather Journal": {
    "id": "EM-JOURNAL-004",
    "price": 169,
    "stock": 9,
    "packs": []
  },
  "Bodhi Leaf Journal – Orange": {
    "id": "EM-JOURNAL-005",
    "price": 99,
    "stock": 9,
    "packs": []
  },
  "Bodhi Leaf Pocket Journal – Purple": {
    "id": "EM-JOURNAL-006",
    "price": 89,
    "stock": 9,
    "packs": []
  },
  "Maroon Brocade Journal – Cord Tie": {
    "id": "EM-JOURNAL-007",
    "price": 169,
    "stock": 9,
    "packs": []
  },
  "Maroon Brocade Journal – Metal Clasp": {
    "id": "EM-JOURNAL-008",
    "price": 149,
    "stock": 9,
    "packs": []
  },
  "Chakra (Dharma Wheel) Journal": {
    "id": "EM-JOURNAL-009",
    "price": 189,
    "stock": 9,
    "packs": []
  },
  "Painted Elephant Journal (Landscape)": {
    "id": "EM-JOURNAL-010",
    "price": 129,
    "stock": 9,
    "packs": []
  },
  "Silver Brocade Journal – Button Closure": {
    "id": "EM-JOURNAL-011",
    "price": 99,
    "stock": 9,
    "packs": []
  },
  "Green Brocade Journal": {
    "id": "EM-JOURNAL-012",
    "price": 149,
    "stock": 9,
    "packs": []
  },
  "Kalasa (Treasure Vase) Journal": {
    "id": "EM-JOURNAL-013",
    "price": 99,
    "stock": 9,
    "packs": []
  },
  "Himalayan Woven Stripe Journal": {
    "id": "EM-JOURNAL-014",
    "price": 169,
    "stock": 9,
    "packs": []
  },
  "Buddha Quote Journal": {
    "id": "EM-JOURNAL-015",
    "price": 199,
    "stock": 9,
    "packs": []
  },
  "Tibetan Door Curtain – Navy & White": {
    "id": "EM-DECOR-001",
    "price": 799,
    "stock": 10,
    "packs": []
  },
  "Tibetan Door Curtain – Green & White": {
    "id": "EM-DECOR-002",
    "price": 799,
    "stock": 10,
    "packs": []
  },
  "Tibetan Door Curtain – Royal Blue & White": {
    "id": "EM-DECOR-003",
    "price": 799,
    "stock": 10,
    "packs": []
  },
  "Tibetan Door Curtain – Maroon & Saffron": {
    "id": "EM-DECOR-004",
    "price": 799,
    "stock": 10,
    "packs": []
  },
  "Tibetan Door Curtain – White & Royal Blue": {
    "id": "EM-DECOR-005",
    "price": 799,
    "stock": 10,
    "packs": []
  },
  "Tibetan Door Curtain – Turquoise & White": {
    "id": "EM-DECOR-006",
    "price": 799,
    "stock": 10,
    "packs": []
  },
  "Tibetan Door Curtain – Orange & White": {
    "id": "EM-DECOR-007",
    "price": 799,
    "stock": 10,
    "packs": []
  },
  "Tibetan Door Curtain – Mustard & Maroon": {
    "id": "EM-DECOR-008",
    "price": 899,
    "stock": 10,
    "packs": []
  },
  "Tibetan Meditation Mattress (Den) with Carry Bag": {
    "id": "EM-TRAD-002",
    "price": 349,
    "stock": 10,
    "packs": []
  },
  "Tibetan Lama Bag (Monk Bag) – Yellow, Precious Parasol": {
    "id": "EM-BAG-001",
    "price": 599,
    "stock": 10,
    "packs": []
  },
  "Tibetan Lama Bag (Monk Bag) – Maroon, Double Vajra": {
    "id": "EM-BAG-002",
    "price": 599,
    "stock": 10,
    "packs": []
  },
  "Tibetan Double Vajra Tote Bag – Black": {
    "id": "EM-BAG-003",
    "price": 599,
    "stock": 10,
    "packs": []
  },
  "Tibet Yak Embroidered Tote Bag – Green": {
    "id": "EM-BAG-004",
    "price": 599,
    "stock": 10,
    "packs": []
  },
  "Bifold Wallet": {
    "id": "EM-BAG-005",
    "price": 850,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Compact Wallet": {
    "id": "EM-BAG-006",
    "price": 1100,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Pocket Wallet": {
    "id": "EM-BAG-007",
    "price": 1000,
    "stock": 5,
    "packs": [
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
        "label": "Design 9",
        "quantity": 1,
        "price": 1000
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
    ]
  },
  "Long Wallet": {
    "id": "EM-BAG-008",
    "price": 1900,
    "stock": 5,
    "packs": [
      {
        "label": "Brown",
        "quantity": 1,
        "price": 1900
      },
      {
        "label": "Gold",
        "quantity": 1,
        "price": 1900
      }
    ]
  },
  "Hybrid Canvas Tote-Pack": {
    "id": "EM-BAG-009",
    "price": 2800,
    "stock": 5,
    "packs": [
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
        "label": "Maroon",
        "quantity": 1,
        "price": 2800
      },
      {
        "label": "Blue",
        "quantity": 1,
        "price": 2800
      }
    ]
  },
  "Zip Purse": {
    "id": "EM-BAG-010",
    "price": 1600,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Two Sided Purse": {
    "id": "EM-BAG-011",
    "price": 2200,
    "stock": 5,
    "packs": [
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
        "label": "Design 7",
        "quantity": 1,
        "price": 2200
      },
      {
        "label": "Design 9",
        "quantity": 1,
        "price": 2200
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
    ]
  },
  "Nor Wallet": {
    "id": "EM-BAG-012",
    "price": 1250,
    "stock": 5,
    "packs": [
      {
        "label": "Black",
        "quantity": 1,
        "price": 1250
      },
      {
        "label": "Brown",
        "quantity": 1,
        "price": 1250
      }
    ]
  },
  "Printed Hobo Bag": {
    "id": "EM-BAG-013",
    "price": 4300,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Mini Top Handle Bag": {
    "id": "EM-BAG-014",
    "price": 2800,
    "stock": 5,
    "packs": [
      {
        "label": "Crimson",
        "quantity": 1,
        "price": 2800
      }
    ]
  },
  "Spacious Sling Bag": {
    "id": "EM-BAG-015",
    "price": 1700,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Kota Tote": {
    "id": "EM-BAG-016",
    "price": 1450,
    "stock": 5,
    "packs": [
      {
        "label": "Black",
        "quantity": 1,
        "price": 1450
      },
      {
        "label": "Tan",
        "quantity": 1,
        "price": 1450
      }
    ]
  },
  "Dual Sling Bag": {
    "id": "EM-BAG-017",
    "price": 2200,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Gochen Shoulder Bag": {
    "id": "EM-BAG-018",
    "price": 3300,
    "stock": 5,
    "packs": [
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
        "label": "Blue",
        "quantity": 1,
        "price": 3300
      }
    ]
  },
  "Mini Moon Bag": {
    "id": "EM-BAG-019",
    "price": 1300,
    "stock": 5,
    "packs": [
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
        "label": "Navy",
        "quantity": 1,
        "price": 1300
      }
    ]
  },
  "Embossed Tote Bag": {
    "id": "EM-BAG-020",
    "price": 3700,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Ultimate Backpack": {
    "id": "EM-BAG-021",
    "price": 3300,
    "stock": 5,
    "packs": [
      {
        "label": "Beige",
        "quantity": 1,
        "price": 3300
      },
      {
        "label": "Brown",
        "quantity": 1,
        "price": 3300
      }
    ]
  },
  "Muse Hobo Bag": {
    "id": "EM-BAG-022",
    "price": 4600,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Traverse Bag": {
    "id": "EM-BAG-023",
    "price": 3000,
    "stock": 5,
    "packs": [
      {
        "label": "Black",
        "quantity": 1,
        "price": 3000
      },
      {
        "label": "Beige",
        "quantity": 1,
        "price": 3000
      }
    ]
  },
  "Mini Compact Backpack": {
    "id": "EM-BAG-024",
    "price": 1700,
    "stock": 5,
    "packs": [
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
      }
    ]
  },
  "Compact Backpack": {
    "id": "EM-BAG-025",
    "price": 2200,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Laptop Backpack": {
    "id": "EM-BAG-026",
    "price": 3100,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Mini Bag": {
    "id": "EM-BAG-027",
    "price": 3100,
    "stock": 5,
    "packs": [
      {
        "label": "Light Brown",
        "quantity": 1,
        "price": 3100
      }
    ]
  },
  "Messenger Bag": {
    "id": "EM-BAG-028",
    "price": 3300,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Atlas Card Holder": {
    "id": "EM-BAG-029",
    "price": 950,
    "stock": 5,
    "packs": [
      {
        "label": "Black",
        "quantity": 1,
        "price": 950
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
        "label": "Green",
        "quantity": 1,
        "price": 950
      }
    ]
  },
  "Laptop Briefcase 13.5 inch": {
    "id": "EM-BAG-030",
    "price": 2300,
    "stock": 5,
    "packs": [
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
        "label": "Taupe",
        "quantity": 1,
        "price": 2300
      }
    ]
  },
  "Fanny Pack": {
    "id": "EM-BAG-031",
    "price": 1200,
    "stock": 5,
    "packs": [
      {
        "label": "Black",
        "quantity": 1,
        "price": 1200
      }
    ]
  },
  "Grace Shoulder Bag": {
    "id": "EM-BAG-032",
    "price": 3600,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Aria Hobo Bag": {
    "id": "EM-BAG-033",
    "price": 3100,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Suede Hobo Bag": {
    "id": "EM-BAG-034",
    "price": 3100,
    "stock": 5,
    "packs": [
      {
        "label": "White",
        "quantity": 1,
        "price": 3100
      },
      {
        "label": "Beige",
        "quantity": 1,
        "price": 3100
      }
    ]
  },
  "Travel Purse": {
    "id": "EM-BAG-035",
    "price": 2100,
    "stock": 5,
    "packs": [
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
        "label": "Mocha Heritage",
        "quantity": 1,
        "price": 2100
      }
    ]
  },
  "Cloudstone Tote": {
    "id": "EM-BAG-036",
    "price": 4300,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Rolltop Backpack": {
    "id": "EM-BAG-037",
    "price": 2900,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Utility Duffle Bag": {
    "id": "EM-BAG-038",
    "price": 2400,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Crescent Shoulder Bag": {
    "id": "EM-BAG-039",
    "price": 1800,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Classic Satchel": {
    "id": "EM-BAG-040",
    "price": 3100,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Luxe Tote": {
    "id": "EM-BAG-041",
    "price": 4300,
    "stock": 5,
    "packs": [
      {
        "label": "Dark Blue",
        "quantity": 1,
        "price": 4300
      },
      {
        "label": "Burgundy",
        "quantity": 1,
        "price": 4300
      }
    ]
  },
  "Moon Bag": {
    "id": "EM-BAG-042",
    "price": 1200,
    "stock": 5,
    "packs": [
      {
        "label": "Mustard",
        "quantity": 1,
        "price": 1200
      }
    ]
  },
  "Everyday Tote": {
    "id": "EM-BAG-043",
    "price": 1500,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Suede Tote Bag": {
    "id": "EM-BAG-044",
    "price": 2180,
    "stock": 5,
    "packs": [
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
    ]
  },
  "Metro Tote": {
    "id": "EM-BAG-045",
    "price": 2800,
    "stock": 5,
    "packs": [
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
    ]
  }
};

// Old names that may still be saved in customers' carts
const ALIASES = {
  "Himalayan Aroma Incense": "Himalayan Aroma 10 Inch"
};

const ALLOWED_ORIGINS = [
  "https://www.everstmart.in",
  "https://everstmart.in"
];

class ClientError extends Error {}

function bad(message) {
  return new ClientError(message);
}

function cleanText(value, max) {
  return String(value == null ? "" : value)
    .replace(/[\u0000-\u001f]/g, " ")
    .trim()
    .slice(0, max);
}

function priceCart(items) {
  if (!Array.isArray(items) || items.length === 0 || items.length > 30) {
    throw bad("Your cart is empty or invalid. Please refresh the page and try again.");
  }

  let total = 0;
  const piecesByProduct = {};
  const lines = [];

  for (const raw of items) {
    const name = cleanText(raw && raw.name, 120);
    const product = CATALOG[ALIASES[name] || name];

    if (!product) {
      throw bad(
        "\"" + name + "\" is no longer available. Please remove it from your cart and add it again."
      );
    }

    const quantity = Number(raw.quantity);

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 100) {
      throw bad("Invalid quantity for " + (ALIASES[name] || name) + ".");
    }

    let pack = null;
    const requestedPack = cleanText(raw.pack, 60);

    if (product.packs.length === 0) {
      pack = { label: null, quantity: 1, price: product.price };
    } else if (requestedPack && requestedPack !== "single") {
      pack = product.packs.find(function (p) {
        return p.label === requestedPack;
      });
    } else {
      pack = product.packs.find(function (p) {
        return p.quantity === 1;
      });
    }

    if (!pack) {
      throw bad(
        "Pack option not available for " + (ALIASES[name] || name) +
        ". Please remove it from your cart and add it again."
      );
    }

    piecesByProduct[product.id] =
      (piecesByProduct[product.id] || 0) + pack.quantity * quantity;

    if (piecesByProduct[product.id] > product.stock) {
      throw bad("Only " + product.stock + " available for " + (ALIASES[name] || name) + ".");
    }

    total += pack.price * quantity;

    lines.push(
      (ALIASES[name] || name) +
      (pack.label ? " (" + pack.label + ")" : "") +
      " x" + quantity
    );
  }

  return { total: total, lines: lines };
}

function checkCustomer(customer) {
  const c = customer || {};

  const name = cleanText(c.name, 100);
  const phone = cleanText(c.phone, 15);
  const address = cleanText(c.address, 250);
  const pin = cleanText(c.pin, 6);

  if (!name) throw bad("Please enter your full name.");
  if (!/^[6-9]\d{9}$/.test(phone)) throw bad("Please enter a valid 10-digit Indian mobile number.");
  if (!address) throw bad("Please enter your delivery address.");
  if (!/^[1-9][0-9]{5}$/.test(pin)) throw bad("Please enter a valid 6-digit Indian PIN code.");

  return { name: name, phone: phone, address: address, pin: pin };
}

export default async function handler(req, res) {

  const origin = req.headers.origin;

  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }

  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = req.body || {};

    const {
      action,
      amount,
      items,
      customer,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = body;

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return res.status(500).json({
        error: "Razorpay keys are not configured"
      });
    }

    // CREATE RAZORPAY ORDER
    if (action === "create") {

      // The server works out the price itself from the item list.
      const priced = priceCart(items);
      const buyer = checkCustomer(customer);

      // If the page showed a different total, the prices have changed
      // (or someone edited the page). Never charge a different amount silently.
      if (Number(amount) !== priced.total) {
        return res.status(409).json({
          error: "Prices have been updated. Please refresh the page and try again."
        });
      }

      const auth = Buffer.from(keyId + ":" + keySecret).toString("base64");

      // These notes are saved with the order and are visible in the
      // Razorpay Dashboard, so every paid order has the delivery details.
      const notes = {
        customer_name: buyer.name,
        phone: buyer.phone,
        address: buyer.address,
        pin: buyer.pin,
        items: priced.lines.join(", ").slice(0, 250)
      };

      const response = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          "Authorization": "Basic " + auth,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          amount: Math.round(priced.total * 100),
          currency: "INR",
          receipt: "EM-" + Date.now(),
          notes: notes
        })
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("Razorpay order error", data);
        return res.status(response.status).json(data);
      }

      console.log("ORDER CREATED", data.id, priced.total, JSON.stringify(notes));

      return res.status(200).json({
        key_id: keyId,
        order_id: data.id,
        amount: data.amount,
        currency: data.currency
      });
    }

    // VERIFY PAYMENT
    if (action === "verify") {
      if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        return res.status(400).json({
          error: "Missing payment details"
        });
      }

      const generatedSignature = crypto
        .createHmac("sha256", keySecret)
        .update(razorpay_order_id + "|" + razorpay_payment_id)
        .digest("hex");

      const a = Buffer.from(generatedSignature);
      const b = Buffer.from(String(razorpay_signature));

      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
        return res.status(400).json({
          success: false,
          error: "Payment verification failed"
        });
      }

      console.log("PAYMENT VERIFIED", razorpay_order_id, razorpay_payment_id);

      return res.status(200).json({
        success: true,
        payment_id: razorpay_payment_id,
        order_id: razorpay_order_id
      });
    }

    return res.status(400).json({
      error: "Invalid action"
    });

  } catch (error) {

    if (error instanceof ClientError) {
      return res.status(400).json({ error: error.message });
    }

    console.error(error);

    return res.status(500).json({
      error: "Server error"
    });
  }
}
