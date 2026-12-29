# Nest E-Commerce API

A RESTful E-Commerce Backend built with **NestJS, TypeScript, PostgreSQL, and TypeORM**. The project focuses on building a scalable backend architecture with authentication, role-based authorization, database relationships, and cloud-based image storage.

## 🚀 Tech Stack

- **Framework:** NestJS
- **Language:** TypeScript
- **Database:** PostgreSQL
- **ORM:** TypeORM
- **Authentication:** JWT & Bcrypt
- **Validation:** class-validator & class-transformer
- **File Upload:** Multer
- **Cloud Storage:** AWS S3
- **Email:** Nodemailer & NestJS Mailer
- **Monitoring:** NestJS Observe
- **Testing:** Vitest

## ✨ Features

### Authentication & Authorization
- User registration and login.
- JWT-based authentication.
- Password hashing using Bcrypt.
- Role-based access control (RBAC).
- Protected routes using Guards.
- Admin-only operations.

### User Management
- User profile management.
- User roles and permissions.
- Account information management.

### Product Management
- Product CRUD operations.
- Product and category relationships.
- Product and supplier relationships.

### Categories & Subcategories
- Category management.
- Subcategory management.
- One-to-Many relationships between categories and subcategories.

### Brands
- Brand management.
- Brand information and image handling.

### Suppliers
- Supplier management.
- Supplier information and image uploads.
- One-to-Many relationship between suppliers and products.

### Coupons
- Coupon management.
- Discount types and values.
- Expiration dates.
- Usage limits and minimum order amounts.

### AWS S3 Integration
- Upload images to AWS S3.
- Update existing images.
- Delete images from S3.
- Store image keys in the database.
- Multer memory storage for file handling.
- File size and image type validation.

## 📁 Project Structure

```text
src/
├── aws/
├── auth/
├── users/
├── categories/
├── sub-categories/
├── brands/
├── suppliers/
├── coupons/
├── products/
├── guards/
├── decorators/
├── enums/
├── common/
└── main.ts
```

Each feature module follows NestJS modular architecture, separating controllers, services, DTOs, and entities.

## ⚙️ Installation

**1. Clone the repository**

```bash
git clone https://github.com/mohamedsalah01176/Nest-ECommerce.git
```

**2. Navigate to the project directory**

```bash
cd Nest-ECommerce
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the project root and configure your database, JWT, email, and AWS credentials.

Example configuration (adjust variable names to match your application):

```env
NODE_ENV=development
PORT=5000

DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=your_password
DATABASE_NAME=nest-ecommerce

JWT_SECRET=your_jwt_secret
JWT_EXPIRESIN=1d

AWS_REGION=your_aws_region
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_BUCKET_NAME=your_bucket_name
```

**5. Run the application**

Development mode:

```bash
npm run start:dev
```

Production build:

```bash
npm run build
npm run start:prod
```

## 🧪 Testing

Run unit tests:

```bash
npm run test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Run end-to-end tests:

```bash
npm run test:e2e
```

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run start` | Start the application |
| `npm run start:dev` | Start in development mode |
| `npm run start:debug` | Start with debugging |
| `npm run start:prod` | Start production build |
| `npm run build` | Build the application |
| `npm run lint` | Run Oxlint |
| `npm run format` | Format source files |
| `npm run test` | Run unit tests |
| `npm run test:e2e` | Run E2E tests |

## 🔐 Security

- Password hashing.
- JWT authentication.
- Role-based authorization.
- Request validation using DTOs.
- File upload restrictions.
- Environment-based configuration.

## 👨‍💻 Author

**Mohamed Salah Hanafi**

- GitHub: [@mohamedsalah01176](https://github.com/mohamedsalah01176)

---

⭐ If you find this project useful, consider giving it a star!
