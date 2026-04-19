# OrderIt - Full-Stack MERN Food Delivery App

OrderIt is a full-stack MERN food delivery platform with:

- JWT auth in HTTP-only cookies
- Restaurant discovery with search/filter/sort/pagination
- Menu browsing grouped by categories
- Single-restaurant cart rules
- Stripe checkout flow and post-payment order creation
- Password reset via Nodemailer (Mailtrap)
- Cloudinary image uploads for avatars/food images

## Tech Stack

- Backend: Node.js, Express, MongoDB, Mongoose
- Frontend: React (Vite), React Router DOM, Redux Toolkit
- Auth: JWT + bcryptjs
- Payments: Stripe Checkout
- Styling: Bootstrap + custom CSS + FontAwesome

## Project Structure

```
OrderIt/
  backend/
  frontend/
  package.json
```

## Setup

1. Install dependencies:

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

2. Create backend environment:

- Copy `backend/config/config.env.example` to `backend/config/config.env`
- Fill MongoDB, JWT, Mailtrap, Cloudinary, Stripe keys

3. Create frontend environment:

- Copy `frontend/.env.example` to `frontend/.env`

4. Seed initial data:

```bash
npm run seed
```

5. Run backend + frontend concurrently:

```bash
npm run dev
```

If ports are already occupied from previous runs, use:

```bash
npm run dev:clean
```

## API Routes

- Users: `/api/v1/users`
- Restaurants: `/api/v1/restaurants`
- Menus: `/api/v1/menus`
- Cart: `/api/v1/cart`
- Orders: `/api/v1/orders`
- Payment: `/api/v1/payment`

## Seeder

Seeder script is available at `backend/seeder/seedDB.js` and reads:

- `backend/data/restaurants.json`
- `backend/data/foodItems.json`

It clears and repopulates `Restaurant`, `FoodItem`, and `Menu` collections.
