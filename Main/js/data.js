// Card data
const categoryNames = {
    historical: "Historical Places & Temples",
    nature: "Nature & Mountains",
    beach: "Beaches & Islands",
    city: "City & Cultural Experiences"
};

const destinations = [
    {
        // data_in_Preview
        id: "siem-reap",
        category: "historical",
        shortName: "Siem Reap",
        region: "Siem Reap Province",
        name: "Siem Reap & Angkor Wat",
        image: "image/destination_img/angkor_wat.jpg",
        bestFor: "Sunrise at Angkor, ancient temple ruins, floating cultural villages.",
        highlights: "Angkor Wat, Bayon face towers, Ta Prohm tree-root sanctuary, and Tonle Sap lake.",
        tip: "3-day temple pass recommended; dress respectfully covering shoulders and knees.",
        // Data_in_Panel
        subtitle: "The spiritual soul of the ancient Khmer Empire and gateway to heritage wonders.",
        attractions: [
            "Angkor Wat pre-dawn sunrise reflection over northern pond",
            "Bayon Temple 54 Gothic towers adorned with serene smiling faces",
            "Ta Prohm with massive silk-cotton tree roots intertwined in masonry",
            "Tonle Sap biosphere & Chong Kneas floating village exploration"
        ],
        season: "November to February: Dry and comfortable (24°C - 30°C). Perfect for pre-dawn temple tours.",
        transport: "Private Remorque (Tuk-Tuk) charters range from $15-$25 USD/day for the inner Angkor circuit. Book directly with local drivers via Telegram or hotel hubs.",
        panelImage: "image/destination_img/siem_reap_panel.jpeg",
        mapUrl: "https://maps.app.goo.gl/ffQtJkpF9oxDFNfc9"
    },
    {
         // data_in_Preview
        id: "phnom-penh",
        category: "city",
        shortName: "Phnom Penh",
        region: "Capital City",
        name: "Phnom Penh",
        image: "image/destination_img/phnom_penh.jpg",
        bestFor: "Royal Palace, Mekong river sunset cruises, and vibrant street food bazaars.",
        highlights: "Silver Pagoda, National Museum, Tuol Sleng (S-21), and Bassac Lane nightlife.",
        tip: "Use PassApp or Grab for quick reliable rickshaws; stroll Sisowath Quay riverfront at dusk.",
        // Data_in_Panel
        subtitle: "The vibrant capital where French colonial charm meets modern Khmer life.",
        attractions: [
            "Royal Palace and the Silver Pagoda",
            "National Museum of Cambodia",
            "Tuol Sleng Genocide Museum (S-21)",
            "Sunset cruise on the Mekong and Sisowath Quay stroll"
        ],
        season: "November to February: Cooler and drier, best for walking tours.",
        transport: "Tuk-tuks and ride apps like PassApp and Grab are available everywhere. Agree on the price first or use the app.",
        panelImage: "image/destination_img/Phnom_Penh_panel.jpg",   
        mapUrl: "https://maps.app.goo.gl/ZmQGrUABgedT1ycK9"
    },
    {
        // data_in_Preview
        id: "kampot",
        category: "nature",
        shortName: "Kampot",
        region: "Southern Coastal Zone",
        name: "Kampot",
        image: "image/destination_img/kampot.jpg",
        bestFor: "Preaek Tuek Chhu river calm, Bokor National park, world-renowned organic Kampot pepper.",
        highlights: "Sunset kayak tours with fireflies, French colonial shophouse cafés, organic pepper farms.",
        tip: "Rent an automatic scooter for scenic mountain curves up to Bokor Mountain hill station.",
        // Data_in_Panel
        subtitle: "A relaxed riverside town known for pepper farms, mountains and slow evenings.",
        attractions: [
            "Bokor National Park and hill station",
            "Sunset kayak tours with fireflies",
            "Organic Kampot pepper farm visits",
            "French colonial shophouse cafés"
        ],
        season: "November to April: Dry season with clear skies for mountain views.",
        transport: "Rent a scooter or hire a local driver for Bokor and the pepper farms. Book directly with local guesthouses.",
        panelImage: "image/destination_img/kampot_panel.jpg",   
        mapUrl: "https://maps.app.goo.gl/92EmiBPgem6h7CAQ6"
    },
    {
        // data_in_Preview
        id: "kep",
        category: "beach",
        shortName: "Kep",
        region: "Gulf of Thailand",
        name: "Kep Province",
        image: "image/destination_img/kep.jpg",
        bestFor: "Famous Crab Market delicacies, Kep National Park trails, day-trips to Rabbit Island.",
        highlights: "Fresh blue swimmer crab stir-fried with fragrant green Kampot peppercorns right by the sea.",
        tip: "Take the 25-minute wooden boat to Koh Tonsay (Rabbit Island) for serene hammock beaches.",
        // Data_in_Panel
        subtitle: "A quiet seaside province famous for crab and calm island escapes.",
        attractions: [
            "Kep Crab Market seafood",
            "Kep National Park walking trails",
            "Boat trip to Koh Tonsay (Rabbit Island)",
            "Seaside sunset along the coast"
        ],
        season: "November to April: Dry, sunny and calm seas for boat trips.",
        transport: "Local tuk-tuks and motorbike taxis cover the town. Boats to Rabbit Island leave from the main pier.",
        panelImage: "image/destination_img/kep_panel.jpg",   
        mapUrl: "https://maps.app.goo.gl/AiNKrDajkDpc4JHc8"
    },
    {
        // data_in_Preview
        id: "koh-rong",
        category: "beach",
        shortName: "Koh Rong",
        region: "Island Archipelago",
        name: "Koh Rong Islands",
        image: "image/destination_img/koh_rong.jpg",
        bestFor: "Long Set Beach stretches, glowing bioluminescent plankton, coral reef snorkeling.",
        highlights: "Turquoise Saracen Bay, rustic bamboo eco-resorts, diving sites, and bioluminescent night swims.",
        tip: "Speed catamaran from Sihanoukville takes 45 mins; ATMs are rare, bring sufficient cash.",
        // Data_in_Panel
        subtitle: "Turquoise water, white sand and eco-resorts far from the busy mainland.",
        attractions: [
            "Long Set Beach walks",
            "Bioluminescent plankton night swims",
            "Coral reef snorkeling and diving",
            "Saracen Bay beaches"
        ],
        season: "November to May: Dry season with the calmest seas.",
        transport: "Take a speed boat or catamaran from Sihanoukville. Bring cash because ATMs are rare on the islands.",
        panelImage: "image/destination_img/koh_rong_panel.jpg",   
        mapUrl: "https://maps.app.goo.gl/oj2DxEZQdptTVEHc6"
    },
    {
        // data_in_Preview
        id: "battambang",
        category: "city",
        shortName: "Battambang",
        region: "Western Cultural Hub",
        name: "Battambang",
        image: "image/destination_img/battambang.jpg",
        bestFor: "Bamboo Train (Norry), bat exodus at Phnom Sampeau caves, colonial street art.",
        highlights: "Phare Ponleu Selpak social circus, French-era storefronts, Wat Ek Phnom ruins.",
        tip: "Reach Phnom Sampeau by 5:15 PM to witness millions of bats streaming into the sunset.",
        // Data_in_Panel
        subtitle: "A creative provincial city with colonial streets, art and countryside rides.",
        attractions: [
            "Bamboo Train (Norry) ride",
            "Bat exodus at Phnom Sampeau caves",
            "Phare Ponleu Selpak social circus",
            "Wat Ek Phnom ruins"
        ],
        season: "November to February: Cooler and dry, best for countryside trips.",
        transport: "Hire a tuk-tuk driver for a half-day or full-day loop around the sights. Book directly with local drivers.",
        panelImage: "image/destination_img/battambang_panel.jpg",   
        mapUrl: "https://maps.app.goo.gl/2utqZGR7eM2aeGy4A"
    }
];