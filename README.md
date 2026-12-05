# E-commerce API (Node.js)

A REST API for an online store. It handles users, login, categories, brands, subcategories, and products. It is built with Express and MongoDB.

The E-comerce-Store frontend calls this API at https://am-store-api.vercel.app/api/v1

## Features

- Sign up, log in, and get a JSON Web Token (JWT)
- Forgot password: sends a reset code by email, checks it, then sets a new password
- Three roles: `user`, `manager`, and `admin`
- User management for admins and managers, plus a profile route and a change-password route
- Categories, subcategories, brands, and products with create, read, update, and delete
- Reading categories, brands, and products is public. Writing needs an admin or manager token.
- Product list with filter, sort, search, field selection, and pagination
- Image upload for products, categories, brands, and users (resized to JPEG in `uploads/`)
- Input checks, a seed script for sample products, and a Postman collection

## Tech stack

Node.js 18, Express 4, MongoDB with Mongoose 8, JWT, bcrypt, Multer, Sharp, Nodemailer, express-validator.

## Getting started

Prerequisites: Node.js 18 and npm, and a MongoDB database.

The app reads `config.env` in the project root. Set `PORT` (default 3001), `NODE_ENV`, `DB_URL` (MongoDB connection string), `DEPLOYMENT_URL` (public base URL for image links), `SECRET_KEY_JWT`, and `EXPIRESIN_JWT` (for example, `90d`).

Reset-code emails are sent from the Gmail account set in `utils/sendEmail.js`. Change it to your own account first.

```bash
npm install
npm run start:dev    # with nodemon
npm start            # plain node
npm run start:prod   # with NODE_ENV=production
```

To load the sample products, run the seeder from its own folder so the paths work:

```bash
cd utils/dummyData
node seeder.js -i    # add the products
node seeder.js -d    # delete all products
```

All routes start with `/api/v1/`.

## Project structure

- `app.js`: server setup and routes
- `config/`, `controllers/`, `middlewares/`, `models/`, `routes/`, `utils/`

## Author

Andrew Melad: https://github.com/AndrewMelad108
