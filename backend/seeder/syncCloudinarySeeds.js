import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { v2 as cloudinary } from "cloudinary";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "..", "config", "config.env") });

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const restaurantsPath = path.join(__dirname, "..", "data", "restaurants.json");
const foodItemsPath = path.join(__dirname, "..", "data", "foodItems.json");

const readJson = (filePath) => JSON.parse(fs.readFileSync(filePath, "utf-8"));
const writeJson = (filePath, data) => {
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf-8");
};

const normalizePublicId = (publicId) => {
  if (!publicId) return "";
  const last = publicId.split("/").pop() || publicId;
  return last.toLowerCase().replace(/[_\s]+/g, "-");
};

const normalizeName = (name) => (name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-");

const fetchAllImages = async () => {
  const assets = [];
  let nextCursor;

  do {
    const result = await cloudinary.search
      .expression("resource_type:image")
      .sort_by("created_at", "desc")
      .max_results(100)
      .next_cursor(nextCursor)
      .execute();

    assets.push(...(result.resources || []));
    nextCursor = result.next_cursor;
  } while (nextCursor);

  return assets;
};

const chooseBestMatch = (assets, targetName, usedIds) => {
  const slug = normalizeName(targetName);

  const strictMatch = assets.find(
    (asset) => !usedIds.has(asset.public_id) && normalizePublicId(asset.public_id).includes(slug)
  );
  if (strictMatch) return strictMatch;

  return assets.find((asset) => !usedIds.has(asset.public_id));
};

const toImageObject = (asset) => ({
  public_id: asset.public_id,
  url: asset.secure_url
});

const syncSeeds = async () => {
  if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    throw new Error("Cloudinary credentials missing in backend/config/config.env");
  }

  const restaurants = readJson(restaurantsPath);
  const foodItems = readJson(foodItemsPath);
  const allImages = await fetchAllImages();

  if (!allImages.length) {
    throw new Error("No Cloudinary images found. Upload images first and try again.");
  }

  const usedIds = new Set();
  let mappedRestaurants = 0;
  let mappedFoodItems = 0;

  for (const restaurant of restaurants) {
    const match = chooseBestMatch(allImages, restaurant.name, usedIds);
    if (!match) continue;

    restaurant.images = [toImageObject(match)];
    usedIds.add(match.public_id);
    mappedRestaurants += 1;
  }

  for (const entry of foodItems) {
    const match = chooseBestMatch(allImages, entry.item?.name, usedIds);
    if (!match) continue;

    entry.item.images = [toImageObject(match)];
    usedIds.add(match.public_id);
    mappedFoodItems += 1;
  }

  writeJson(restaurantsPath, restaurants);
  writeJson(foodItemsPath, foodItems);

  console.log(`Synced restaurant images: ${mappedRestaurants}/${restaurants.length}`);
  console.log(`Synced food item images: ${mappedFoodItems}/${foodItems.length}`);
  console.log("Updated backend/data/restaurants.json and backend/data/foodItems.json");
};

syncSeeds()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Failed to sync Cloudinary images:", error.message);
    process.exit(1);
  });
