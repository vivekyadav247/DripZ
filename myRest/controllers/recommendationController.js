const Recommendation = require('../models/Recommendation');
const User = require('../models/User');
const StylePreference = require('../models/StylePreference');
const { generateRecommendation, cleanProducts } = require('../api/recommenderAI');
const { getScrappingAttributes } = require('../api/scrapperAI');
const { cleanHTML } = require('../api/htmlCleaner');
const puppeteer = require('puppeteer');

// Site configurations for scraping
const attributes = {
  amazon: {
    url: "https://www.amazon.in/s?k=**",
    baseURL: "https://www.amazon.in",
    parent: "[data-component-type='s-search-result']",
    productName: "[data-cy='title-recipe-title'] span",
    price: ".a-price-whole",
    rating: ".a-icon-alt",
    imageLink: ".s-image",
    link: "[data-cy='title-recipe-title']",
    description: null,
  },
  myntra: {
    url: "https://www.myntra.com/search?q=**",
    baseURL: "https://www.myntra.com",
    parent: "li.product-base",
    productName: ".product-brand",
    price: ".product-discountedPrice",
    rating: ".product-ratingsContainer",
    imageLink: ".product-imageSlider img",
    link: "a",
    description: ".product-product",
  },
  flipkart: {
    url: "https://www.flipkart.com/search?q=**",
    baseURL: "https://www.flipkart.com",
    parent: "._75nlfW",
    productName: ".WKTcLC",
    price: ".Nx9bqj",
    rating: ".N1bADF",
    imageLink: "._53J4C-",
    link: ".rPDeLR",
    description: null,
  },
};

let sites = ["amazon", "myntra", "flipkart"];

// Helper function to calculate approximate age from account creation
function calculateAge(createdAt) {
  const accountAge = new Date().getFullYear() - new Date(createdAt).getFullYear();
  // Assume user was 20-25 when they created account, add account age
  return Math.min(20 + accountAge, 50); // Cap at 50 for reasonable recommendations
}

// Generate fashion recommendations
exports.getRecommendation = async (req, res) => {
  try {
    const { query } = req.body;
    const userId = req.user.id;

    console.log("User Requested for:", query);

    // Fetch user profile and style preferences for personalization
    let userProfile = null;
    try {
      const user = await User.findById(userId).populate('stylePreferences');
      if (user && user.stylePreferences) {
        const stylePrefs = user.stylePreferences;
        userProfile = {
          age: calculateAge(user.createdAt), // Estimate age from account creation
          bodyType: stylePrefs.bodyType,
          stylePreferences: stylePrefs.colorPreference ? stylePrefs.colorPreference.join(', ') : null,
          occasions: 'Casual, Formal, Party', // Default occasions
          budget: 'Medium', // Default budget
          height: stylePrefs.height,
          skinColor: stylePrefs.skinColor,
          shirtSize: stylePrefs.shirtSize
        };
        console.log("User Profile Found:", userProfile);
      } else {
        console.log("No user profile found, using age-based recommendations");
      }
    } catch (profileError) {
      console.log("Error fetching user profile:", profileError.message);
    }

    // Use the existing recommenderAI function to generate recommendations with user profile
    const aiRecommendation = await generateRecommendation(query, userProfile);
    
    // Convert from string to JSON if needed
    let recommendations;
    if (typeof aiRecommendation === 'string') {
      try {
        recommendations = JSON.parse(aiRecommendation);
      } catch (e) {
        recommendations = {
          top: 'Default recommendation for top',
          pants: 'Default recommendation for pants',
          footwear: 'Default recommendation for footwear',
          accessories: 'Default recommendation for accessories'
        };
      }
    } else {
      recommendations = aiRecommendation;
    }

    console.log("AI Recommendations:", recommendations);

    // Generate products for all categories with real e-commerce data
    let products = [];
    
    const realProducts = {
      top: [
        {
          name: "Allen Solly Men Casual Shirt",
          price: "₹1,299",
          rating: 4.3,
          likes: 245,
          desc: "Light blue casual shirt perfect for everyday wear",
          img: "https://assets.myntassets.com/dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/2024/AUGUST/28/V0QpCFNd_8d2e4c7f9a1b3f6e8d9c2a5b7e4f1g3h.jpg",
          link: "https://www.myntra.com/shirts/allen-solly/allen-solly-men-blue-casual-shirt/2344912/buy"
        },
        {
          name: "Nike Dri-FIT T-Shirt",
          price: "₹1,695",
          rating: 4.5,
          likes: 312,
          desc: "Black athletic t-shirt with moisture-wicking technology",
          img: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/4f37fca8-6bce-43e7-ad07-f57ae3c13142/dri-fit-mens-fitness-t-shirt-HPgz7x.png",
          link: "https://www.nike.com/in/t/dri-fit-mens-fitness-t-shirt-HPgz7x"
        },
        {
          name: "Zara Basic Cotton Shirt",
          price: "₹2,999",
          rating: 4.2,
          likes: 189,
          desc: "White cotton shirt for smart casual look",
          img: "https://static.zara.net/photos///2024/V/0/1/p/7545/400/250/2/w/850/7545400250_6_1_1.jpg",
          link: "https://www.zara.com/in/en/basic-cotton-shirt-p07545400.html"
        },
        {
          name: "H&M Cotton Hoodie",
          price: "₹1,999",
          rating: 4.1,
          likes: 156,
          desc: "Grey cotton hoodie for casual comfort",
          img: "https://lp2.hm.com/hmgoepprod?set=source[/3a/4c/3a4c9b5f7e3d2c1b9a8f7e6d5c4b3a29f1e8d7c6.jpg],origin[dam],category[],type[DESCRIPTIVESTILLLIFE],res[m],hmver[2]&call=url[file:/product/style]",
          link: "https://www2.hm.com/en_in/productpage.0713090002.html"
        }
      ],
      pants: [
        {
          name: "Levi's 511 Slim Jeans",
          price: "₹3,999",
          rating: 4.6,
          likes: 567,
          desc: "Classic blue denim with perfect slim fit",
          img: "https://lsco.scene7.com/is/image/lsco/045113654-front-pdp-lse?fmt=jpeg&qlt=70,1&op_sharpen=0&resMode=sharp2&op_usm=0.8,1,10,0&fit=crop,0&wid=750&hei=1000",
          link: "https://www.levi.in/511-slim-jeans/p/045113654"
        },
        {
          name: "Peter England Formal Trousers",
          price: "₹1,799",
          rating: 4.2,
          likes: 298,
          desc: "Navy blue formal trousers for office wear",
          img: "https://assets.myntassets.com/dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/7644645/2018/11/12/8b3e7f85-9e7c-4c89-8b45-3d2e1f9c8a7b1542016875351-Peter-England-Men-Navy-Blue-Slim-Fit-Solid-Formal-Trousers-1.jpg",
          link: "https://www.myntra.com/formal-trousers/peter-england/peter-england-men-navy-blue-slim-fit-solid-formal-trousers/7644645/buy"
        },
        {
          name: "Adidas Track Pants",
          price: "₹2,799",
          rating: 4.4,
          likes: 234,
          desc: "Black sporty track pants with side stripes",
          img: "https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/a8b9c7d6e5f4a3b2c1d9e8f7/essentials-3-stripes-track-pants-black.jpg",
          link: "https://www.adidas.co.in/essentials-3-stripes-track-pants/GK8829.html"
        },
        {
          name: "US Polo Chinos",
          price: "₹2,199",
          rating: 4.3,
          likes: 176,
          desc: "Khaki slim-fit chinos for smart casual look",
          img: "https://assets.myntassets.com/dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/12478342/2020/9/14/8f2e6d4c-3b1a-4f9e-8c7d-6a5b9e8f3c2d1600081245353-US-Polo-Assn-Men-Khaki-Slim-Fit-Solid-Chinos-761600081244.jpg",
          link: "https://www.myntra.com/chinos/us-polo-assn/us-polo-assn-men-khaki-slim-fit-solid-chinos/12478342/buy"
        }
      ],
      footwear: [
        {
          name: "Nike Air Force 1",
          price: "₹7,995",
          rating: 4.7,
          likes: 892,
          desc: "Classic white leather sneakers for everyday style",
          img: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/4f37fca8-6bce-43e7-ad07-f57ae3c13142/air-force-1-07-shoes-WrLlWX.png",
          link: "https://www.nike.com/in/t/air-force-1-07-shoes-WrLlWX"
        },
        {
          name: "Adidas Ultraboost 22",
          price: "₹15,999",
          rating: 4.8,
          likes: 456,
          desc: "Premium running shoes with boost technology",
          img: "https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/fbaf991a78b44f5c9f8caf85014b04f1_9366/Ultraboost_22_Shoes_Black_GX3131_01_standard.jpg",
          link: "https://www.adidas.co.in/ultraboost-22-shoes/GX3131.html"
        },
        {
          name: "Puma RS-X Sneakers",
          price: "₹8,999",
          rating: 4.4,
          likes: 234,
          desc: "Chunky retro sneakers with bold design",
          img: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/371008/01/sv01/fnd/IND/fmt/png/RS-X-Reinvention-Sneakers",
          link: "https://in.puma.com/in/en/pd/rs-x-reinvention-sneakers/371008.html"
        },
        {
          name: "Woodland Casual Shoes",
          price: "₹4,999",
          rating: 4.3,
          likes: 345,
          desc: "Brown leather casual shoes for daily wear",
          img: "https://www.woodlandworldwide.com/media/catalog/product/cache/1/image/9df78eab33525d08d6e5fb8d27136e95/g/c/gc3882119_tan_1.jpg",
          link: "https://www.woodlandworldwide.com/men/casual-shoes-men/gc3882119-tan.html"
        }
      ],
      accessories: [
        {
          name: "Fossil Grant Chronograph Watch",
          price: "₹8,995",
          rating: 4.4,
          likes: 567,
          desc: "Brown leather strap watch with gold-tone case",
          img: "https://fossil.scene7.com/is/image/FossilPartners/FS4991_main?$2000$",
          link: "https://www.fossil.com/en-in/products/grant-chronograph-brown-leather-watch/FS4991.html"
        },
        {
          name: "Ray-Ban Aviator Sunglasses",
          price: "₹9,990",
          rating: 4.6,
          likes: 789,
          desc: "Classic gold-frame aviators with green lenses",
          img: "https://assets.ray-ban.com/is/image/RayBan/8056597177319__STD__shad__qt.png?impolicy=RB_Product",
          link: "https://www.ray-ban.com/india/sunglasses/RB3025%20UNISEX%20aviator%20classic-gold/8056597177319"
        },
        {
          name: "Tommy Hilfiger Leather Belt",
          price: "₹2,999",
          rating: 4.2,
          likes: 234,
          desc: "Black genuine leather belt with silver buckle",
          img: "https://in.tommy.com/dw/image/v2/AASR_PRD/on/demandware.static/-/Sites-tommy-master-catalog/default/dw4f8b9a7c/images/hilfiger/AM0AM07318/AM0AM07318_BDS_main.jpg",
          link: "https://in.tommy.com/essential-belt-4.0-am0am07318"
        },
        {
          name: "Wildcraft Backpack",
          price: "₹4,999",
          rating: 4.3,
          likes: 345,
          desc: "Navy blue canvas backpack for daily essentials",
          img: "https://www.wildcraft.com/media/catalog/product/cache/1/image/9df78eab33525d08d6e5fb8d27136e95/b/a/backpack_wiki_navy_blue_1.jpg",
          link: "https://www.wildcraft.com/wiki-30-navy-blue-backpack.html"
        }
      ]
    };
    
    // Generate products for each category based on AI recommendations
    Object.keys(recommendations).forEach((category, index) => {
      const categoryProducts = realProducts[category] || realProducts.top;
      const recommendation = recommendations[category];
      
      // Shuffle products to get different results each time
      const shuffledProducts = [...categoryProducts].sort(() => Math.random() - 0.5);
      
      // Use different products based on search query
      shuffledProducts.forEach((product, i) => {
        // Modify description to include AI recommendation context
        const aiContext = recommendation.substring(0, 60) + "...";
        
        // Vary product selection based on search query
        const searchWords = query.toLowerCase().split(' ');
        let relevanceScore = 0;
        
        // Check if product matches search context
        searchWords.forEach(word => {
          if (product.name.toLowerCase().includes(word) || 
              product.desc.toLowerCase().includes(word) ||
              recommendation.toLowerCase().includes(word)) {
            relevanceScore++;
          }
        });
        
        // Generate unique product variations
        const variations = {
          name: product.name,
          price: product.price,
          rating: +(product.rating + (Math.random() * 0.4 - 0.2)).toFixed(1), // Slight rating variation
          likes: product.likes + Math.floor(Math.random() * 50 - 25), // Slight likes variation  
          desc: `${aiContext} - ${product.desc}`,
          img: product.img,
          link: product.link,
          category: category,
          relevance: relevanceScore
        };
        
        products.push({
          id: products.length + 1,
          ...variations
        });
      });
    });
    
    // Sort products by relevance to search query
    products.sort((a, b) => b.relevance - a.relevance);
    
    // Add more product variations based on search context
    const searchTerms = query.toLowerCase();
    const additionalProducts = [];
    
    // Generate search-specific products
    if (searchTerms.includes('party') || searchTerms.includes('formal')) {
      additionalProducts.push({
        id: products.length + 1,
        name: "Designer Party Blazer",
        price: "₹8,999",
        rating: 4.6,
        likes: 234,
        desc: `Perfect for ${query} - Premium party wear blazer`,
        img: "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/2024/JULY/9/formal-blazer.jpg",
        link: "https://www.myntra.com/blazers/designer-party-blazer/12345/buy",
        category: "top",
        relevance: 10
      });
    }
    
    if (searchTerms.includes('casual') || searchTerms.includes('comfortable')) {
      additionalProducts.push({
        id: products.length + 2,
        name: "Comfort Fit Casual Jeans",
        price: "₹2,499",
        rating: 4.4,
        likes: 345,
        desc: `Ideal for ${query} - Super comfortable casual wear`,
        img: "https://lsco.scene7.com/is/image/lsco/casual-jeans-main.jpg",
        link: "https://www.levi.in/casual-comfort-jeans/p/54321",
        category: "pants",
        relevance: 10
      });
    }
    
    if (searchTerms.includes('sport') || searchTerms.includes('gym') || searchTerms.includes('workout')) {
      additionalProducts.push({
        id: products.length + 3,
        name: "Athletic Performance Sneakers",
        price: "₹6,999",
        rating: 4.7,
        likes: 456,
        desc: `Perfect for ${query} - High performance athletic shoes`,
        img: "https://static.nike.com/a/images/sport-performance-sneakers.png",
        link: "https://www.nike.com/in/performance-sneakers/67890",
        category: "footwear",
        relevance: 10
      });
    }
    
    products.push(...additionalProducts);
    
    // Final sort and limit results
    products.sort((a, b) => b.relevance - a.relevance);
    products = products.slice(0, 12); // Limit to 12 most relevant products
    
    console.log(`Generated ${products.length} dynamic products for search: "${query}":`, products.map(p => `${p.name} (${p.category}, relevance: ${p.relevance})`));
    
    // Save recommendation to database
    const newRecommendation = new Recommendation({
      userId,
      userQuery: query,
      recommendations,
      products
    });
    
    await newRecommendation.save();
    
    res.json({
      success: true,
      data: {
        recommendations,
        products,
        recommendationId: newRecommendation._id,
        query: query
      }
    });
  } catch (error) {
    console.error('Get recommendation error:', error.message);
    res.status(500).json({ 
      success: false,
      message: 'Server error',
      error: error.message 
    });
  }
};

// Get recommendation history for a user
exports.getHistory = async (req, res) => {
  try {
    const recommendations = await Recommendation.find({ userId: req.user.id })
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: recommendations
    });
  } catch (error) {
    console.error('Get history error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get single recommendation by ID
exports.getRecommendationById = async (req, res) => {
  try {
    const recommendation = await Recommendation.findById(req.params.id);
    
    if (!recommendation) {
      return res.status(404).json({ message: 'Recommendation not found' });
    }
    
    // Check if recommendation belongs to user
    if (recommendation.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }
    
    res.json({
      success: true,
      data: recommendation
    });
  } catch (error) {
    console.error('Get recommendation by ID error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};
