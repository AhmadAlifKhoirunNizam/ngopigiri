// Dataset 32 Kafe Aktif Bojonegoro (Hasil Web Scraping Google Maps & Anotasi Kelompok)
const CAFES_DATA = [
  {
    "id": 1,
    "nama": "TOMORO COFFEE - Bojonegoro",
    "rating": 4.7,
    "ulasan": 1104,
    "lat": -7.1523864,
    "lon": 111.8818155,
    "link_gmaps": "https://www.google.com/maps/place/TOMORO+COFFEE+-+Bojonegoro/data=!4m7!3m6!1s0x2e77816d03fd5f55:0x397d0d0d0d1faaa1!8m2!3d-7.1523864!4d111.8818155!16s%2Fg%2F11y9s24341!19sChIJVV_9A22Bdy4RoaofDQ0NfTk?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "ac",
      "colokan",
      "wifi",
      "indoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 2.21
  },
  {
    "id": 2,
    "nama": "Season coffee",
    "rating": 4.8,
    "ulasan": 537,
    "lat": -7.16351,
    "lon": 111.8860279,
    "link_gmaps": "https://www.google.com/maps/place/Season+coffee/data=!4m7!3m6!1s0x2e778100ea18286d:0xf5283eef257da787!8m2!3d-7.16351!4d111.8860279!16s%2Fg%2F11w_w8_8d5!19sChIJbSgY6gCBdy4Rh6d9Je8-KPU?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "ac",
      "colokan",
      "wifi",
      "indoor",
      "outdoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 1.02
  },
  {
    "id": 3,
    "nama": "Enqu Coffee & Roastery",
    "rating": 4.8,
    "ulasan": 287,
    "lat": -7.1561819,
    "lon": 111.8803304,
    "link_gmaps": "https://www.google.com/maps/place/Enqu+Coffee+%26+Roastery/data=!4m7!3m6!1s0x2e7781d18a86394b:0xdf1bc938cc70942a!8m2!3d-7.1561819!4d111.8803304!16s%2Fg%2F11y6kswf0n!19sChIJSzmGitGBdy4RKpRwzDjJG98?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "ac",
      "colokan",
      "wifi",
      "indoor",
      "outdoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 2.02
  },
  {
    "id": 4,
    "nama": "fourstep coffee eatery",
    "rating": 4.5,
    "ulasan": 302,
    "lat": -7.1546441,
    "lon": 111.8808618,
    "link_gmaps": "https://www.google.com/maps/place/fourstep+coffee+eatery/data=!4m7!3m6!1s0x2e778118c46dd8cf:0x5c412bedbc088434!8m2!3d-7.1546441!4d111.8808618!16s%2Fg%2F11p9xmy15f!19sChIJz9htxBiBdy4RNIQIvO0rQVw?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "ac",
      "colokan",
      "wifi",
      "indoor",
      "outdoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 2.09
  },
  {
    "id": 5,
    "nama": "Golden Sand Coffee & Eatery",
    "rating": 4.8,
    "ulasan": 138,
    "lat": -7.1479317,
    "lon": 111.8746336,
    "link_gmaps": "https://www.google.com/maps/place/Golden+Sand+Coffee+%26+Eatery/data=!4m7!3m6!1s0x2e7783299a94dbe5:0xd63f5d74316ac8e5!8m2!3d-7.1479317!4d111.8746336!16s%2Fg%2F11w80phb75!19sChIJ5duUmimDdy4R5chqMXRdP9Y?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "ac",
      "wifi",
      "indoor",
      "outdoor"
    ],
    "jarak_unugiri": 3.11
  },
  {
    "id": 6,
    "nama": "Nineninenine Coffee",
    "rating": 4.9,
    "ulasan": 1086,
    "lat": -7.1579277,
    "lon": 111.9120222,
    "link_gmaps": "https://www.google.com/maps/place/Nineninenine+Coffee/data=!4m7!3m6!1s0x2e7781f25bdc3a75:0x22133006117f7692!8m2!3d-7.1579277!4d111.9120222!16s%2Fg%2F11v0n4l370!19sChIJdTrcW_KBdy4RknZ_EQYwEyI?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_murah",
    "fasilitas": [
      "ac",
      "colokan",
      "wifi",
      "indoor",
      "outdoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 2.29
  },
  {
    "id": 7,
    "nama": "Mugi Coffee",
    "rating": 4.7,
    "ulasan": 91,
    "lat": -7.1528399,
    "lon": 111.8745261,
    "link_gmaps": "https://www.google.com/maps/place/Mugi+Coffee/data=!4m7!3m6!1s0x2e7781ca02d8d757:0xc9cc9f12c822865!8m2!3d-7.1528399!4d111.8745261!16s%2Fg%2F11njvtj_xb!19sChIJV9fYAsqBdy4RZSiCLPHJnAw?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "ac",
      "colokan",
      "wifi",
      "indoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 2.74
  },
  {
    "id": 8,
    "nama": "Naked Uncle Cafe & Eatery",
    "rating": 4.6,
    "ulasan": 263,
    "lat": -7.1532953,
    "lon": 111.8841406,
    "link_gmaps": "https://www.google.com/maps/place/Naked+Uncle+Cafe+%26+Eatery/data=!4m7!3m6!1s0x2e77814d633ed755:0xf96adf6a222046c6!8m2!3d-7.1532953!4d111.8841406!16s%2Fg%2F11vwrqwkjb!19sChIJVdc-Y02Bdy4RxkYgImrfavk?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "ac",
      "colokan",
      "wifi",
      "indoor",
      "outdoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 1.98
  },
  {
    "id": 9,
    "nama": "D'Konco Garden Coffee & Eatery",
    "rating": 4.5,
    "ulasan": 326,
    "lat": -7.1574739,
    "lon": 111.9163949,
    "link_gmaps": "https://www.google.com/maps/place/D%27Konco+Garden+Coffee+%26+Eatery/data=!4m7!3m6!1s0x2e7781f6a857359d:0xc43fc538c69c0b99!8m2!3d-7.1574739!4d111.9163949!16s%2Fg%2F11vjgzsgws!19sChIJnTVXqPaBdy4RmQucxjjFP8Q?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "ac",
      "wifi",
      "indoor",
      "outdoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 2.74
  },
  {
    "id": 10,
    "nama": "Selasar coffeeshop bojonegoro",
    "rating": 4.6,
    "ulasan": 599,
    "lat": -7.1610928,
    "lon": 111.8819037,
    "link_gmaps": "https://www.google.com/maps/place/Selasar+coffeeshop+bojonegoro/data=!4m7!3m6!1s0x2e77813e166f0ed7:0xbf24ea47a0eb5518!8m2!3d-7.1610928!4d111.8819037!16s%2Fg%2F11h2h8psnm!19sChIJ1w5vFj6Bdy4RGFXroEfqJL8?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_murah",
    "fasilitas": [
      "colokan",
      "wifi",
      "indoor",
      "outdoor"
    ],
    "jarak_unugiri": 1.55
  },
  {
    "id": 11,
    "nama": "NOOK | Cafe and Eatery",
    "rating": 4.4,
    "ulasan": 218,
    "lat": -7.1549923,
    "lon": 111.8893077,
    "link_gmaps": "https://www.google.com/maps/place/NOOK+%7C+Cafe+and+Eatery/data=!4m7!3m6!1s0x2e77819008967381:0x8b42cf6fb5c63085!8m2!3d-7.1549923!4d111.8893077!16s%2Fg%2F11shxs8knt!19sChIJgXOWCJCBdy4RhTDGtW_PQos?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "wifi",
      "semi_outdoor",
      "outdoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 1.56
  },
  {
    "id": 12,
    "nama": "Raffa Cafe",
    "rating": 4.5,
    "ulasan": 764,
    "lat": -7.149219,
    "lon": 111.8994209,
    "link_gmaps": "https://www.google.com/maps/place/Raffa+Cafe/data=!4m7!3m6!1s0x2e7781b271437eab:0x2cce84d0ca370955!8m2!3d-7.149219!4d111.8994209!16s%2Fg%2F11g1gq5vqm!19sChIJq35DcbKBdy4RVQk3ytCEziw?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "wifi",
      "colokan",
      "indoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 2.19
  },
  {
    "id": 13,
    "nama": "PIONIR COFFEE GARAGE",
    "rating": 4.5,
    "ulasan": 121,
    "lat": -7.1574428,
    "lon": 111.8891232,
    "link_gmaps": "https://www.google.com/maps/place/PIONIR+COFFEE+GARAGE/data=!4m7!3m6!1s0x2e77814e7edbd7db:0x497f6d4436b9160!8m2!3d-7.1574428!4d111.8891232!16s%2Fg%2F11ny1y81sf!19sChIJ29fbfk6Bdy4RYJFrQ9T2lwQ?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_murah",
    "fasilitas": [
      "ac",
      "colokan",
      "wifi",
      "indoor",
      "outdoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 1.31
  },
  {
    "id": 14,
    "nama": "aruna coffee house",
    "rating": 4.7,
    "ulasan": 142,
    "lat": -7.1455226,
    "lon": 111.8922219,
    "link_gmaps": "https://www.google.com/maps/place/aruna+coffee+house/data=!4m7!3m6!1s0x2e778133e2cc8cd3:0x19a684f7d8d9faa7!8m2!3d-7.1455226!4d111.8922219!16s%2Fg%2F11hvgwbprs!19sChIJ04zM4jOBdy4Rp_rZ2PeEphk?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "ac",
      "colokan",
      "wifi",
      "semi_outdoor",
      "indoor",
      "outdoor"
    ],
    "jarak_unugiri": 2.53
  },
  {
    "id": 15,
    "nama": "Love Garden, Bojonegoro",
    "rating": 4.6,
    "ulasan": 578,
    "lat": -7.1535956,
    "lon": 111.8976138,
    "link_gmaps": "https://www.google.com/maps/place/Love+Garden,+Bojonegoro/data=!4m7!3m6!1s0x2e7781d34af97e23:0xedfe2e04ba576d69!8m2!3d-7.1535956!4d111.8976138!16s%2Fg%2F11s69j1twy!19sChIJI375StOBdy4RaW1XugQu_u0?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "wifi",
      "semi_outdoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 1.67
  },
  {
    "id": 16,
    "nama": "New Garasi Cafe & Bistro",
    "rating": 4.3,
    "ulasan": 788,
    "lat": -7.1444782,
    "lon": 111.9056134,
    "link_gmaps": "https://www.google.com/maps/place/New+Garasi+Cafe+%26+Bistro/data=!4m7!3m6!1s0x2e7783d4b8dbc921:0xf8a81cedd89cd400!8m2!3d-7.1444782!4d111.9056134!16s%2Fg%2F11bwfm8t5p!19sChIJIcnbuNSDdy4RANSc2O0cqPg?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "semi_outdoor",
      "indoor",
      "outdoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 2.93
  },
  {
    "id": 17,
    "nama": "SKY POOL & CAFE",
    "rating": 4.6,
    "ulasan": 77,
    "lat": -7.1487435,
    "lon": 111.8766428,
    "link_gmaps": "https://www.google.com/maps/place/SKY+POOL+%26+CAFE/data=!4m7!3m6!1s0x2e7783006bb0fc79:0x4e64817470cee0d3!8m2!3d-7.1487435!4d111.8766428!16s%2Fg%2F11w39yph29!19sChIJefywawCDdy4R0-DOcHSBZE4?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "ac",
      "wifi",
      "indoor",
      "outdoor"
    ],
    "jarak_unugiri": 2.89
  },
  {
    "id": 18,
    "nama": "Eliseo Coffee and Mixtail",
    "rating": 4.5,
    "ulasan": 310,
    "lat": -7.1488151,
    "lon": 111.89406,
    "link_gmaps": "https://www.google.com/maps/place/Eliseo+Coffee+and+Mixtail/data=!4m7!3m6!1s0x2e77830a9debbf7b:0x52659353060ee7b5!8m2!3d-7.1488151!4d111.89406!16s%2Fg%2F11kpf1pqbj!19sChIJe7_rnQqDdy4RtecOBlOTZVI?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "ac",
      "colokan",
      "wifi",
      "indoor",
      "outdoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 2.16
  },
  {
    "id": 19,
    "nama": "Niskala Coffee & Dining",
    "rating": 4.5,
    "ulasan": 224,
    "lat": -7.1476834,
    "lon": 111.8992326,
    "link_gmaps": "https://www.google.com/maps/place/Niskala+Coffee+%26+Dining/data=!4m7!3m6!1s0x2e77830e4d6d758f:0xa6ffac83b1a91b88!8m2!3d-7.1476834!4d111.8992326!16s%2Fg%2F11kq435txg!19sChIJj3VtTQ6Ddy4RiBupsYOs_6Y?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "ac",
      "colokan",
      "wifi",
      "indoor",
      "outdoor"
    ],
    "jarak_unugiri": 2.35
  },
  {
    "id": 20,
    "nama": "Deulleuda Coffee",
    "rating": 4.9,
    "ulasan": 163,
    "lat": -7.154021,
    "lon": 111.8818287,
    "link_gmaps": "https://www.google.com/maps/place/Deulleuda+Coffee/data=!4m7!3m6!1s0x2e7765b36cbbbef1:0x85073db3d1a5acc8!8m2!3d-7.154021!4d111.8818287!16s%2Fg%2F11sr8wwvfj!19sChIJ8b67bLNldy4RyKyl0bM9B4U?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "wifi",
      "indoor",
      "outdoor"
    ],
    "jarak_unugiri": 2.07
  },
  {
    "id": 21,
    "nama": "Arcana Coffee & Eatery",
    "rating": 4.6,
    "ulasan": 156,
    "lat": -7.1879036,
    "lon": 111.8742869,
    "link_gmaps": "https://www.google.com/maps/place/Arcana+Coffee+%26+Eatery/data=!4m7!3m6!1s0x2e778136b51d7575:0xc9ea3477d273db33!8m2!3d-7.1879036!4d111.8742869!16s%2Fg%2F11ryzg55zl!19sChIJdXUdtTaBdy4RM9tz0nc06sk?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "ac",
      "wifi",
      "indoor",
      "outdoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 3.09
  },
  {
    "id": 22,
    "nama": "Coco comel",
    "rating": 4.3,
    "ulasan": 437,
    "lat": -7.1567801,
    "lon": 111.8870051,
    "link_gmaps": "https://www.google.com/maps/place/Coco+comel/data=!4m7!3m6!1s0x2e7781dcd5340b93:0x194226820b87a429!8m2!3d-7.1567801!4d111.8870051!16s%2Fg%2F11hqyc7jrd!19sChIJkws01dyBdy4RKaSHC4ImQhk?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "ac",
      "colokan",
      "wifi",
      "indoor",
      "outdoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 1.49
  },
  {
    "id": 23,
    "nama": "Khafeelogy - Homie Cafe",
    "rating": 4.7,
    "ulasan": 225,
    "lat": -7.150764,
    "lon": 111.8931052,
    "link_gmaps": "https://www.google.com/maps/place/Khafeelogy+-+Homie+Cafe/data=!4m7!3m6!1s0x2e778115d1cf1ab5:0x53e4a0a3a7e91c22!8m2!3d-7.150764!4d111.8931052!16s%2Fg%2F11w_c25956!19sChIJtRrP0RWBdy4RIhzpp6Og5FM?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "ac",
      "colokan",
      "wifi",
      "indoor",
      "outdoor"
    ],
    "jarak_unugiri": 1.94
  },
  {
    "id": 24,
    "nama": "Rumi Coffee",
    "rating": 4.5,
    "ulasan": 91,
    "lat": -7.1590976,
    "lon": 111.8831636,
    "link_gmaps": "https://www.google.com/maps/place/Rumi+Coffee/data=!4m7!3m6!1s0x2e77810077b0d899:0x43803123ef6918d1!8m2!3d-7.1590976!4d111.8831636!16s%2Fg%2F11x78hrx5b!19sChIJmdiwdwCBdy4R0Rhp7yMxgEM?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_murah",
    "fasilitas": [
      "ac",
      "wifi",
      "indoor",
      "outdoor"
    ],
    "jarak_unugiri": 1.57
  },
  {
    "id": 25,
    "nama": "Singapore Restaurant & Coffee Shop",
    "rating": 4.6,
    "ulasan": 1673,
    "lat": -7.1655709,
    "lon": 111.8890197,
    "link_gmaps": "https://www.google.com/maps/place/Singapore+Restaurant+%26+Coffee+Shop/data=!4m7!3m6!1s0x2e778196e7805d01:0x5e1060a72910c2b4!8m2!3d-7.1655709!4d111.8890197!16s%2Fg%2F1hm6ktwm5!19sChIJAV2A55aBdy4RtMIQKadgEF4?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_mahal",
    "fasilitas": [
      "ac",
      "wifi",
      "indoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 0.62
  },
  {
    "id": 26,
    "nama": "Kedai Coffee Kds",
    "rating": 4.3,
    "ulasan": 1289,
    "lat": -7.1631432,
    "lon": 111.8971677,
    "link_gmaps": "https://www.google.com/maps/place/Kedai+Coffee+Kds/data=!4m7!3m6!1s0x2e77819bdd5f1ea9:0xf63c2d249c7e56a7!8m2!3d-7.1631432!4d111.8971677!16s%2Fg%2F11clvx26q0!19sChIJqR5f3ZuBdy4Rp1Z-nCQtPPY?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_murah",
    "fasilitas": [
      "ac",
      "wifi",
      "indoor",
      "outdoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 0.66
  },
  {
    "id": 27,
    "nama": "Cangkir Coffee",
    "rating": 4.4,
    "ulasan": 643,
    "lat": -7.1625036,
    "lon": 111.8909827,
    "link_gmaps": "https://www.google.com/maps/place/Cangkir+Coffee/data=!4m7!3m6!1s0x2e778190eda50927:0xa340a41d416431c4!8m2!3d-7.1625036!4d111.8909827!16s%2Fg%2F11c5sf7rdc!19sChIJJwml7ZCBdy4RxDFkQR2kQKM?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_murah",
    "fasilitas": [
      "colokan",
      "wifi",
      "indoor",
      "outdoor"
    ],
    "jarak_unugiri": 0.72
  },
  {
    "id": 28,
    "nama": "Senja coffee shop",
    "rating": 4.6,
    "ulasan": 68,
    "lat": -7.1665037,
    "lon": 111.8792229,
    "link_gmaps": "https://www.google.com/maps/place/Senja+coffee+shop/data=!4m7!3m6!1s0x2e7781b4e3727c13:0x1c372a68f5ad7118!8m2!3d-7.1665037!4d111.8792229!16s%2Fg%2F11qfn9xsqq!19sChIJE3xy47SBdy4RGHGt9WgqNxw?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_murah",
    "fasilitas": [
      "ac",
      "colokan",
      "wifi",
      "indoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 1.64
  },
  {
    "id": 29,
    "nama": "KERIS (KEDAI INSPIRASI)",
    "rating": 4.8,
    "ulasan": 75,
    "lat": -7.1706619,
    "lon": 111.8972562,
    "link_gmaps": "https://www.google.com/maps/place/KERIS+%28KEDAI+INSPIRASI%29/data=!4m7!3m6!1s0x2e7781c74e81d07f:0x32d8668874a72a32!8m2!3d-7.1706619!4d111.8972562!16s%2Fg%2F11rr3mp74z!19sChIJf9CBTseBdy4RMiqndIhm2DI?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_murah",
    "fasilitas": [
      "colokan",
      "wifi",
      "semi_outdoor"
    ],
    "jarak_unugiri": 0.45
  },
  {
    "id": 30,
    "nama": "Kliwon Cafe",
    "rating": 4.4,
    "ulasan": 43,
    "lat": -7.1523847,
    "lon": 111.8965147,
    "link_gmaps": "https://www.google.com/maps/place/Kliwon+Cafe/data=!4m7!3m6!1s0x2e77811b2383cc59:0x833fe52bb4f5e5f3!8m2!3d-7.1523847!4d111.8965147!16s%2Fg%2F11t_q7b10p!19sChIJWcyDIxuBdy4R8-X1tCvlP4M?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_murah",
    "fasilitas": [
      "colokan",
      "wifi",
      "indoor",
      "outdoor"
    ],
    "jarak_unugiri": 1.78
  },
  {
    "id": 31,
    "nama": "JK Coffee",
    "rating": 4.7,
    "ulasan": 18,
    "lat": -7.1561134,
    "lon": 111.9006191,
    "link_gmaps": "https://www.google.com/maps/place/JK+Coffee/data=!4m7!3m6!1s0x2e77818e34330e0d:0xb3ed56366be5f9b6!8m2!3d-7.1561134!4d111.9006191!16s%2Fg%2F11smmj5m7z!19sChIJDQ4zNI6Bdy4RtvnlazZW7bM?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_murah",
    "fasilitas": [
      "wifi",
      "indoor"
    ],
    "jarak_unugiri": 1.53
  },
  {
    "id": 32,
    "nama": "Noona Cafe and Eatery",
    "rating": 4.5,
    "ulasan": 79,
    "lat": -7.1442309,
    "lon": 111.8926558,
    "link_gmaps": "https://www.google.com/maps/place/Noona+Cafe+and+Eatery/data=!4m7!3m6!1s0x2e7783bc7e1136cf:0xa3d49b5cba3855ab!8m2!3d-7.1442309!4d111.8926558!16s%2Fg%2F11h249r7_z!19sChIJzzYRfryDdy4Rq1U4ulyb1KM?authuser=0&hl=id&g_ep=EgoyMDI2MTExMC4wIJJjKgBIAVAD&rclk=1",
    "kategori_harga": "harga_sedang",
    "fasilitas": [
      "ac",
      "colokan",
      "wifi",
      "indoor",
      "parkir_luas"
    ],
    "jarak_unugiri": 2.67
  }
];

const UNUGIRI_COORDS = { lat: -7.1682, lon: 111.8940 };
let currentOrigin = { ...UNUGIRI_COORDS, isCustomGps: false };

const WEIGHT_MODES = {
  balanced: { label: "Seimbang", cosine: 0.50, jarak: 0.30, rating: 0.20 },
  nearest: { label: "Terdekat", cosine: 0.25, jarak: 0.60, rating: 0.15 },
  facilities: { label: "Fasilitas", cosine: 0.75, jarak: 0.15, rating: 0.10 }
};

let activeWeightKey = "balanced";
let selectedCompareIds = [];
let lastScoredResults = [];

const LABEL_HARGA = {
  harga_murah: "Murah (< Rp15rb)",
  harga_sedang: "Sedang (15–30rb)",
  harga_mahal: "Mahal (> Rp30rb)"
};

const LABEL_FASILITAS = {
  wifi: "Wi-Fi",
  colokan: "Colokan",
  ac: "Ruang AC",
  indoor: "Indoor",
  outdoor: "Outdoor",
  semi_outdoor: "Semi-Outdoor",
  parkir_luas: "Parkir Luas"
};

// Inline Crisp Vector Icons (Zero Raw Emojis)
const ICONS = {
  pin: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  star: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  wallet: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>',
  spark: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  external: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>',
  scale: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/><path d="m15 9 6-6"/></svg>'
};

// Haversine Distance (identical to Python np.radians & R=6371.0)
function hitungJarakKm(lat1, lon1, lat2, lon2) {
  const R = 6371.0;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);
  const dPhi = toRad(lat2 - lat1);
  const dLambda = toRad(lon2 - lon1);
  const a =
    Math.sin(dPhi / 2) ** 2 +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(dLambda / 2) ** 2;
  const km = 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(km * 100) / 100;
}

// Binary Cosine Similarity (identical to sklearn CountVectorizer(binary=True))
function hitungCosineBinary(prefTokens, cafeTokens) {
  if (prefTokens.length === 0) return 1.0;
  const setPref = new Set(prefTokens);
  const setCafe = new Set(cafeTokens);
  let irisan = 0;
  setPref.forEach((t) => {
    if (setCafe.has(t)) irisan++;
  });
  const sim = irisan / Math.sqrt(setPref.size * setCafe.size);
  return Math.round(sim * 1000) / 1000;
}

function round3(num) {
  return Math.round(num * 1000) / 1000;
}

function showToast(message) {
  const el = document.getElementById("toast-msg");
  el.textContent = message;
  el.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    el.classList.add("hidden");
  }, 2400);
}

// Leaflet Map Management
let mapInstance = null;
let markersLayer = null;
let radiusCircle = null;
let originMarker = null;
let markerById = {};

function initMap() {
  if (typeof L === "undefined") return;
  const mapEl = document.getElementById("cafe-map");
  if (!mapEl) return;

  mapInstance = L.map("cafe-map", {
    center: [UNUGIRI_COORDS.lat, UNUGIRI_COORDS.lon],
    zoom: 14,
    zoomControl: false
  });

  L.control.zoom({ position: "bottomright" }).addTo(mapInstance);

  // Esri World Light Gray Canvas + Reference Labels (bebas API key & tampil bersih di file:// maupun HTTPS)
  L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ",
      maxZoom: 16
    }
  ).addTo(mapInstance);

  L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 16,
      pane: "overlayPane"
    }
  ).addTo(mapInstance);

  markersLayer = L.layerGroup().addTo(mapInstance);
}

function updateMap(cafes, maksJarak) {
  if (!mapInstance || !markersLayer) return;
  markersLayer.clearLayers();
  markerById = {};

  if (radiusCircle) mapInstance.removeLayer(radiusCircle);
  if (originMarker) mapInstance.removeLayer(originMarker);

  const originLatLng = [currentOrigin.lat, currentOrigin.lon];

  radiusCircle = L.circle(originLatLng, {
    radius: maksJarak * 1000,
    color: "#0f766e",
    weight: 1.5,
    dashArray: "5, 6",
    fillColor: "#0f766e",
    fillOpacity: 0.05
  }).addTo(mapInstance);

  const originIcon = L.divIcon({
    className: "",
    html: '<div class="unugiri-marker" title="Titik Awal"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg></div>',
    iconSize: [28, 28],
    iconAnchor: [14, 14]
  });

  originMarker = L.marker(originLatLng, { icon: originIcon })
    .bindPopup(`<strong>${currentOrigin.isCustomGps ? "Lokasi GPS Anda" : "Kampus UNUGIRI Bojonegoro"}</strong><br><span style="font-size:12px;color:#52525b;">Titik pusat pengukuran jarak</span>`)
    .addTo(mapInstance);

  const bounds = L.latLngBounds([originLatLng]);

  cafes.forEach((cafe, idx) => {
    const rank = idx + 1;
    const pinIcon = L.divIcon({
      className: "",
      html: `<div class="cafe-pin ${rank === 1 ? "rank-1" : ""}" id="pin-${cafe.id}">${rank}</div>`,
      iconSize: [26, 26],
      iconAnchor: [13, 13]
    });

    const marker = L.marker([cafe.lat, cafe.lon], { icon: pinIcon })
      .bindPopup(`
        <div style="font-family:'Plus Jakarta Sans',sans-serif;min-width:185px;">
          <div style="font-weight:700;font-size:13px;color:#18181b;">#${rank} ${cafe.nama}</div>
          <div style="font-size:11.5px;color:#52525b;margin-top:3px;">
            Jarak: <strong>${cafe.jarakKm.toFixed(2)} km</strong> &middot; Rating: <strong>${cafe.rating.toFixed(1)}</strong>
          </div>
          <div style="font-size:11.5px;color:#9a3412;font-weight:700;margin-top:2px;">
            Skor Hybrid: ${cafe.skorHybrid.toFixed(3)}
          </div>
          <a href="${cafe.link_gmaps}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:6px;font-size:11.5px;font-weight:600;color:#9a3412;text-decoration:underline;">
            Buka Rute Google Maps &rarr;
          </a>
        </div>
      `)
      .addTo(markersLayer);

    marker.on("click", () => {
      const cardEl = document.getElementById(`cafe-card-${cafe.id}`);
      if (cardEl) {
        document.querySelectorAll(".cafe-card").forEach((c) => c.classList.remove("is-highlighted"));
        cardEl.classList.add("is-highlighted");
        cardEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    markerById[cafe.id] = marker;
    bounds.extend([cafe.lat, cafe.lon]);
  });

  if (cafes.length > 0) {
    mapInstance.fitBounds(bounds, { padding: [36, 36], maxZoom: 15 });
  } else {
    mapInstance.setView(originLatLng, 14);
  }
}

function getPreferences() {
  const keyword = document.getElementById("search-nama").value.trim().toLowerCase();
  const hargaEl = document.querySelector('input[name="harga"]:checked');
  const harga = hargaEl ? hargaEl.value : "semua";
  const fasEls = document.querySelectorAll('#fasilitas-group input[type="checkbox"]:checked');
  const fasilitas = Array.from(fasEls).map((el) => el.value);
  const maksJarak = parseFloat(document.getElementById("slider-jarak").value);
  const topN = parseInt(document.getElementById("slider-topn").value, 10);

  // Update mobile filter counter
  const activeFilterCount = (harga !== "semua" ? 1 : 0) + fasilitas.length + (keyword ? 1 : 0);
  document.getElementById("mobile-filter-count").textContent = activeFilterCount;

  return { keyword, harga, fasilitas, maksJarak, topN };
}

function scoreCafes(prefTokens, weights) {
  return CAFES_DATA.map((cafe) => {
    const jarakKm = currentOrigin.isCustomGps
      ? hitungJarakKm(currentOrigin.lat, currentOrigin.lon, cafe.lat, cafe.lon)
      : cafe.jarak_unugiri;

    const cafeTokens = [cafe.kategori_harga, ...cafe.fasilitas];
    const skorCosine = hitungCosineBinary(prefTokens, cafeTokens);
    const skorJarak = round3(1 / (jarakKm + 1));
    const skorRating = round3(cafe.rating / 5.0);

    const wCos = round3(weights.cosine * skorCosine);
    const wJar = round3(weights.jarak * skorJarak);
    const wRat = round3(weights.rating * skorRating);
    const skorHybrid = round3(
      weights.cosine * skorCosine + weights.jarak * skorJarak + weights.rating * skorRating
    );

    const matchedCount = prefTokens.filter((t) => cafeTokens.includes(t)).length;

    return {
      ...cafe,
      jarakKm,
      skorCosine,
      skorJarak,
      skorRating,
      wCos,
      wJar,
      wRat,
      skorHybrid,
      matchedCount,
      totalReq: prefTokens.length
    };
  });
}

function buildReasonText(cafe, minDistanceInList, maxRatingInList) {
  const parts = [];
  if (cafe.totalReq > 0 && cafe.matchedCount === cafe.totalReq) {
    parts.push("100% kriteria cocok");
  } else if (cafe.totalReq > 0 && cafe.matchedCount > 0) {
    parts.push(`${cafe.matchedCount}/${cafe.totalReq} kriteria cocok`);
  }

  if (cafe.jarakKm === minDistanceInList) {
    parts.push("Paling dekat dari titik awal");
  } else if (cafe.rating === maxRatingInList) {
    parts.push(`Rating tertinggi (${cafe.rating.toFixed(1)})`);
  } else if (cafe.jarakKm <= 1.0) {
    parts.push("Radius < 1 km dari kampus");
  }

  return parts.length > 0 ? parts.join(" · ") : "Rekomendasi seimbang skor hybrid";
}

function renderCardHTML(cafe, rank, prefSet, minDist, maxRat) {
  const reason = buildReasonText(cafe, minDist, maxRat);
  const isSelectedCompare = selectedCompareIds.includes(cafe.id);

  // Calculate percentage widths for stacked score bar (out of 1.0 max score)
  const pctCos = Math.min(100, (cafe.wCos * 100)).toFixed(1);
  const pctJar = Math.min(100, (cafe.wJar * 100)).toFixed(1);
  const pctRat = Math.min(100, (cafe.wRat * 100)).toFixed(1);

  const tagsHtml = cafe.fasilitas
    .map((f) => {
      const isMatch = prefSet.has(f);
      const label = LABEL_FASILITAS[f] || f;
      return `<span class="tag-pill ${isMatch ? "matched" : ""}">${label}</span>`;
    })
    .join("");

  return `
    <article class="cafe-card" id="cafe-card-${cafe.id}" data-cafe-id="${cafe.id}">
      <div class="cafe-card-head">
        <div class="cafe-title-group">
          <span class="rank-num ${rank === 1 ? "rank-1" : ""}">#${rank}</span>
          <div>
            <h3 class="cafe-name">${cafe.nama}</h3>
            <div class="reason-line">${ICONS.spark} <span>${reason}</span></div>
          </div>
        </div>
        <div class="hybrid-score-box">
          <span class="hybrid-score-label">Hybrid</span>
          <span class="hybrid-score-val mono">${cafe.skorHybrid.toFixed(3)}</span>
        </div>
      </div>

      <div class="cafe-metrics">
        <span class="metric-chip">${ICONS.pin} <strong class="mono">${cafe.jarakKm.toFixed(2)} km</strong></span>
        <span class="metric-chip">${ICONS.star} <strong class="mono">${cafe.rating.toFixed(1)}</strong> (${cafe.ulasan})</span>
        <span class="metric-chip">${ICONS.wallet} <strong>${LABEL_HARGA[cafe.kategori_harga] || cafe.kategori_harga}</strong></span>
      </div>

      <div class="breakdown-wrap" title="Kontribusi Skor: Cosine ${cafe.wCos.toFixed(3)} + Jarak ${cafe.wJar.toFixed(3)} + Rating ${cafe.wRat.toFixed(3)}">
        <div class="stacked-bar">
          <div class="bar-seg-cos" style="width:${pctCos}%"></div>
          <div class="bar-seg-jar" style="width:${pctJar}%"></div>
          <div class="bar-seg-rat" style="width:${pctRat}%"></div>
        </div>
        <div class="breakdown-caption mono">
          <span class="cap-item"><i class="dot dot-cosine"></i>Cosine (${Math.round(WEIGHT_MODES[activeWeightKey].cosine * 100)}%): ${cafe.skorCosine.toFixed(3)}</span>
          <span class="cap-item"><i class="dot dot-jarak"></i>Jarak (${Math.round(WEIGHT_MODES[activeWeightKey].jarak * 100)}%): ${cafe.skorJarak.toFixed(3)}</span>
          <span class="cap-item"><i class="dot dot-rating"></i>Rating (${Math.round(WEIGHT_MODES[activeWeightKey].rating * 100)}%): ${cafe.skorRating.toFixed(3)}</span>
        </div>
      </div>

      <div class="cafe-card-foot">
        <div class="tag-row">${tagsHtml}</div>
        <div class="card-cta-group">
          <button type="button" class="btn-compare-toggle ${isSelectedCompare ? "selected" : ""}" data-compare-id="${cafe.id}">
            ${ICONS.scale}
            <span>${isSelectedCompare ? "Dipilih" : "Bandingkan"}</span>
          </button>
          <a href="${cafe.link_gmaps}" target="_blank" rel="noopener noreferrer" class="btn-gmaps-link">
            <span>Maps</span>
            ${ICONS.external}
          </a>
        </div>
      </div>
    </article>
  `;
}

function renderRekomendasi() {
  const { keyword, harga, fasilitas, maksJarak, topN } = getPreferences();
  const weights = WEIGHT_MODES[activeWeightKey];

  // Update weight labels in UI
  const pCos = Math.round(weights.cosine * 100);
  const pJar = Math.round(weights.jarak * 100);
  const pRat = Math.round(weights.rating * 100);

  document.getElementById("th-cosine").textContent = `Cosine (${pCos}%)`;
  document.getElementById("th-jarak").textContent = `Jarak (${pJar}%)`;
  document.getElementById("th-rating").textContent = `Rating (${pRat}%)`;
  document.getElementById("modal-formula-display").innerHTML =
    `Skor Hybrid = (${weights.cosine.toFixed(2)} &times; Cosine) + (${weights.jarak.toFixed(2)} &times; Jarak) + (${weights.rating.toFixed(2)} &times; Rating)`;

  const prefTokens = [];
  if (harga && harga !== "semua") prefTokens.push(harga);
  fasilitas.forEach((f) => prefTokens.push(f));

  const allScored = scoreCafes(prefTokens, weights);

  const filtered = allScored
    .filter((item) => item.jarakKm <= maksJarak)
    .filter((item) => !keyword || item.nama.toLowerCase().includes(keyword))
    .filter((item) => prefTokens.length === 0 || item.skorCosine > 0)
    .sort((a, b) => b.skorHybrid - a.skorHybrid)
    .slice(0, topN);

  lastScoredResults = filtered;

  const headingEl = document.getElementById("results-heading");
  const subEl = document.getElementById("results-sub");
  document.getElementById("sheet-result-count").textContent = filtered.length;
  document.getElementById("map-origin-text").textContent = currentOrigin.isCustomGps
    ? `Lokasi GPS & Radius ${maksJarak.toFixed(1)} km`
    : `Kampus UNUGIRI & Radius ${maksJarak.toFixed(1)} km`;

  const cardsContainer = document.getElementById("view-cards");
  const tableBody = document.getElementById("table-body");
  const prefSet = new Set(prefTokens);

  // Smart Empty-State Fallback
  if (filtered.length === 0) {
    headingEl.textContent = "0 Kafe Ditemukan";
    subEl.textContent = `Tidak ada kecocokan dalam radius ≤ ${maksJarak.toFixed(1)} km`;

    const fallbackList = allScored
      .filter((item) => !keyword || item.nama.toLowerCase().includes(keyword))
      .filter((item) => prefTokens.length === 0 || item.skorCosine > 0)
      .sort((a, b) => a.jarakKm - b.jarakKm)
      .slice(0, 3);

    const minDist = fallbackList.length ? Math.min(...fallbackList.map((c) => c.jarakKm)) : 0;
    const maxRat = fallbackList.length ? Math.max(...fallbackList.map((c) => c.rating)) : 0;

    cardsContainer.innerHTML = `
      <div class="fallback-banner">
        <h3>Tidak ada kafe yang cocok dalam radius ${maksJarak.toFixed(1)} km</h3>
        <p>Sistem menemukan ${fallbackList.length} alternatif terdekat di luar batas jarak saat ini.</p>
        <button type="button" class="btn-expand-radius" id="btn-recover-radius">
          Perluas Radius ke 3.5 km
        </button>
      </div>
      ${fallbackList.map((cafe, i) => renderCardHTML(cafe, i + 1, prefSet, minDist, maxRat)).join("")}
    `;

    const recoverBtn = document.getElementById("btn-recover-radius");
    if (recoverBtn) {
      recoverBtn.addEventListener("click", () => {
        const slider = document.getElementById("slider-jarak");
        slider.value = 3.5;
        document.getElementById("val-jarak").textContent = "3.5 km";
        renderRekomendasi();
      });
    }

    tableBody.innerHTML = "";
    updateMap(fallbackList, maksJarak);
    bindCardInteractions();
    return;
  }

  headingEl.textContent = `Top ${filtered.length} Rekomendasi Kafe`;
  subEl.textContent = currentOrigin.isCustomGps
    ? `Radius ≤ ${maksJarak.toFixed(1)} km dari lokasi GPS Anda · Mode ${weights.label}`
    : `Radius ≤ ${maksJarak.toFixed(1)} km dari Kampus UNUGIRI · Mode ${weights.label}`;

  const minDist = Math.min(...filtered.map((c) => c.jarakKm));
  const maxRat = Math.max(...filtered.map((c) => c.rating));

  cardsContainer.innerHTML = filtered
    .map((cafe, idx) => renderCardHTML(cafe, idx + 1, prefSet, minDist, maxRat))
    .join("");

  tableBody.innerHTML = filtered
    .map(
      (cafe, idx) => `
      <tr>
        <td class="mono"><strong>#${idx + 1}</strong></td>
        <td><strong>${cafe.nama}</strong></td>
        <td>${cafe.kategori_harga}</td>
        <td class="num">${cafe.jarakKm.toFixed(2)} km</td>
        <td class="num">${cafe.rating.toFixed(1)}</td>
        <td class="num">${cafe.skorCosine.toFixed(3)}</td>
        <td class="num">${cafe.skorJarak.toFixed(3)}</td>
        <td class="num">${cafe.skorRating.toFixed(3)}</td>
        <td class="num score-cell-final">${cafe.skorHybrid.toFixed(3)}</td>
      </tr>
    `
    )
    .join("");

  updateMap(filtered, maksJarak);
  bindCardInteractions();
}

function bindCardInteractions() {
  // Sync hover with Map Pin
  document.querySelectorAll(".cafe-card").forEach((card) => {
    const id = parseInt(card.dataset.cafeId, 10);
    card.addEventListener("mouseenter", () => {
      const pinEl = document.getElementById(`pin-${id}`);
      if (pinEl) pinEl.classList.add("is-hovered");
    });
    card.addEventListener("mouseleave", () => {
      const pinEl = document.getElementById(`pin-${id}`);
      if (pinEl) pinEl.classList.remove("is-hovered");
    });
  });

  // Compare toggle buttons
  document.querySelectorAll(".btn-compare-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.compareId, 10);
      toggleCompareCafe(id);
    });
  });
}

// Side-by-Side Comparison & WhatsApp Summary
function toggleCompareCafe(id) {
  const idx = selectedCompareIds.indexOf(id);
  if (idx >= 0) {
    selectedCompareIds.splice(idx, 1);
  } else {
    if (selectedCompareIds.length >= 3) {
      showToast("Maksimal 3 kafe dapat dibandingkan sekaligus.");
      return;
    }
    selectedCompareIds.push(id);
  }
  updateCompareDock();
  renderRekomendasi();
}

function updateCompareDock() {
  const dock = document.getElementById("compare-dock");
  if (selectedCompareIds.length < 2) {
    dock.classList.add("hidden");
    return;
  }

  dock.classList.remove("hidden");
  document.getElementById("compare-count").textContent = selectedCompareIds.length;
  const names = selectedCompareIds
    .map((id) => CAFES_DATA.find((c) => c.id === id)?.nama)
    .filter(Boolean)
    .join(" vs ");
  document.getElementById("compare-names").textContent = names;
}

function buildWhatsAppText() {
  const weights = WEIGHT_MODES[activeWeightKey];
  const prefTokens = [];
  const hargaEl = document.querySelector('input[name="harga"]:checked');
  if (hargaEl && hargaEl.value !== "semua") prefTokens.push(hargaEl.value);
  document.querySelectorAll('#fasilitas-group input[type="checkbox"]:checked').forEach((el) => prefTokens.push(el.value));

  const scoredAll = scoreCafes(prefTokens, weights);
  const items = selectedCompareIds
    .map((id) => scoredAll.find((c) => c.id === id))
    .filter(Boolean);

  const lines = [
    "*Rekomendasi Kafe Sekitar UNUGIRI Bojonegoro*",
    `Titik Ukur: ${currentOrigin.isCustomGps ? "Lokasi GPS" : "Kampus UNUGIRI"}`,
    ""
  ];

  items.forEach((c, idx) => {
    const fasText = c.fasilitas.map((f) => LABEL_FASILITAS[f] || f).join(", ");
    lines.push(`${idx + 1}. *${c.nama}*`);
    lines.push(`   • Jarak: ${c.jarakKm.toFixed(2)} km | Rating: ${c.rating.toFixed(1)} (${c.ulasan} ulasan)`);
    lines.push(`   • Harga: ${LABEL_HARGA[c.kategori_harga] || c.kategori_harga} | Skor Hybrid: ${c.skorHybrid.toFixed(3)}`);
    lines.push(`   • Fasilitas: ${fasText}`);
    lines.push(`   • Maps: ${c.link_gmaps}`);
    lines.push("");
  });

  return lines.join("\n");
}

function copyWhatsAppSummary() {
  const text = buildWhatsAppText();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast("Ringkasan perbandingan tersalin ke clipboard!");
    });
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast("Ringkasan perbandingan tersalin ke clipboard!");
  }
}

function openCompareModal() {
  const weights = WEIGHT_MODES[activeWeightKey];
  const prefTokens = [];
  const hargaEl = document.querySelector('input[name="harga"]:checked');
  if (hargaEl && hargaEl.value !== "semua") prefTokens.push(hargaEl.value);
  document.querySelectorAll('#fasilitas-group input[type="checkbox"]:checked').forEach((el) => prefTokens.push(el.value));

  const scoredAll = scoreCafes(prefTokens, weights);
  const items = selectedCompareIds
    .map((id) => scoredAll.find((c) => c.id === id))
    .filter(Boolean);

  if (items.length < 2) return;

  const allFacilityKeys = ["wifi", "colokan", "ac", "indoor", "outdoor", "semi_outdoor", "parkir_luas"];

  const headerCols = items.map((c) => `<th>${c.nama}</th>`).join("");
  const rowHybrid = items.map((c) => `<td class="mono"><strong>${c.skorHybrid.toFixed(3)}</strong></td>`).join("");
  const rowJarak = items.map((c) => `<td class="mono">${c.jarakKm.toFixed(2)} km</td>`).join("");
  const rowRating = items.map((c) => `<td class="mono">${c.rating.toFixed(1)} (${c.ulasan})</td>`).join("");
  const rowHarga = items.map((c) => `<td>${LABEL_HARGA[c.kategori_harga] || c.kategori_harga}</td>`).join("");

  const facilityRows = allFacilityKeys
    .map((fk) => {
      const cols = items
        .map((c) => {
          const has = c.fasilitas.includes(fk);
          return `<td>${has ? '<span style="color:#0f766e;font-weight:700;">Tersedia</span>' : '<span style="color:#a1a1aa;">—</span>'}</td>`;
        })
        .join("");
      return `<tr><td class="attr-col">${LABEL_FASILITAS[fk]}</td>${cols}</tr>`;
    })
    .join("");

  document.getElementById("compare-table-container").innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>Kriteria</th>
          ${headerCols}
        </tr>
      </thead>
      <tbody>
        <tr><td class="attr-col">Skor Hybrid</td>${rowHybrid}</tr>
        <tr><td class="attr-col">Jarak UNUGIRI</td>${rowJarak}</tr>
        <tr><td class="attr-col">Rating Maps</td>${rowRating}</tr>
        <tr><td class="attr-col">Kategori Harga</td>${rowHarga}</tr>
        ${facilityRows}
      </tbody>
    </table>
  `;

  document.getElementById("modal-compare").classList.remove("hidden");
}

// Preset Scenarios
const PRESETS = {
  nugas_hemat: { harga: "harga_murah", fasilitas: ["wifi", "colokan", "indoor"], jarak: 3.5 },
  nongkrong_ac: { harga: "harga_sedang", fasilitas: ["ac", "wifi", "indoor", "parkir_luas"], jarak: 3.5 },
  santai_outdoor: { harga: "harga_murah", fasilitas: ["wifi", "outdoor"], jarak: 3.5 },
  semua: { harga: "semua", fasilitas: [], jarak: 5.0 }
};

function applyPreset(key) {
  const cfg = PRESETS[key];
  if (!cfg) return;

  document.querySelectorAll(".preset-chip").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.preset === key);
  });

  const radio = document.querySelector(`input[name="harga"][value="${cfg.harga}"]`);
  if (radio) radio.checked = true;

  document.querySelectorAll('#fasilitas-group input[type="checkbox"]').forEach((cb) => {
    cb.checked = cfg.fasilitas.includes(cb.value);
  });

  const slider = document.getElementById("slider-jarak");
  slider.value = cfg.jarak;
  document.getElementById("val-jarak").textContent = `${cfg.jarak.toFixed(1)} km`;
  document.getElementById("search-nama").value = "";

  renderRekomendasi();
}

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
  initMap();

  // Preset chips
  document.querySelectorAll(".preset-chip").forEach((btn) => {
    btn.addEventListener("click", () => applyPreset(btn.dataset.preset));
  });

  // Filter inputs
  document.getElementById("search-nama").addEventListener("input", () => {
    document.querySelectorAll(".preset-chip").forEach((b) => b.classList.remove("active"));
    renderRekomendasi();
  });

  document.querySelectorAll('input[name="harga"], #fasilitas-group input').forEach((el) => {
    el.addEventListener("change", () => {
      document.querySelectorAll(".preset-chip").forEach((b) => b.classList.remove("active"));
      renderRekomendasi();
    });
  });

  const sliderJarak = document.getElementById("slider-jarak");
  sliderJarak.addEventListener("input", () => {
    document.getElementById("val-jarak").textContent = `${parseFloat(sliderJarak.value).toFixed(1)} km`;
    renderRekomendasi();
  });

  const sliderTopN = document.getElementById("slider-topn");
  sliderTopN.addEventListener("input", () => {
    const val = parseInt(sliderTopN.value, 10);
    document.getElementById("val-topn").textContent = val >= 32 ? "Semua (32)" : `Top ${val}`;
    renderRekomendasi();
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    sliderTopN.value = 5;
    document.getElementById("val-topn").textContent = "Top 5";
    applyPreset("nugas_hemat");
  });

  // Priority Mode Switcher
  document.querySelectorAll(".prio-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".prio-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeWeightKey = pill.dataset.weight;
      renderRekomendasi();
    });
  });

  // Cards vs Academic Table View Tabs
  document.querySelectorAll(".seg-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".seg-tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const view = tab.dataset.view;
      document.getElementById("view-cards").classList.toggle("hidden", view !== "cards");
      document.getElementById("view-table").classList.toggle("hidden", view !== "table");
    });
  });

  // Mobile Bottom-Sheet Filter Drawer
  const drawer = document.getElementById("filter-drawer");
  const sheetBackdrop = document.getElementById("filter-backdrop");
  function openSheet() {
    drawer.classList.add("is-open");
    sheetBackdrop.classList.remove("hidden");
  }
  function closeSheet() {
    drawer.classList.remove("is-open");
    sheetBackdrop.classList.add("hidden");
  }
  document.getElementById("btn-open-filter").addEventListener("click", openSheet);
  document.getElementById("btn-close-filter").addEventListener("click", closeSheet);
  document.getElementById("btn-apply-sheet").addEventListener("click", closeSheet);
  sheetBackdrop.addEventListener("click", closeSheet);

  // Mobile Floating Dock Switcher (Daftar Kafe vs Peta Kampus)
  const paneResults = document.getElementById("pane-results");
  const paneMap = document.getElementById("pane-map");
  document.querySelectorAll(".dock-view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".dock-view-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.dataset.mobilePane;
      if (target === "map") {
        paneResults.classList.add("mobile-hidden");
        paneMap.classList.add("mobile-active");
        if (mapInstance) {
          setTimeout(() => {
            mapInstance.invalidateSize();
            updateMap(lastScoredResults, parseFloat(sliderJarak.value));
          }, 60);
        }
      } else {
        paneResults.classList.remove("mobile-hidden");
        paneMap.classList.remove("mobile-active");
      }
    });
  });

  // Map Recenter Button
  document.getElementById("btn-recenter-map").addEventListener("click", () => {
    updateMap(lastScoredResults, parseFloat(sliderJarak.value));
  });

  // GPS Toggle
  const btnGps = document.getElementById("btn-gps");
  const btnGpsText = document.getElementById("btn-gps-text");
  const originLabel = document.getElementById("origin-label");
  const originCoords = document.getElementById("origin-coords");

  btnGps.addEventListener("click", () => {
    if (currentOrigin.isCustomGps) {
      currentOrigin = { ...UNUGIRI_COORDS, isCustomGps: false };
      originLabel.textContent = "Kampus UNUGIRI";
      originCoords.textContent = "-7.1682, 111.8940";
      btnGpsText.textContent = "Gunakan Lokasi GPS Saya";
      btnGps.classList.remove("active");
      renderRekomendasi();
      return;
    }

    if (!navigator.geolocation) {
      showToast("Browser tidak mendukung fitur lokasi GPS.");
      return;
    }

    btnGpsText.textContent = "Mencari koordinat...";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        currentOrigin = {
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
          isCustomGps: true
        };
        originLabel.textContent = "Lokasi GPS Anda";
        originCoords.textContent = `${currentOrigin.lat.toFixed(4)}, ${currentOrigin.lon.toFixed(4)}`;
        btnGpsText.textContent = "Kembali ke Kampus UNUGIRI";
        btnGps.classList.add("active");
        renderRekomendasi();
      },
      () => {
        btnGpsText.textContent = "Gunakan Lokasi GPS Saya";
        showToast("Izin lokasi ditolak. Tetap menggunakan titik Kampus UNUGIRI.");
      }
    );
  });

  // Compare Dock & Modal Actions
  document.getElementById("btn-clear-compare").addEventListener("click", () => {
    selectedCompareIds = [];
    updateCompareDock();
    renderRekomendasi();
  });
  document.getElementById("btn-open-compare").addEventListener("click", openCompareModal);
  document.getElementById("btn-copy-wa-quick").addEventListener("click", copyWhatsAppSummary);
  document.getElementById("btn-copy-wa-modal").addEventListener("click", copyWhatsAppSummary);

  const modalCompare = document.getElementById("modal-compare");
  document.getElementById("btn-close-compare").addEventListener("click", () => modalCompare.classList.add("hidden"));
  modalCompare.addEventListener("click", (e) => {
    if (e.target === modalCompare) modalCompare.classList.add("hidden");
  });

  // Methodology Modal
  const modalMetode = document.getElementById("modal-metode");
  document.getElementById("btn-info-metode").addEventListener("click", () => modalMetode.classList.remove("hidden"));
  document.getElementById("btn-close-modal").addEventListener("click", () => modalMetode.classList.add("hidden"));
  modalMetode.addEventListener("click", (e) => {
    if (e.target === modalMetode) modalMetode.classList.add("hidden");
  });

  // Initial Render
  renderRekomendasi();
});
