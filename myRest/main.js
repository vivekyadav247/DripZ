const express = require("express");
const app = express();
const path = require("path");
const cors = require("cors");
const mongoose = require("mongoose");
const puppeteer = require("puppeteer");
require("dotenv").config();

// Import API helpers
const { cleanHTML } = require("./api/htmlCleaner.js");
const { getScrappingAttributes } = require("./api/scrapperAI.js");
const {
  generateRecommendation,
  cleanProducts,
} = require("./api/recommenderAI.js");

// Import routes
const authRoutes = require("./routes/authRoutes");
const styleRoutes = require("./routes/styleRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/style", styleRoutes);
app.use("/api/recommendations", recommendationRoutes);

let attributes = {
  amazon: {
    url: "https://www.amazon.com/s?k=**",
    baseURL: "https://www.amazon.com",
    parent: ".sg-col-inner",
    productName: "h2.a-size-base-plus",
    price: ".a-price",
    rating: "i.a-icon-star-mini",
    imageLink: "img.s-image",
    link: "a.a-link-normal",
    description: null,
  },
  myntra: {
    url: "https://www.myntra.com/**?rawQuery=**",
    baseURL: "https://www.myntra.com",
    parent: ".product-base",
    productName: ".product-product",
    price: ".product-discountedPrice",
    rating: ".product-ratingsContainer > span:first-child",
    imageLink: "img.img-responsive",
    link: "a[href]",
    description: null,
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

app.get("/recommendations", async (req, res) => {
  try {
    const { q } = req.query;
    let products = [];
    console.log("User Requested for ", q);
    if (!q) {
      res.status(409);
      return res.send("Invalid Request");
    }

    const recommendationJSON = await generateRecommendation(q);

    const browser = await puppeteer.launch({ headless: true });

    const page = await browser.newPage();
    for (let i = 1; i < 2; i++) {
      for (let key in recommendationJSON) {
        const url = `${attributes[sites[i]].url}`.replaceAll(
          "**",
          q.replaceAll(" ", "%20")+" "+recommendationJSON[key]
        );

        const cleanedHTML = await cleanHTML(url);

        if (!attributes[sites[i]].parent)
          attributes[sites[i]] = {
            ...attributes[sites[i]],
            ...(await getScrappingAttributes(
              cleanedHTML.substring(
                cleanedHTML.length / 4,
                (cleanedHTML.length * 3) / 4
              )
            )),
          };
        let {
          parent,
          productName,
          price,
          link,
          imageLink,
          rating,
          description,
        } = attributes[sites[i]];
        await page.setContent(cleanedHTML, { waitUntil: "domcontentloaded" });
        console.log(attributes);

        current_type_product = await page.$$eval(
          parent, // parent selector
          (items, selectors, baseURL) =>
            items.map((item) => {
              let rawLink = item
                .querySelector(selectors.link)
                ?.getAttribute("href");

              return {
                title: item.querySelector(selectors.productName)?.innerText,
                price: item.querySelector(selectors.price)?.innerText,
                rating: item.querySelector(selectors.rating)?.innerText,
                link: rawLink
                  ? rawLink.startsWith("http")
                    ? rawLink
                    : baseURL + rawLink
                  : null,
                imageLink: item.querySelector(selectors.imageLink)?.src,
                description: item.querySelector(selectors.description)
                  ?.innerText,
              };
            }),
          {
            productName,
            price,
            rating,
            link,
            imageLink,
            description,
          },
            attributes[sites[i]].baseURL
        );

        products.push(
          ...(await cleanProducts(current_type_product).slice(0, 5))
        );
      }
    }
    await browser.close();
    res.send(products);
  } catch (err) {
    console.log("Something Went Wrong", err);
    res.send("Something Went Wrong");
  }
});

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/dripzapp')
  .then(() => {
    console.log('MongoDB connected');
    
    // Start server after database connection
    const PORT = process.env.PORT || 3301;
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });
