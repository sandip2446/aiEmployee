// Product Catalog with Prices - All iPhone and Samsung models available in Canada
const productCatalog = {
    screen: [
        // iPhone 15 Series (Latest)
        { model: "iPhone 15 Pro Max", price: "$299", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone 15 Pro", price: "$279", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone 15 Plus", price: "$259", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone 15", price: "$249", time: "45-60 min", warranty: "90 days" },
        // iPhone 14 Series
        { model: "iPhone 14 Pro Max", price: "$269", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone 14 Pro", price: "$249", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone 14 Plus", price: "$229", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone 14", price: "$219", time: "45-60 min", warranty: "90 days" },
        // iPhone 13 Series
        { model: "iPhone 13 Pro Max", price: "$229", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone 13 Pro", price: "$209", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone 13 Mini", price: "$189", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone 13", price: "$189", time: "45-60 min", warranty: "90 days" },
        // iPhone 12 Series
        { model: "iPhone 12 Pro Max", price: "$199", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone 12 Pro", price: "$179", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone 12 Mini", price: "$159", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone 12", price: "$169", time: "45-60 min", warranty: "90 days" },
        // iPhone 11 Series
        { model: "iPhone 11 Pro Max", price: "$169", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone 11 Pro", price: "$159", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone 11", price: "$149", time: "45-60 min", warranty: "90 days" },
        // iPhone X Series
        { model: "iPhone XS Max", price: "$139", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone XS", price: "$129", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone XR", price: "$119", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone X", price: "$129", time: "45-60 min", warranty: "90 days" },
        // iPhone 8 Series
        { model: "iPhone 8 Plus", price: "$109", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone 8", price: "$99", time: "45-60 min", warranty: "90 days" },
        // iPhone SE Series
        { model: "iPhone SE (2022)", price: "$119", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone SE (2020)", price: "$109", time: "45-60 min", warranty: "90 days" },
        { model: "iPhone SE (2016)", price: "$99", time: "45-60 min", warranty: "90 days" },
        // Samsung Galaxy S Series (Latest)
        { model: "Samsung Galaxy S24 Ultra", price: "$289", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S24+", price: "$259", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S24", price: "$249", time: "45-60 min", warranty: "90 days" },
        // Samsung Galaxy S23 Series
        { model: "Samsung Galaxy S23 Ultra", price: "$269", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S23+", price: "$239", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S23", price: "$229", time: "45-60 min", warranty: "90 days" },
        // Samsung Galaxy S22 Series
        { model: "Samsung Galaxy S22 Ultra", price: "$239", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S22+", price: "$209", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S22", price: "$199", time: "45-60 min", warranty: "90 days" },
        // Samsung Galaxy S21 Series
        { model: "Samsung Galaxy S21 Ultra", price: "$219", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S21+", price: "$189", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S21", price: "$179", time: "45-60 min", warranty: "90 days" },
        // Samsung Galaxy S20 Series
        { model: "Samsung Galaxy S20 Ultra", price: "$199", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S20+", price: "$169", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S20", price: "$159", time: "45-60 min", warranty: "90 days" },
        // Samsung Galaxy Note Series
        { model: "Samsung Galaxy Note 20 Ultra", price: "$229", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy Note 20", price: "$199", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy Note 10+", price: "$189", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy Note 10", price: "$169", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy Note 9", price: "$149", time: "45-60 min", warranty: "90 days" },
        // Samsung Galaxy Z Fold Series
        { model: "Samsung Galaxy Z Fold 6", price: "$399", time: "60-90 min", warranty: "90 days" },
        { model: "Samsung Galaxy Z Fold 5", price: "$379", time: "60-90 min", warranty: "90 days" },
        { model: "Samsung Galaxy Z Fold 4", price: "$349", time: "60-90 min", warranty: "90 days" },
        { model: "Samsung Galaxy Z Fold 3", price: "$329", time: "60-90 min", warranty: "90 days" },
        // Samsung Galaxy Z Flip Series
        { model: "Samsung Galaxy Z Flip 6", price: "$289", time: "60-90 min", warranty: "90 days" },
        { model: "Samsung Galaxy Z Flip 5", price: "$269", time: "60-90 min", warranty: "90 days" },
        { model: "Samsung Galaxy Z Flip 4", price: "$249", time: "60-90 min", warranty: "90 days" },
        { model: "Samsung Galaxy Z Flip 3", price: "$229", time: "60-90 min", warranty: "90 days" },
        // Samsung Galaxy A Series (Popular in Canada)
        { model: "Samsung Galaxy A54", price: "$179", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy A53", price: "$169", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy A52", price: "$159", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy A34", price: "$149", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy A33", price: "$139", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy A24", price: "$129", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy A23", price: "$119", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy A14", price: "$109", time: "45-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy A13", price: "$99", time: "45-60 min", warranty: "90 days" },
        // Other Brands
        { model: "Google Pixel 8 Pro", price: "$229", time: "45-60 min", warranty: "90 days" },
        { model: "Google Pixel 8", price: "$199", time: "45-60 min", warranty: "90 days" },
        { model: "Google Pixel 7 Pro", price: "$189", time: "45-60 min", warranty: "90 days" },
        { model: "Google Pixel 7", price: "$169", time: "45-60 min", warranty: "90 days" },
        { model: "OnePlus 12", price: "$219", time: "45-60 min", warranty: "90 days" },
        { model: "OnePlus 11", price: "$199", time: "45-60 min", warranty: "90 days" },
        { model: "Other Android Phones", price: "$99-199", time: "45-60 min", warranty: "90 days" }
    ],
    battery: [
        // iPhone Battery Replacements
        { model: "iPhone 15 Pro Max", price: "$89", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 15 Pro", price: "$89", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 15 Plus", price: "$89", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 15", price: "$89", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 14 Pro Max", price: "$79", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 14 Pro", price: "$79", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 14 Plus", price: "$79", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 14", price: "$79", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 13 Pro Max", price: "$69", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 13 Pro", price: "$69", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 13 Mini", price: "$69", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 13", price: "$69", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 12 Pro Max", price: "$65", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 12 Pro", price: "$65", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 12 Mini", price: "$65", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 12", price: "$65", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 11 Pro Max", price: "$59", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 11 Pro", price: "$59", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 11", price: "$59", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone XS Max", price: "$55", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone XS", price: "$55", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone XR", price: "$55", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone X", price: "$55", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 8 Plus", price: "$49", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone 8", price: "$49", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone SE (2022)", price: "$59", time: "30-45 min", warranty: "6 months" },
        { model: "iPhone SE (2020)", price: "$55", time: "30-45 min", warranty: "6 months" },
        // Samsung Galaxy Battery Replacements
        { model: "Samsung Galaxy S24 Ultra", price: "$79", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy S24+", price: "$79", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy S24", price: "$79", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy S23 Ultra", price: "$69", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy S23+", price: "$69", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy S23", price: "$69", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy S22 Ultra", price: "$65", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy S22+", price: "$65", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy S22", price: "$65", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy S21 Ultra", price: "$59", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy S21+", price: "$59", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy S21", price: "$59", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy S20 Ultra", price: "$55", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy S20+", price: "$55", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy S20", price: "$55", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy Note 20 Ultra", price: "$69", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy Note 20", price: "$65", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy Note 10+", price: "$59", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy Note 10", price: "$59", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy Z Fold 6", price: "$99", time: "45-60 min", warranty: "6 months" },
        { model: "Samsung Galaxy Z Fold 5", price: "$99", time: "45-60 min", warranty: "6 months" },
        { model: "Samsung Galaxy Z Flip 6", price: "$79", time: "45-60 min", warranty: "6 months" },
        { model: "Samsung Galaxy Z Flip 5", price: "$79", time: "45-60 min", warranty: "6 months" },
        { model: "Samsung Galaxy A54", price: "$59", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy A53", price: "$59", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy A52", price: "$55", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy A34", price: "$55", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy A24", price: "$49", time: "30-45 min", warranty: "6 months" },
        { model: "Samsung Galaxy A14", price: "$45", time: "30-45 min", warranty: "6 months" },
        // Other Brands
        { model: "Google Pixel 8 Pro", price: "$69", time: "30-45 min", warranty: "6 months" },
        { model: "Google Pixel 8", price: "$69", time: "30-45 min", warranty: "6 months" },
        { model: "Google Pixel 7 Pro", price: "$59", time: "30-45 min", warranty: "6 months" },
        { model: "Google Pixel 7", price: "$59", time: "30-45 min", warranty: "6 months" },
        { model: "OnePlus 12", price: "$69", time: "30-45 min", warranty: "6 months" },
        { model: "OnePlus 11", price: "$65", time: "30-45 min", warranty: "6 months" },
        { model: "Other Android Phones", price: "$45-65", time: "30-45 min", warranty: "6 months" }
    ],
    charging: [
        // iPhone Charging Port Repairs
        { model: "iPhone 15 Pro Max (USB-C)", price: "$109", time: "30-60 min", warranty: "90 days" },
        { model: "iPhone 15 Pro (USB-C)", price: "$109", time: "30-60 min", warranty: "90 days" },
        { model: "iPhone 15 Plus (USB-C)", price: "$109", time: "30-60 min", warranty: "90 days" },
        { model: "iPhone 15 (USB-C)", price: "$109", time: "30-60 min", warranty: "90 days" },
        { model: "iPhone 14 Pro Max (Lightning)", price: "$99", time: "30-60 min", warranty: "90 days" },
        { model: "iPhone 14 Pro (Lightning)", price: "$99", time: "30-60 min", warranty: "90 days" },
        { model: "iPhone 14 Plus (Lightning)", price: "$99", time: "30-60 min", warranty: "90 days" },
        { model: "iPhone 14 (Lightning)", price: "$99", time: "30-60 min", warranty: "90 days" },
        { model: "iPhone 13 Pro Max (Lightning)", price: "$89", time: "30-60 min", warranty: "90 days" },
        { model: "iPhone 13 Pro (Lightning)", price: "$89", time: "30-60 min", warranty: "90 days" },
        { model: "iPhone 13 Mini (Lightning)", price: "$89", time: "30-60 min", warranty: "90 days" },
        { model: "iPhone 13 (Lightning)", price: "$89", time: "30-60 min", warranty: "90 days" },
        { model: "iPhone 12 Series (Lightning)", price: "$85", time: "30-60 min", warranty: "90 days" },
        { model: "iPhone 11 Series (Lightning)", price: "$79", time: "30-60 min", warranty: "90 days" },
        { model: "iPhone X/XS/XR (Lightning)", price: "$75", time: "30-60 min", warranty: "90 days" },
        { model: "iPhone 8/8 Plus (Lightning)", price: "$69", time: "30-60 min", warranty: "90 days" },
        { model: "iPhone SE (Lightning)", price: "$75", time: "30-60 min", warranty: "90 days" },
        // Samsung Charging Port Repairs
        { model: "Samsung Galaxy S24 Ultra (USB-C)", price: "$89", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S24+ (USB-C)", price: "$89", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S24 (USB-C)", price: "$89", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S23 Ultra (USB-C)", price: "$85", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S23+ (USB-C)", price: "$85", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S23 (USB-C)", price: "$85", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S22 Series (USB-C)", price: "$79", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S21 Series (USB-C)", price: "$75", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy S20 Series (USB-C)", price: "$69", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy Note 20 Ultra (USB-C)", price: "$85", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy Note 20 (USB-C)", price: "$79", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy Note 10+ (USB-C)", price: "$75", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy Z Fold 6 (USB-C)", price: "$119", time: "45-75 min", warranty: "90 days" },
        { model: "Samsung Galaxy Z Fold 5 (USB-C)", price: "$119", time: "45-75 min", warranty: "90 days" },
        { model: "Samsung Galaxy Z Flip 6 (USB-C)", price: "$99", time: "45-75 min", warranty: "90 days" },
        { model: "Samsung Galaxy Z Flip 5 (USB-C)", price: "$99", time: "45-75 min", warranty: "90 days" },
        { model: "Samsung Galaxy A54 (USB-C)", price: "$69", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy A53 (USB-C)", price: "$69", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy A52 (USB-C)", price: "$65", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy A34 (USB-C)", price: "$65", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy A24 (USB-C)", price: "$59", time: "30-60 min", warranty: "90 days" },
        { model: "Samsung Galaxy A14 (USB-C)", price: "$55", time: "30-60 min", warranty: "90 days" },
        // Other Brands
        { model: "Google Pixel 8 Pro (USB-C)", price: "$85", time: "30-60 min", warranty: "90 days" },
        { model: "Google Pixel 8 (USB-C)", price: "$85", time: "30-60 min", warranty: "90 days" },
        { model: "Google Pixel 7 Pro (USB-C)", price: "$79", time: "30-60 min", warranty: "90 days" },
        { model: "Google Pixel 7 (USB-C)", price: "$79", time: "30-60 min", warranty: "90 days" },
        { model: "OnePlus 12 (USB-C)", price: "$85", time: "30-60 min", warranty: "90 days" },
        { model: "OnePlus 11 (USB-C)", price: "$79", time: "30-60 min", warranty: "90 days" },
        { model: "Other Android USB-C", price: "$55-75", time: "30-60 min", warranty: "90 days" }
    ],
    water: [
        { service: "Water Damage Diagnostic", price: "$29", time: "15-30 min", warranty: "N/A" },
        { service: "Basic Water Damage Clean", price: "$99", time: "1-2 hours", warranty: "30 days" },
        { service: "Advanced Water Damage Repair", price: "$149-299", time: "2-4 hours", warranty: "90 days" },
        { service: "Component Replacement (if needed)", price: "Varies", time: "2-4 hours", warranty: "90 days" }
    ],
    other: [
        { service: "Camera Repair", price: "$79-149", time: "30-60 min", warranty: "90 days" },
        { service: "Speaker/Microphone Fix", price: "$49-89", time: "30-45 min", warranty: "90 days" },
        { service: "Button Replacement", price: "$39-79", time: "30-45 min", warranty: "90 days" },
        { service: "Back Glass Replacement", price: "$89-199", time: "45-60 min", warranty: "90 days" },
        { service: "Software Repair/Reset", price: "$49", time: "30-60 min", warranty: "30 days" },
        { service: "Data Recovery", price: "$99-299", time: "1-3 hours", warranty: "N/A" }
    ]
};

// Enhanced Knowledge Base with detailed information
const businessInfo = {
    name: "Phone Repair Shop",
    services: [
        "Screen Repair - Cracked, shattered, or unresponsive screens",
        "Battery Replacement - Dead batteries, quick drain, swollen batteries",
        "Charging Port Repair - Won't charge, loose connection, damaged port",
        "Water Damage Repair - Urgent service for water-damaged phones",
        "Camera Repair - Broken cameras, blurry photos, flash issues",
        "Speaker/Microphone - Audio problems, no sound, muffled audio",
        "Button Replacement - Power button, volume buttons, home button",
        "Back Glass Replacement - Cracked back glass",
        "Software Repair - Phone freezing, software issues, data recovery"
    ],
    benefits: [
        "Same-day repairs available",
        "90-day warranty on most repairs",
        "Original quality parts",
        "Expert technicians",
        "Walk-ins welcome",
        "Competitive pricing"
    ],
    commonIssues: {
        screen: "Cracked screens are the most common repair. We use high-quality replacement screens that match your phone's original display quality.",
        battery: "Battery issues include: phone dies quickly, won't hold charge, phone shuts off unexpectedly, or swollen battery. Replacement takes 30-45 minutes.",
        charging: "Charging problems can be caused by: lint in port, damaged charging port, faulty cable, or software issues. We diagnose and fix all charging issues.",
        water: "Water damage is time-sensitive! Turn off phone immediately, don't charge it, remove SIM card, and bring it to us ASAP for best chance of recovery."
    }
};

// Function to get price for a specific phone model and service
function getPrice(phoneModel, serviceType) {
    const catalog = productCatalog[serviceType] || [];
    if (!phoneModel) {
        return { price: "Contact for quote", time: "30-60 min", warranty: "90 days" };
    }
    
    const model = phoneModel.toLowerCase();
    
    // Try to find exact match first
    let product = catalog.find(p => {
        const pModel = (p.model || p.service || '').toLowerCase();
        return pModel === model || 
               (pModel.includes(model) && model.length > 5) || 
               (model.includes(pModel) && pModel.length > 5);
    });
    
    // If no exact match, try partial match with priority (most specific first)
    if (!product) {
        // iPhone models - check specific versions (most recent first)
        if (model.includes('iphone 15 pro max')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 15 Pro Max'));
        } else if (model.includes('iphone 15 pro')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 15 Pro') && !p.model.includes('Max'));
        } else if (model.includes('iphone 15 plus')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 15 Plus'));
        } else if (model.includes('iphone 15')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 15') && !p.model.includes('Pro') && !p.model.includes('Plus'));
        } else if (model.includes('iphone 14 pro max')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 14 Pro Max'));
        } else if (model.includes('iphone 14 pro')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 14 Pro') && !p.model.includes('Max'));
        } else if (model.includes('iphone 14 plus')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 14 Plus'));
        } else if (model.includes('iphone 14')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 14') && !p.model.includes('Pro') && !p.model.includes('Plus'));
        } else if (model.includes('iphone 13 pro max')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 13 Pro Max'));
        } else if (model.includes('iphone 13 pro')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 13 Pro') && !p.model.includes('Max'));
        } else if (model.includes('iphone 13 mini')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 13 Mini'));
        } else if (model.includes('iphone 13')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 13') && !p.model.includes('Pro') && !p.model.includes('Mini'));
        } else if (model.includes('iphone 12 pro max')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 12 Pro Max'));
        } else if (model.includes('iphone 12 pro')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 12 Pro') && !p.model.includes('Max'));
        } else if (model.includes('iphone 12 mini')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 12 Mini'));
        } else if (model.includes('iphone 12')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 12') && !p.model.includes('Pro') && !p.model.includes('Mini'));
        } else if (model.includes('iphone 11 pro max')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 11 Pro Max'));
        } else if (model.includes('iphone 11 pro')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 11 Pro') && !p.model.includes('Max'));
        } else if (model.includes('iphone 11')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 11') && !p.model.includes('Pro'));
        } else if (model.includes('iphone xs max')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone XS Max'));
        } else if (model.includes('iphone xs')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone XS') && !p.model.includes('Max'));
        } else if (model.includes('iphone xr')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone XR'));
        } else if (model.includes('iphone x')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone X') && !p.model.includes('S') && !p.model.includes('R'));
        } else if (model.includes('iphone 8 plus')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 8 Plus'));
        } else if (model.includes('iphone 8')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone 8') && !p.model.includes('Plus'));
        } else if (model.includes('iphone se')) {
            product = catalog.find(p => p.model && p.model.includes('iPhone SE'));
        } else if (model.includes('iphone')) {
            // Generic iPhone - try to find a common model
            product = catalog.find(p => p.model && (p.model.includes('iPhone 13') || p.model.includes('iPhone 12') || p.model.includes('iPhone 14')));
        }
        
        // Samsung models - check specific versions
        if (!product && (model.includes('samsung') || model.includes('galaxy'))) {
            // Galaxy S Series
            if (model.includes('s24 ultra')) {
                product = catalog.find(p => p.model && p.model.includes('S24 Ultra'));
            } else if (model.includes('s24+') || model.includes('s24 plus')) {
                product = catalog.find(p => p.model && p.model.includes('S24+') || p.model.includes('S24 Plus'));
            } else if (model.includes('s24')) {
                product = catalog.find(p => p.model && p.model.includes('S24') && !p.model.includes('Ultra') && !p.model.includes('+') && !p.model.includes('Plus'));
            } else if (model.includes('s23 ultra')) {
                product = catalog.find(p => p.model && p.model.includes('S23 Ultra'));
            } else if (model.includes('s23+') || model.includes('s23 plus')) {
                product = catalog.find(p => p.model && (p.model.includes('S23+') || p.model.includes('S23 Plus')));
            } else if (model.includes('s23')) {
                product = catalog.find(p => p.model && p.model.includes('S23') && !p.model.includes('Ultra') && !p.model.includes('+') && !p.model.includes('Plus'));
            } else if (model.includes('s22 ultra')) {
                product = catalog.find(p => p.model && p.model.includes('S22 Ultra'));
            } else if (model.includes('s22+') || model.includes('s22 plus')) {
                product = catalog.find(p => p.model && (p.model.includes('S22+') || p.model.includes('S22 Plus')));
            } else if (model.includes('s22')) {
                product = catalog.find(p => p.model && p.model.includes('S22') && !p.model.includes('Ultra') && !p.model.includes('+') && !p.model.includes('Plus'));
            } else if (model.includes('s21 ultra')) {
                product = catalog.find(p => p.model && p.model.includes('S21 Ultra'));
            } else if (model.includes('s21+') || model.includes('s21 plus')) {
                product = catalog.find(p => p.model && (p.model.includes('S21+') || p.model.includes('S21 Plus')));
            } else if (model.includes('s21')) {
                product = catalog.find(p => p.model && p.model.includes('S21') && !p.model.includes('Ultra') && !p.model.includes('+') && !p.model.includes('Plus'));
            } else if (model.includes('s20 ultra')) {
                product = catalog.find(p => p.model && p.model.includes('S20 Ultra'));
            } else if (model.includes('s20+') || model.includes('s20 plus')) {
                product = catalog.find(p => p.model && (p.model.includes('S20+') || p.model.includes('S20 Plus')));
            } else if (model.includes('s20')) {
                product = catalog.find(p => p.model && p.model.includes('S20') && !p.model.includes('Ultra') && !p.model.includes('+') && !p.model.includes('Plus'));
            }
            // Galaxy Note Series
            else if (model.includes('note 20 ultra')) {
                product = catalog.find(p => p.model && p.model.includes('Note 20 Ultra'));
            } else if (model.includes('note 20')) {
                product = catalog.find(p => p.model && p.model.includes('Note 20') && !p.model.includes('Ultra'));
            } else if (model.includes('note 10+') || model.includes('note 10 plus')) {
                product = catalog.find(p => p.model && (p.model.includes('Note 10+') || p.model.includes('Note 10 Plus')));
            } else if (model.includes('note 10')) {
                product = catalog.find(p => p.model && p.model.includes('Note 10') && !p.model.includes('+') && !p.model.includes('Plus'));
            } else if (model.includes('note 9')) {
                product = catalog.find(p => p.model && p.model.includes('Note 9'));
            } else if (model.includes('note')) {
                product = catalog.find(p => p.model && p.model.includes('Note'));
            }
            // Galaxy Z Fold Series
            else if (model.includes('z fold 6') || model.includes('fold 6')) {
                product = catalog.find(p => p.model && p.model.includes('Z Fold 6'));
            } else if (model.includes('z fold 5') || model.includes('fold 5')) {
                product = catalog.find(p => p.model && p.model.includes('Z Fold 5'));
            } else if (model.includes('z fold 4') || model.includes('fold 4')) {
                product = catalog.find(p => p.model && p.model.includes('Z Fold 4'));
            } else if (model.includes('z fold 3') || model.includes('fold 3')) {
                product = catalog.find(p => p.model && p.model.includes('Z Fold 3'));
            } else if (model.includes('z fold') || model.includes('fold')) {
                product = catalog.find(p => p.model && p.model.includes('Z Fold'));
            }
            // Galaxy Z Flip Series
            else if (model.includes('z flip 6') || model.includes('flip 6')) {
                product = catalog.find(p => p.model && p.model.includes('Z Flip 6'));
            } else if (model.includes('z flip 5') || model.includes('flip 5')) {
                product = catalog.find(p => p.model && p.model.includes('Z Flip 5'));
            } else if (model.includes('z flip 4') || model.includes('flip 4')) {
                product = catalog.find(p => p.model && p.model.includes('Z Flip 4'));
            } else if (model.includes('z flip 3') || model.includes('flip 3')) {
                product = catalog.find(p => p.model && p.model.includes('Z Flip 3'));
            } else if (model.includes('z flip') || model.includes('flip')) {
                product = catalog.find(p => p.model && p.model.includes('Z Flip'));
            }
            // Galaxy A Series
            else if (model.includes('a54')) {
                product = catalog.find(p => p.model && p.model.includes('A54'));
            } else if (model.includes('a53')) {
                product = catalog.find(p => p.model && p.model.includes('A53'));
            } else if (model.includes('a52')) {
                product = catalog.find(p => p.model && p.model.includes('A52'));
            } else if (model.includes('a34')) {
                product = catalog.find(p => p.model && p.model.includes('A34'));
            } else if (model.includes('a33')) {
                product = catalog.find(p => p.model && p.model.includes('A33'));
            } else if (model.includes('a24')) {
                product = catalog.find(p => p.model && p.model.includes('A24'));
            } else if (model.includes('a23')) {
                product = catalog.find(p => p.model && p.model.includes('A23'));
            } else if (model.includes('a14')) {
                product = catalog.find(p => p.model && p.model.includes('A14'));
            } else if (model.includes('a13')) {
                product = catalog.find(p => p.model && p.model.includes('A13'));
            } else if (model.includes('a70') || model.includes('a20')) {
                product = catalog.find(p => p.model && (p.model.includes('A70') || p.model.includes('A20')));
            } else if (model.includes('galaxy') || model.includes('samsung')) {
                product = catalog.find(p => p.model && p.model.includes('Samsung'));
            }
        }
        
        // Pixel models
        if (!product && model.includes('pixel')) {
            if (model.includes('8 pro')) {
                product = catalog.find(p => p.model && p.model.includes('Pixel 8 Pro'));
            } else if (model.includes('8')) {
                product = catalog.find(p => p.model && p.model.includes('Pixel 8') && !p.model.includes('Pro'));
            } else if (model.includes('7 pro')) {
                product = catalog.find(p => p.model && p.model.includes('Pixel 7 Pro'));
            } else if (model.includes('7')) {
                product = catalog.find(p => p.model && p.model.includes('Pixel 7') && !p.model.includes('Pro'));
            } else {
                product = catalog.find(p => p.model && p.model.includes('Pixel'));
            }
        }
        
        // OnePlus models
        if (!product && model.includes('oneplus')) {
            if (model.includes('12')) {
                product = catalog.find(p => p.model && p.model.includes('OnePlus 12'));
            } else if (model.includes('11')) {
                product = catalog.find(p => p.model && p.model.includes('OnePlus 11'));
            } else {
                product = catalog.find(p => p.model && p.model.includes('OnePlus'));
            }
        }
    }
    
    return product || { price: "Contact for quote", time: "30-60 min", warranty: "90 days" };
}

// Knowledge base for phone repair (rule-based system)
const knowledgeBase = {
    greeting: [
        "Hey! What's up? I'm here at the shop and ready to help you out. What's going on with your phone?",
        "Hi there! Yeah, I'm working today. What can I help you with? Is it a screen, battery, or something else?",
        "Hey! No worries, I'm here to help. What's happening with your phone? Cracked screen? Battery issues? Let me know what's going on.",
        "Oh hey! Yeah, I'm here. What's up with your phone? Something broken?",
        "Hi! I'm at the shop right now. What can I do for you? What's wrong with your phone?",
        "Hey there! What's going on? Phone acting up on you?",
        "Oh hi! Yeah, I'm here. What's the issue? Screen? Battery? Something else?"
    ],
    scheduling: [
        (phone, service) => {
            if (phone && service) {
                const price = getPrice(phone, service);
                const serviceName = service === 'screen' ? 'screen repair' : service === 'battery' ? 'battery replacement' : service === 'charging' ? 'charging port fix' : 'repair';
                return `Yeah, sure! So for your ${phone}, ${serviceName} is gonna be ${price.price}. Takes us about ${price.time} to get it done, and you'll have a ${price.warranty} warranty on it.\n\nWhat day works for you? We're here Monday through Saturday, 9 to 7. You can walk in or I can set you up with an appointment.`;
            } else if (phone) {
                return `Cool! So you've got a ${phone}. What's wrong with it? Screen cracked? Battery dying? Charging port acting up?`;
            } else if (service) {
                const serviceName = service === 'screen' ? 'screen repair' : service === 'battery' ? 'battery replacement' : service === 'charging' ? 'charging port fix' : 'repair';
                return `Yeah, we do ${serviceName} all the time! What phone do you have? Once I know the model, I can give you the exact price.`;
            }
            return "No problem! What phone do you have and what's going on with it? Screen, battery, charging port, water damage?";
        },
        (phone, service) => {
            if (phone && service) {
                const price = getPrice(phone, service);
                const serviceName = service === 'screen' ? 'screen repair' : service === 'battery' ? 'battery replacement' : service === 'charging' ? 'charging port fix' : 'repair';
                return `Alright, so for your ${phone}, ${serviceName} is ${price.price}. We can usually knock it out in ${price.time}, and you'll get a ${price.warranty} warranty.\n\nWhen do you want to bring it in? We're here Monday-Saturday, 9AM-7PM. Same-day service is usually available if you come in early enough!`;
            }
            return "Sure thing! What phone are you working with and what needs fixing?";
        },
        (phone, service) => {
            if (phone && service) {
                const price = getPrice(phone, service);
                const serviceName = service === 'screen' ? 'screen repair' : service === 'battery' ? 'battery replacement' : service === 'charging' ? 'charging port fix' : 'repair';
                return `Got it! So ${serviceName} on your ${phone} - that'll be ${price.price}. Takes about ${price.time}, and we warranty it for ${price.warranty}.\n\nWhat day and time works for you? We're open Monday-Saturday, 9AM-7PM.`;
            }
            return "Yeah, I can help you out! What phone do you have and what's the issue?";
        },
        (phone, service) => {
            if (phone && service) {
                const price = getPrice(phone, service);
                const serviceName = service === 'screen' ? 'screen repair' : service === 'battery' ? 'battery replacement' : service === 'charging' ? 'charging port fix' : 'repair';
                return `Perfect! So for your ${phone}, ${serviceName} comes out to ${price.price}. Should take us around ${price.time}, and yeah, you'll get a ${price.warranty} warranty on that.\n\nWe're here Monday through Saturday, 9AM to 7PM. When were you thinking of coming by?`;
            }
            return "Alright, cool! What phone do you have and what's the problem?";
        },
        (phone, service) => {
            if (phone && service) {
                const price = getPrice(phone, service);
                const serviceName = service === 'screen' ? 'screen repair' : service === 'battery' ? 'battery replacement' : service === 'charging' ? 'charging port fix' : 'repair';
                return `Okay, so ${serviceName} for your ${phone} - that's ${price.price}. We'll have it done in about ${price.time}, and it comes with a ${price.warranty} warranty.\n\nWhat works for you? We're open Monday-Saturday, 9AM-7PM. If you come in early, we can probably get it done same day!`;
            }
            return "Sure! What phone are you working with? And what's going on with it?";
        }
    ],
    estimate: [
        "Yeah, I can give you a price! Just need to know what phone you have and what's wrong with it. Is it an iPhone, Samsung, or something else? And what's the issue - screen, battery, charging port?",
        "Sure! Prices depend on the phone model and what's broken. What phone do you have and what's going on with it?",
        "I can give you a rough idea, but to be accurate I need to know your phone model and what's wrong. Screen cracked? Battery dying? Charging issues?",
        "Oh yeah, I can tell you that! What phone are you working with? And what's broken - screen, battery, charging port?",
        "Yeah, for sure! Just need to know what phone you got and what's wrong. iPhone? Samsung? And what's the problem?",
        "I can give you a price, no problem! What phone do you have and what needs fixing?",
        "Sure thing! What phone model and what's the issue? That'll help me give you the exact price."
    ],
    screen: [
        (phone) => {
            const price = getPrice(phone, 'screen');
            if (phone) {
                return `Oh yeah, screen repairs are like 80% of what we do here! For your ${phone}, it's gonna be ${price.price}. Takes us about ${price.time} to swap it out, and you'll have a ${price.warranty} warranty on it.\n\nWe use good quality screens that look and feel just like the original. Most of the time we can get it done same day if you bring it in early enough.\n\nWant me to set you up with an appointment?`;
            }
            return `Yeah, we do screen repairs all day long! Whether it's just a small crack or completely shattered, we can fix it. We use quality replacement screens and usually get it done same day.\n\nWhat phone do you have? Once I know the model, I can give you the exact price and we can get you scheduled.`;
        },
        (phone) => {
            const price = getPrice(phone, 'screen');
            if (phone) {
                return `Sure thing! For your ${phone}, screen replacement is ${price.price}. We'll have it done in about ${price.time}, and you'll get a ${price.warranty} warranty.\n\nWe'll swap out that broken screen with a new one that looks just like the original. Usually we can knock it out same day.\n\nWhat day works for you?`;
            }
            return `Screen repairs are our bread and butter! Small crack or completely shattered - doesn't matter, we can fix it. We use good quality screens and usually get it done same day.\n\nWhat phone model are you working with? I'll get you the price and we can schedule you in.`;
        },
        (phone) => {
            const price = getPrice(phone, 'screen');
            if (phone) {
                return `Got it! So for your ${phone}, screen repair is ${price.price}. Takes about ${price.time}, and we warranty it for ${price.warranty}.\n\nWe're pretty good at this - we'll carefully take out the broken screen and put in a new one that works and looks just like the original.\n\nWant to schedule an appointment?`;
            }
            return `Yeah, we fix screens all the time! From tiny cracks to completely shattered - we handle it all. What phone do you have?`;
        },
        (phone) => {
            const price = getPrice(phone, 'screen');
            if (phone) {
                return `Oh man, broken screens are the worst! For your ${phone}, we can fix it for ${price.price}. Should take us around ${price.time}, and yeah, you'll get a ${price.warranty} warranty.\n\nWe use quality screens that match the original - you won't even notice the difference. If you bring it in early, we can probably get it done today.\n\nWhen do you want to come by?`;
            }
            return `Broken screen? Yeah, we see that all the time! We can fix it no problem. What phone are you working with?`;
        },
        (phone) => {
            const price = getPrice(phone, 'screen');
            if (phone) {
                return `Alright, so screen repair for your ${phone} - that's ${price.price}. Takes about ${price.time}, and it comes with a ${price.warranty} warranty.\n\nWe'll put in a brand new screen that looks and works just like the original. Usually we can get it done same day if you come in early.\n\nWhat day works for you?`;
            }
            return `Screen issues? We got you covered! What phone do you have?`;
        }
    ],
    battery: [
        (phone) => {
            const price = getPrice(phone, 'battery');
            if (phone) {
                return `Yeah, battery replacements are super common! For your ${phone}, it's ${price.price}. Takes us about ${price.time} to swap it out, and you'll have a ${price.warranty} warranty.\n\nUsually people come in when their phone dies super fast, won't hold a charge, shuts off randomly, or the battery's starting to swell up. We use good quality batteries and usually get it done same day.\n\nWant me to schedule you in?`;
            }
            return `Oh man, battery issues are the worst! We do battery replacements all the time. If your phone dies super quick, won't charge right, or the battery's swollen, we can swap it out. It's pretty quick - usually like 30-45 minutes.\n\nWhat phone do you have? I'll get you the price and we can get you scheduled.`;
        },
        (phone) => {
            const price = getPrice(phone, 'battery');
            if (phone) {
                return `Sure! For your ${phone}, battery replacement is ${price.price}. Takes about ${price.time}, and we warranty it for ${price.warranty}.\n\nWe'll put in a new battery that'll get your phone back to normal. Usually we can get it done same day.\n\nWhat day works for you?`;
            }
            return `Battery problems suck! We replace batteries all the time though. It's pretty quick and we use good quality batteries.\n\nWhat phone are you working with? Once I know the model, I can give you the price and get you scheduled.`;
        },
        (phone) => {
            const price = getPrice(phone, 'battery');
            if (phone) {
                return `Got it! So battery replacement for your ${phone} is ${price.price}. Takes us about ${price.time}, and you'll have a ${price.warranty} warranty.\n\nWe'll swap out that old battery with a fresh one. That should fix the quick drain, random shutdowns, or if the battery's swollen.\n\nWant to schedule an appointment?`;
            }
            return `Yeah, we can replace your battery! It's a pretty quick fix - usually takes like 30-45 minutes. What phone do you have?`;
        },
        (phone) => {
            const price = getPrice(phone, 'battery');
            if (phone) {
                return `Oh yeah, battery issues are annoying! For your ${phone}, we can swap it out for ${price.price}. Takes about ${price.time}, and you'll get a ${price.warranty} warranty on it.\n\nWe'll put in a fresh battery and your phone should be good as new. Usually we can get it done same day if you come in early.\n\nWhen do you want to bring it in?`;
            }
            return `Battery dying on you? Yeah, that's super common. We can replace it pretty quick. What phone do you have?`;
        },
        (phone) => {
            const price = getPrice(phone, 'battery');
            if (phone) {
                return `Alright, so battery replacement for your ${phone} - that's ${price.price}. Should take us around ${price.time}, and yeah, it comes with a ${price.warranty} warranty.\n\nWe use quality batteries, so your phone should hold a charge like it used to. If you bring it in early, we can probably get it done today.\n\nWhat day works for you?`;
            }
            return `Battery problems? We can fix that! What phone are you working with?`;
        }
    ],
    charging: [
        (phone) => {
            const price = getPrice(phone, 'charging');
            if (phone) {
                return `Oh yeah, charging port issues are super common! For your ${phone}, it's ${price.price}. Takes us about ${price.time}, and you'll have a ${price.warranty} warranty.\n\nUsually it's either the phone won't charge at all, the charger keeps falling out, charging is super inconsistent, or the port's just dirty or damaged. We'll clean it out or replace it if we need to.\n\nWant me to schedule you in?`;
            }
            return `Charging port problems are annoying! We fix this stuff all the time - phones that won't charge, loose connections, damaged ports. Usually takes us like 30-60 minutes.\n\nWhat phone do you have? I'll get you the price and we can get you scheduled.`;
        },
        (phone) => {
            const price = getPrice(phone, 'charging');
            if (phone) {
                return `Yeah, I can fix that charging port on your ${phone}! It's ${price.price}, takes about ${price.time}, and we warranty it for ${price.warranty}.\n\nMost of the time it's just lint buildup in there, but sometimes the port itself is damaged. We'll check it out and either clean it or replace it if needed.\n\nWhat day works for you?`;
            }
            return `If your phone won't charge, we can definitely help! Usually it's lint stuck in the port, or the port's damaged, or sometimes it's just a bad port. We'll figure it out and fix it.\n\nWhat phone are you working with? Once I know the model, I can give you the price and get you scheduled.`;
        },
        (phone) => {
            const price = getPrice(phone, 'charging');
            if (phone) {
                return `Got it! So charging port repair for your ${phone} is ${price.price}. Takes about ${price.time}, and we warranty it for ${price.warranty}.\n\nWe'll clean out all that lint and gunk, or if the port's damaged we'll swap it out with a new one. Your phone'll charge like new after!\n\nWant to schedule an appointment?`;
            }
            return `Yeah, we fix charging ports all the time! Whether it's lint, damage, or the port's just gone bad, we can get it working again. What phone do you have and what's going on?`;
        },
        (phone) => {
            const price = getPrice(phone, 'charging');
            if (phone) {
                return `Oh man, charging issues are the worst! For your ${phone}, we can fix that port for ${price.price}. Takes about ${price.time}, and you'll get a ${price.warranty} warranty.\n\nNine times out of ten it's just lint jammed in there, but sometimes the port's actually damaged. We'll check it out and either clean it or replace it.\n\nWhen do you want to bring it in?`;
            }
            return `Phone not charging? Yeah, we see that all the time. Usually it's lint or the port's damaged. What phone do you have?`;
        },
        (phone) => {
            const price = getPrice(phone, 'charging');
            if (phone) {
                return `Alright, so charging port repair for your ${phone} - that's ${price.price}. Should take us around ${price.time}, and yeah, it comes with a ${price.warranty} warranty.\n\nWe'll get all that gunk out of there, or if the port's shot we'll put in a new one. Your phone should charge like normal after that.\n\nWhat day works for you?`;
            }
            return `Charging problems? We can definitely help with that! What phone are you working with?`;
        }
    ],
    water: [
        "Oh man, water damage! Okay, first thing - turn your phone off right now if it's not already. Don't try to charge it. Bring it in ASAP and we'll try to save it. The faster you get it here, the better chance we have. We'll clean everything out and replace whatever got fried.",
        "Water damage? Don't panic, but you need to act fast! Turn the phone off immediately, don't charge it, and get it to us as quick as you can. We can clean it out and replace damaged parts, but time is everything here. The sooner you bring it, the better chance we have of saving it.",
        "Oh no, water damage! We can definitely try to fix it, but you gotta move fast. Turn it off right now, don't charge it, and bring it in ASAP. We'll clean everything out and replace whatever's damaged. What happened and how long ago?",
        "Oh crap, water damage! Okay, listen - turn it off NOW if it's still on. Don't charge it, don't try to turn it on. Get it to us as fast as you can. The quicker we get it, the better chance we have of saving it. We'll clean it out and replace whatever's fried.",
        "Water damage? Yeah, that's urgent. Turn the phone off immediately, don't plug it in, and bring it here ASAP. Time is everything with water damage - the faster we get it, the more likely we can save it. We'll clean everything and replace damaged parts.",
        "Oh man, water damage! Turn it off right now if it's on. Don't charge it. Get it to us ASAP - the faster the better. We'll do our best to save it by cleaning everything out and replacing what's damaged."
    ],
    services: [
        "Yeah, we do pretty much everything here! Screens, batteries, charging ports, water damage, cameras, speakers, buttons, back glass, software issues - you name it, we probably fix it.\n\nMost common stuff is screen repairs and battery replacements. We usually get things done same day, and most repairs come with a warranty. Walk-ins are totally fine too!\n\nWhat's going on with your phone?",
        "We fix all kinds of phone stuff! Screens, batteries, charging ports, water damage, cameras, speakers, buttons, back glass, software problems - pretty much anything.\n\nScreen replacements are probably what we do most, but batteries are super common too. Most stuff we can get done same day, and we warranty our work. You can just walk in or make an appointment.\n\nWhat's wrong with your phone?",
        "Yeah, we handle pretty much everything! Screens, batteries, charging ports, water damage, cameras, speakers, buttons, back glass, software issues, data recovery - all of it.\n\nWe're usually pretty quick - most repairs we can do same day. And we warranty our work. Walk-ins are cool, or we can schedule you.\n\nWhat's the issue with your phone?",
        "Oh yeah, we fix pretty much anything! Screens, batteries, charging ports, water damage, cameras, speakers, buttons, back glass, software stuff - all of it.\n\nScreens and batteries are what we do most, but we handle everything. Usually we can get it done same day, and most repairs have a warranty. You can walk in or we can set you up with an appointment.\n\nWhat's wrong with your phone?",
        "Yeah, we do all kinds of repairs! Screens, batteries, charging ports, water damage, cameras, speakers, buttons, back glass, software problems - you name it.\n\nWe're pretty quick - most stuff we can do same day. And yeah, we warranty our work. Walk-ins are fine, or we can schedule you.\n\nWhat's going on with your phone?"
    ],
    contact: [
        "Yeah, sure! What phone do you have and what's wrong with it? Once I know that, I can get you scheduled.",
        "No problem! What phone are you working with and what needs fixing?",
        "Alright, so what phone do you have and what's the issue? I'll get you set up.",
        "Sure thing! What phone do you have and what's broken? I'll get you scheduled.",
        "Yeah, I can help! What phone are you working with and what needs fixing?",
        "No worries! What phone do you have and what's the problem? I'll get you set up."
    ],
    location: [
        `We're located at the Pen Centre, 221 Glendale Avenue, St. Catharines, ON L2T 2K9. We're open Monday-Saturday, 9AM-7PM. Want me to show you on the map?`,
        `Yeah, we're at the Pen Centre, 221 Glendale Avenue, St. Catharines. You can walk in anytime Monday-Saturday, 9AM-7PM. I can pull up a map for you if you want!`,
        `Our shop is at the Pen Centre, 221 Glendale Avenue, St. Catharines, ON L2T 2K9. We're here Monday-Saturday, 9AM-7PM. Need directions? I can show you on the map!`,
        `Yeah, we're at the Pen Centre, 221 Glendale Avenue, St. Catharines, ON L2T 2K9. We're here Monday through Saturday, 9AM to 7PM. Want me to show you where we are on the map?`,
        `Our shop's at the Pen Centre, 221 Glendale Avenue, St. Catharines. We're open Monday-Saturday, 9AM-7PM. I can pull up a map if you need directions!`,
        `Yeah, we're at the Pen Centre, 221 Glendale Avenue, St. Catharines, ON L2T 2K9. Monday-Saturday, 9AM-7PM. Need directions? I can show you on the map!`
    ],
    bargaining: [
        (phone, service, price) => {
            const serviceName = service === 'screen' ? 'screen repair' : service === 'battery' ? 'battery replacement' : service === 'charging' ? 'charging port fix' : 'repair';
            return `I totally get it - everyone's trying to save money these days! But honestly, our prices are already pretty competitive for what you're getting.\n\nFor your ${phone}, that ${serviceName} at ${price.price} includes quality parts that match the original, a ${price.warranty} warranty, and we'll have it done in about ${price.time}. Plus, if something goes wrong, we'll fix it - no questions asked.\n\nI know it might seem like a lot, but you're paying for quality work and peace of mind. Want me to schedule you in?`;
        },
        (phone, service, price) => {
            const serviceName = service === 'screen' ? 'screen repair' : service === 'battery' ? 'battery replacement' : service === 'charging' ? 'charging port fix' : 'repair';
            return `Yeah, I hear you! But honestly, our prices are already pretty fair. For ${price.price}, you're getting quality parts, expert work, and a ${price.warranty} warranty.\n\nI've seen places that charge less, but then you're getting cheap parts that break in a few months, or they don't warranty their work. With us, if something goes wrong, we'll take care of it.\n\nThe price is what it is because we use good parts and stand behind our work. Still want to get it fixed?`;
        },
        (phone, service, price) => {
            const serviceName = service === 'screen' ? 'screen repair' : service === 'battery' ? 'battery replacement' : service === 'charging' ? 'charging port fix' : 'repair';
            return `I get it, everyone wants a deal! But here's the thing - that ${price.price} for your ${phone} ${serviceName} is already a good price. We use quality parts that'll last, and you get a ${price.warranty} warranty on top of that.\n\nYou could go somewhere cheaper, but you'll probably end up paying more in the long run when it breaks again. With us, you're paying for quality and we'll make sure it's done right.\n\nWant to schedule an appointment?`;
        },
        (phone, service, price) => {
            const serviceName = service === 'screen' ? 'screen repair' : service === 'battery' ? 'battery replacement' : service === 'charging' ? 'charging port fix' : 'repair';
            return `Oh man, I wish I could! But our prices are already pretty tight. For ${price.price}, you're getting quality parts, professional work, and a ${price.warranty} warranty.\n\nHere's the thing - we could charge less, but then we'd have to use cheaper parts that don't last as long. We'd rather do it right the first time and stand behind our work.\n\nThe price is what it is, but you're getting your money's worth. Still interested?`;
        },
        (phone, service, price) => {
            const serviceName = service === 'screen' ? 'screen repair' : service === 'battery' ? 'battery replacement' : service === 'charging' ? 'charging port fix' : 'repair';
            return `Yeah, I totally understand wanting to save some money! But honestly, ${price.price} for your ${phone} ${serviceName} is already a fair price. You're getting quality parts, expert installation, and a ${price.warranty} warranty.\n\nI know it might seem like a lot, but think about it - you're paying for quality work that'll last. If we used cheaper parts, you'd probably be back here in a few months paying again.\n\nWant me to schedule you in?`;
        },
        (phone, service, price) => {
            const serviceName = service === 'screen' ? 'screen repair' : service === 'battery' ? 'battery replacement' : service === 'charging' ? 'charging port fix' : 'repair';
            return `I hear you, but our prices are already pretty competitive! For ${price.price}, you're getting quality parts, professional service, and a ${price.warranty} warranty on your ${phone} ${serviceName}.\n\nThe way I see it, you can pay less somewhere else and risk getting cheap parts, or pay our price and know it's done right with a warranty. Up to you!\n\nStill want to get it fixed?`;
        },
        (phone, service, price) => {
            const serviceName = service === 'screen' ? 'screen repair' : service === 'battery' ? 'battery replacement' : service === 'charging' ? 'charging port fix' : 'repair';
            return `Oh, I wish I could help you out with that! But honestly, ${price.price} is already a good deal for what you're getting. Quality parts, expert work, ${price.warranty} warranty - the whole package.\n\nI know it might seem expensive, but you're paying for quality and peace of mind. If something goes wrong, we'll fix it. That's worth something, right?\n\nWant to schedule an appointment?`;
        },
        (phone, service, price) => {
            const serviceName = service === 'screen' ? 'screen repair' : service === 'battery' ? 'battery replacement' : service === 'charging' ? 'charging port fix' : 'repair';
            return `Yeah, I get that! But here's the deal - our prices are already pretty fair. For your ${phone}, that ${serviceName} at ${price.price} includes quality parts, professional installation, and a ${price.warranty} warranty.\n\nYou could find someone cheaper, but then you're rolling the dice on quality. With us, you know it's done right and we'll stand behind it.\n\nThe price is what it is, but you're getting quality work. Still want to move forward?`;
        }
    ],
    appointmentStatus: [
        async (userAppointments) => {
            if (!userAppointments || userAppointments.length === 0) {
                return "I don't see any appointments scheduled for you. Would you like to schedule one?";
            }
            
            const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
            const todayAppointments = userAppointments.filter(apt => 
                apt.day && apt.day.toLowerCase() === today.toLowerCase() && apt.status !== 'cancelled'
            );
            
            if (todayAppointments.length > 0) {
                const apt = todayAppointments[0];
                const serviceName = apt.serviceType === 'screen' ? 'Screen Repair' : 
                                  apt.serviceType === 'battery' ? 'Battery Replacement' :
                                  apt.serviceType === 'charging' ? 'Charging Port Repair' :
                                  apt.serviceType === 'water' ? 'Water Damage Repair' : 'Phone Repair';
                
                return `Yeah! You have an appointment today for ${serviceName} on your ${apt.phoneModel || 'phone'}.\n\n📋 Details:\n• Time: ${apt.timeSlot || 'Not specified'}\n• Service: ${serviceName}\n• Phone: ${apt.phoneModel || 'Not specified'}\n• Price: ${apt.price || 'Not specified'}\n• Status: ${apt.status || 'Scheduled'}\n\n📍 We're at 221 Glendale Avenue, St. Catharines, ON L2T 2K9 (Pen Centre). See you soon!`;
            }
            
            const upcomingAppointments = userAppointments.filter(apt => apt.status !== 'cancelled' && apt.status !== 'completed');
            if (upcomingAppointments.length > 0) {
                const apt = upcomingAppointments[0];
                const serviceName = apt.serviceType === 'screen' ? 'Screen Repair' : 
                                  apt.serviceType === 'battery' ? 'Battery Replacement' :
                                  apt.serviceType === 'charging' ? 'Charging Port Repair' :
                                  apt.serviceType === 'water' ? 'Water Damage Repair' : 'Phone Repair';
                
                return `You don't have an appointment today, but you do have one coming up:\n\n📋 Next Appointment:\n• Day: ${apt.day || 'Not specified'}\n• Time: ${apt.timeSlot || 'Not specified'}\n• Service: ${serviceName}\n• Phone: ${apt.phoneModel || 'Not specified'}\n\nWant to reschedule or check on anything else?`;
            }
            
            return "I don't see any upcoming appointments for you. Would you like to schedule one?";
        },
        async (userAppointments) => {
            if (!userAppointments || userAppointments.length === 0) {
                return "I don't see any appointments in the system for you. Want to schedule one?";
            }
            
            const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
            const todayAppointments = userAppointments.filter(apt => 
                apt.day && apt.day.toLowerCase() === today.toLowerCase() && apt.status !== 'cancelled'
            );
            
            if (todayAppointments.length > 0) {
                const apt = todayAppointments[0];
                return `Yep! You're scheduled for today at ${apt.timeSlot || 'your scheduled time'}. We're here at the Pen Centre, 221 Glendale Avenue, St. Catharines. See you then!`;
            }
            
            return "You don't have an appointment scheduled for today. Would you like to make one?";
        }
    ],
    pickupTime: [
        async (userAppointments) => {
            if (!userAppointments || userAppointments.length === 0) {
                return "I don't see any appointments or repairs in progress for you. Have you dropped off your phone for repair?";
            }
            
            // Check for completed appointments
            const completedAppointments = userAppointments.filter(apt => 
                apt.status === 'completed' || apt.status === 'ready'
            );
            
            if (completedAppointments.length > 0) {
                const apt = completedAppointments[0];
                const serviceName = apt.serviceType === 'screen' ? 'Screen Repair' : 
                                  apt.serviceType === 'battery' ? 'Battery Replacement' :
                                  apt.serviceType === 'charging' ? 'Charging Port Repair' :
                                  apt.serviceType === 'water' ? 'Water Damage Repair' : 'Phone Repair';
                
                return `Great news! Your ${serviceName} on your ${apt.phoneModel || 'phone'} is ready for pickup!\n\n✅ Your phone is ready!\n📱 Phone: ${apt.phoneModel || 'Not specified'}\n🔧 Service: ${serviceName}\n💰 Price: ${apt.price || 'Not specified'}\n\n📍 You can pick it up at:\n221 Glendale Avenue, St. Catharines, ON L2T 2K9 (Pen Centre)\n🕒 We're open Monday-Saturday, 9AM-7PM\n\nJust come by whenever works for you!`;
            }
            
            // Check for in-progress appointments
            const inProgressAppointments = userAppointments.filter(apt => 
                apt.status === 'in-progress' || apt.status === 'repairing'
            );
            
            if (inProgressAppointments.length > 0) {
                const apt = inProgressAppointments[0];
                const serviceName = apt.serviceType === 'screen' ? 'Screen Repair' : 
                                  apt.serviceType === 'battery' ? 'Battery Replacement' :
                                  apt.serviceType === 'charging' ? 'Charging Port Repair' :
                                  apt.serviceType === 'water' ? 'Water Damage Repair' : 'Phone Repair';
                
                return `Your ${serviceName} on your ${apt.phoneModel || 'phone'} is currently being worked on.\n\n⏳ Status: In Progress\n🔧 Service: ${serviceName}\n📱 Phone: ${apt.phoneModel || 'Not specified'}\n⏱️ Estimated Time: ${apt.time || '30-60 minutes'}\n\nWe'll let you know as soon as it's ready! Usually takes about ${apt.time || '30-60 minutes'}. You can check back with me later, or we'll contact you when it's done.`;
            }
            
            // Check for scheduled appointments
            const scheduledAppointments = userAppointments.filter(apt => 
                apt.status === 'scheduled' || apt.status === 'pending'
            );
            
            if (scheduledAppointments.length > 0) {
                const apt = scheduledAppointments[0];
                return `I see you have an appointment scheduled, but your phone hasn't been dropped off yet.\n\n📅 Your appointment is on ${apt.day || 'your scheduled day'} at ${apt.timeSlot || 'your scheduled time'}.\n\nOnce you bring your phone in and we start the repair, I can give you an update on when it'll be ready for pickup!`;
            }
            
            return "I don't see any repairs in progress or ready for pickup. Have you scheduled an appointment or dropped off your phone?";
        },
        async (userAppointments) => {
            if (!userAppointments || userAppointments.length === 0) {
                return "I don't have any records of your phone being here. Did you drop it off for repair?";
            }
            
            const readyAppointments = userAppointments.filter(apt => 
                apt.status === 'completed' || apt.status === 'ready'
            );
            
            if (readyAppointments.length > 0) {
                const apt = readyAppointments[0];
                return `Yes! Your phone is ready for pickup right now!\n\n✅ Ready for Pickup\n📱 ${apt.phoneModel || 'Your phone'}\n🔧 ${apt.serviceType === 'screen' ? 'Screen Repair' : apt.serviceType === 'battery' ? 'Battery Replacement' : apt.serviceType === 'charging' ? 'Charging Port Repair' : 'Repair'}\n\n📍 Come by anytime during our hours:\n221 Glendale Avenue, St. Catharines, ON L2T 2K9 (Pen Centre)\n🕒 Monday-Saturday, 9AM-7PM\n\nSee you soon!`;
            }
            
            const inProgress = userAppointments.filter(apt => 
                apt.status === 'in-progress' || apt.status === 'repairing'
            );
            
            if (inProgress.length > 0) {
                const apt = inProgress[0];
                return `Your phone is still being worked on. We're working on it now - should be ready in about ${apt.time || '30-60 minutes'}. I'll let you know as soon as it's done!`;
            }
            
            return "I don't see your phone as ready for pickup yet. Is it currently being repaired, or have you scheduled an appointment?";
        }
    ],
    default: [
        "Hmm, can you tell me a bit more? What phone do you have and what's going on with it?",
        "Yeah, I can help with that! What phone model are you working with and what's the problem?",
        "Sure thing! What phone do you have and what needs to be fixed?",
        "Oh, okay. Can you give me a bit more info? What phone do you have and what's wrong with it?",
        "Yeah, I can help! What phone are you working with and what's the issue?",
        "Sure! What phone do you have and what needs fixing?",
        "Hmm, I'm not totally sure what you mean. What phone do you have and what's going on with it?",
        "Yeah, I can help with that! Just need to know what phone you have and what's broken."
    ]
};
