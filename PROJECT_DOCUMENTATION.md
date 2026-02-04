# PROJECT DOCUMENTATION

**Course:** Software Development Methodologies  
**Project:** Design and Implementation of an Information System using a Selected Software Development Methodology

---

## 1. General Information

**Project Title:** Online Shop - Modern E-Commerce Platform

**Author:** Ikboljon Abdurasulov  
**Student ID:** 42370  
**Program / Year:** Computer Science / 2025/2026  
**Semester:** 1  
**Supervisor:** Marcin  
**Submission Date:** February 4, 2026

---

## 2. Project Description

### 2.1. Project Objective

The goal of this project is to design and implement a modern e-commerce information system that enables users to browse products, manage shopping carts, place orders, and allows administrators to manage product inventory. The system was developed using **Agile/Scrum methodology** with iterative sprints, emphasizing rapid delivery, continuous integration, and containerized deployment using Docker.

The platform provides a complete online shopping experience with real-time product availability, secure session management, and a responsive user interface optimized for modern web browsers.

### 2.2. Project Scope

The system consists of the following main components:

1. **Frontend Application** - Next.js-based React application with server-side rendering
2. **RESTful API Services** - Backend API endpoints for product, cart, and order management
3. **Database Layer** - PostgreSQL database with Prisma ORM for data persistence
4. **Admin Panel** - Product management interface for administrators
5. **Docker Environment** - Containerized deployment with Docker Compose
6. **Testing Suite** - Jest-based unit tests for API validation

---

## 3. System Requirements

### 3.1. Functional Requirements

| ID | Function Name | Description | Priority |
|----|---------------|-------------|----------|
| F1 | Product Browsing | Users can view all available products with images, prices, and stock information | High |
| F2 | Product Search & Filter | Users can filter products by category | High |
| F3 | Shopping Cart Management | Users can add, update, and remove items from their cart | High |
| F4 | Order Placement | Users can create orders from cart items | High |
| F5 | Order Tracking | Users can view their order history and status | Medium |
| F6 | Product Management | Administrators can create, update, and delete products | High |
| F7 | Stock Management | System tracks product inventory and prevents overselling | High |
| F8 | Session Management | System maintains user sessions for cart persistence | Medium |
| F9 | Database Seeding | System can populate database with default products | Low |
| F10 | Responsive Design | Interface adapts to different screen sizes | Medium |

### 3.2. Non-functional Requirements

| ID | Requirement | Description | Category |
|----|-------------|-------------|----------|
| N1 | Performance | API response time ≤ 2 seconds for all endpoints | Efficiency |
| N2 | Scalability | System supports containerized horizontal scaling via Docker | Scalability |
| N3 | Reliability | Database transactions ensure data consistency | Reliability |
| N4 | Usability | Clean, intuitive UI with professional design | Usability |
| N5 | Maintainability | Modular architecture with separation of concerns | Maintainability |
| N6 | Security | Session-based authentication with secure cookie handling | Security |
| N7 | Portability | Cross-platform deployment using Docker containers | Portability |
| N8 | Testability | Unit tests with >80% code coverage target | Quality |

---

## 4. UML Diagrams

### 4.1. Use Case Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    Online Shop System                        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│   ┌──────┐                                                   │
│   │ User │                                                   │
│   └──┬───┘                                                   │
│      │                                                        │
│      ├──────► Browse Products                                │
│      │                                                        │
│      ├──────► View Product Details                           │
│      │                                                        │
│      ├──────► Add to Cart                                    │
│      │                                                        │
│      ├──────► Manage Cart Items                              │
│      │                                                        │
│      ├──────► Place Order                                    │
│      │                                                        │
│      └──────► View Order History                             │
│                                                               │
│                                                               │
│   ┌───────┐                                                  │
│   │ Admin │                                                  │
│   └───┬───┘                                                  │
│       │                                                       │
│       ├──────► Create Product                                │
│       │                                                       │
│       ├──────► Update Product                                │
│       │                                                       │
│       ├──────► Delete Product                                │
│       │                                                       │
│       └──────► Manage Inventory                              │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### 4.2. Class Diagram

```
┌─────────────────────┐
│      Product        │
├─────────────────────┤
│ - id: String        │
│ - name: String      │
│ - description: String│
│ - price: Decimal    │
│ - stock: Int        │
│ - category: String  │
│ - imageUrl: String  │
│ - createdAt: DateTime│
│ - updatedAt: DateTime│
├─────────────────────┤
│ + create()          │
│ + update()          │
│ + delete()          │
│ + findAll()         │
│ + findById()        │
└─────────────────────┘
         △
         │
         │ 1..*
         │
┌─────────────────────┐
│     CartItem        │
├─────────────────────┤
│ - id: String        │
│ - sessionId: String │
│ - productId: String │
│ - quantity: Int     │
│ - createdAt: DateTime│
├─────────────────────┤
│ + addToCart()       │
│ + updateQuantity()  │
│ + removeFromCart()  │
│ + getCartItems()    │
└─────────────────────┘
         △
         │
         │ 1..*
         │
┌─────────────────────┐
│       Order         │
├─────────────────────┤
│ - id: String        │
│ - sessionId: String │
│ - total: Decimal    │
│ - status: OrderStatus│
│ - createdAt: DateTime│
│ - updatedAt: DateTime│
├─────────────────────┤
│ + createOrder()     │
│ + updateStatus()    │
│ + getOrders()       │
│ + getOrderById()    │
└─────────────────────┘
         △
         │
         │ 1..*
         │
┌─────────────────────┐
│     OrderItem       │
├─────────────────────┤
│ - id: String        │
│ - orderId: String   │
│ - productId: String │
│ - quantity: Int     │
│ - price: Decimal    │
├─────────────────────┤
│ + addOrderItem()    │
└─────────────────────┘

┌─────────────────────┐
│   OrderStatus       │
│    <<enumeration>>  │
├─────────────────────┤
│ PENDING             │
│ PROCESSING          │
│ SHIPPED             │
│ DELIVERED           │
│ CANCELLED           │
└─────────────────────┘
```

---

## 5. Methodology Implementation

### Selected Methodology: **Agile/Scrum**

The project was developed using the **Agile Scrum methodology** with iterative development cycles. The implementation was divided into 4 main sprints:

#### **Sprint 1: Project Setup & Database Design** (Week 1)
- **Planning:** Defined project scope, created initial requirements
- **Implementation:** Set up Next.js project, configured Prisma ORM, designed database schema
- **Testing:** Verified database connections and migrations
- **Review:** Validated schema design meets requirements

#### **Sprint 2: Core API Development** (Week 2)
- **Planning:** Prioritized product and cart API endpoints
- **Implementation:** Developed RESTful API routes for products, cart, and orders
- **Testing:** Created unit tests for API endpoints
- **Review:** API functionality validated with Postman/manual testing

#### **Sprint 3: Frontend & UI Development** (Week 3)
- **Planning:** Designed user interface mockups
- **Implementation:** Built product listing page, cart interface, admin panel
- **Testing:** Cross-browser compatibility testing
- **Review:** UI/UX feedback and refinements

#### **Sprint 4: Docker Integration & Deployment** (Week 4)
- **Planning:** Defined deployment strategy
- **Implementation:** Created Dockerfiles, Docker Compose configuration, database seeding
- **Testing:** End-to-end testing in containerized environment
- **Review:** Final system validation and documentation

### Agile Practices Applied:
- **Daily Stand-ups:** Regular progress tracking
- **Sprint Planning:** Clear goals for each iteration
- **Continuous Integration:** Automated testing with Jest
- **Retrospectives:** Lessons learned after each sprint
- **Incremental Delivery:** Working software at end of each sprint

---

## 6. Design and Architectural Patterns

### 6.1. Architectural Pattern: **Layered Architecture (MVC)**

The system implements a **3-tier layered architecture**:

1. **Presentation Layer** (View)
   - React components (`app/page.tsx`, `app/admin/page.tsx`)
   - Client-side state management
   - User interface rendering

2. **Business Logic Layer** (Controller)
   - API route handlers (`app/api/*/route.ts`)
   - Request validation and processing
   - Service layer orchestration

3. **Data Access Layer** (Model)
   - Prisma ORM (`lib/db.ts`)
   - Database queries and transactions
   - Data models (`prisma/schema.prisma`)

**Benefits:**
- Clear separation of concerns
- Easier testing and maintenance
- Independent layer modifications
- Reusable business logic

### 6.2. Design Pattern: **Singleton Pattern**

**Implementation:** Prisma Client Database Connection

```javascript
// lib/db.ts
import { PrismaClient } from '@prisma/client';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['query'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
```

**Purpose:** Ensures only one database connection instance exists throughout the application lifecycle, preventing connection pool exhaustion.

**Benefits:**
- Resource optimization
- Consistent database access
- Prevents memory leaks
- Thread-safe in Node.js environment

### 6.3. Design Pattern: **Repository Pattern**

**Implementation:** Service Layer (`lib/services/ProductService.ts`, `lib/services/CartService.ts`, `lib/services/OrderService.ts`)

```typescript
export class ProductService {
    static async getAllProducts() {
        return await prisma.product.findMany({
            orderBy: { createdAt: 'desc' }
        });
    }

    static async createProduct(data: ProductData) {
        return await prisma.product.create({ data });
    }
}
```

**Purpose:** Abstracts data access logic from business logic, providing a clean API for database operations.

**Benefits:**
- Testability through mocking
- Centralized data access logic
- Easier to switch ORMs if needed
- Consistent error handling

---

## 7. Testing

### Testing Strategy

The project implements **unit testing** using **Jest** framework with mock objects for database operations.

### Test Coverage

| Test ID | Description | Test Type | Result |
|---------|-------------|-----------|--------|
| T1 | Fetch all products successfully | Unit Test | ✅ Passed |
| T2 | Create a new product successfully | Unit Test | ✅ Passed |
| T3 | Find product by ID | Unit Test | ✅ Passed |
| T4 | Update product stock | Unit Test | ✅ Passed |
| T5 | Delete a product | Unit Test | ✅ Passed |

### Testing Tools
- **Jest:** JavaScript testing framework
- **Prisma Mock:** Database mocking for isolated tests
- **Docker:** Integration testing in containerized environment

### Test Execution

```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Watch mode for development
npm run test:watch
```

### Test Results Summary
- **Total Tests:** 5
- **Passed:** 5
- **Failed:** 0
- **Coverage:** Product API operations fully tested

---

## 8. System Architecture

### 8.1. High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Client Browser                        │
│                  (React/Next.js UI)                      │
└────────────────────┬────────────────────────────────────┘
                     │ HTTP/HTTPS
                     ▼
┌─────────────────────────────────────────────────────────┐
│              Next.js Application Server                  │
│  ┌─────────────────────────────────────────────────┐   │
│  │           API Routes (REST)                      │   │
│  │  /api/products  /api/cart  /api/orders          │   │
│  └──────────────────┬──────────────────────────────┘   │
│                     │                                    │
│  ┌──────────────────▼──────────────────────────────┐   │
│  │          Service Layer                           │   │
│  │  ProductService  CartService  OrderService      │   │
│  └──────────────────┬──────────────────────────────┘   │
│                     │                                    │
│  ┌──────────────────▼──────────────────────────────┐   │
│  │          Prisma ORM (Data Access)               │   │
│  └──────────────────┬──────────────────────────────┘   │
└────────────────────┬────────────────────────────────────┘
                     │ SQL
                     ▼
┌─────────────────────────────────────────────────────────┐
│              PostgreSQL Database                         │
│   Tables: Product, CartItem, Order, OrderItem          │
└─────────────────────────────────────────────────────────┘
```

### 8.2. RESTful API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Retrieve all products |
| POST | `/api/products` | Create new product (Admin) |
| GET | `/api/products/[id]` | Get product by ID |
| PUT | `/api/products/[id]` | Update product (Admin) |
| DELETE | `/api/products/[id]` | Delete product (Admin) |
| GET | `/api/cart` | Get cart items for session |
| POST | `/api/cart` | Add item to cart |
| PUT | `/api/cart/[id]` | Update cart item quantity |
| DELETE | `/api/cart/[id]` | Remove item from cart |
| GET | `/api/orders` | Get all orders for session |
| POST | `/api/orders` | Create new order |
| GET | `/api/orders/[id]` | Get order details |
| PUT | `/api/orders/[id]` | Update order status |

### 8.3. Data Flow Example: Adding Product to Cart

```
1. User clicks "Add to Cart" button
   ↓
2. Frontend sends POST /api/cart with productId
   ↓
3. API route validates request and extracts sessionId
   ↓
4. CartService.addToCart() called
   ↓
5. Prisma checks product availability
   ↓
6. CartItem created in database
   ↓
7. Response sent to client with updated cart
   ↓
8. UI updates to show success message
```

---

## 9. Implementation Details

### 9.1. Technology Stack

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| Frontend | Next.js | 14.1.0 | React framework with SSR |
| Frontend | React | 18.x | UI component library |
| Frontend | TypeScript | 5.x | Type-safe JavaScript |
| Frontend | Tailwind CSS | 3.3.0 | Utility-first CSS framework |
| Backend | Node.js | 20.x | JavaScript runtime |
| Backend | Next.js API Routes | 14.1.0 | RESTful API endpoints |
| Database | PostgreSQL | 16 | Relational database |
| ORM | Prisma | 5.22.0 | Database toolkit |
| Testing | Jest | 29.7.0 | Testing framework |
| Containerization | Docker | Latest | Application containerization |
| Orchestration | Docker Compose | Latest | Multi-container management |

### 9.2. Project Structure

```
project/
├── app/                      # Next.js app directory
│   ├── api/                  # API routes
│   │   ├── products/         # Product endpoints
│   │   ├── cart/             # Cart endpoints
│   │   └── orders/           # Order endpoints
│   ├── admin/                # Admin panel
│   ├── cart/                 # Cart page
│   ├── orders/               # Orders page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── lib/                      # Utility libraries
│   ├── db.ts                 # Prisma client (Singleton)
│   └── services/             # Business logic layer
│       ├── ProductService.ts
│       ├── CartService.ts
│       └── OrderService.ts
├── prisma/                   # Database configuration
│   ├── schema.prisma         # Database schema
│   └── seed.js               # Database seeding
├── __tests__/                # Test files
│   └── api/
│       └── products.test.js
├── Dockerfile.simple         # Docker configuration
├── docker-compose.dev.yml    # Docker Compose config
├── package.json              # Dependencies
└── jest.config.js            # Test configuration
```

### 9.3. Key Code Snippets

#### Database Schema (Prisma)

```prisma
model Product {
  id          String      @id @default(uuid())
  name        String
  description String?
  price       Decimal     @db.Decimal(10, 2)
  stock       Int
  category    String
  imageUrl    String?
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
  cartItems   CartItem[]
  orderItems  OrderItem[]
}
```

#### API Route Example

```typescript
export async function POST(request: NextRequest) {
    try {
        const { name, description, price, stock, category, imageUrl } = 
            await request.json();

        if (!name || !price || !stock) {
            return NextResponse.json(
                { success: false, error: 'Missing required fields' },
                { status: 400 }
            );
        }

        const product = await ProductService.createProduct({
            name, description, price, stock, category, imageUrl
        });

        return NextResponse.json({ success: true, data: product });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Failed to create product' },
            { status: 500 }
        );
    }
}
```

### 9.4. Docker Configuration

```dockerfile
FROM node:20-alpine
WORKDIR /app

RUN apk add --no-cache openssl openssl-dev

COPY package*.json ./
RUN npm install

COPY . .
RUN npx prisma generate

EXPOSE 3000
CMD ["npm", "run", "dev"]
```

### 9.5. Database Seeding

The system includes automated database seeding with 20 diverse products across 5 categories:
- Electronics (4 products)
- Clothing (4 products)
- Home & Garden (4 products)
- Sports (4 products)
- Books (4 products)

```bash
npm run prisma:seed
```

---

## 10. Conclusions and Future Work

### 10.1. Achieved Goals

✅ **Successfully implemented** a fully functional e-commerce platform with:
- Complete product catalog management
- Shopping cart functionality with session persistence
- Order processing and tracking
- Admin panel for product management
- RESTful API architecture
- Containerized deployment with Docker
- Unit testing with Jest
- Professional, responsive UI design

✅ **Applied software engineering principles:**
- Layered architecture (MVC pattern)
- Singleton pattern for database connections
- Repository pattern for data access
- Agile/Scrum methodology
- Test-driven development practices

✅ **Met all project requirements:**
- Functional and non-functional requirements documented
- UML diagrams created
- Design and architectural patterns implemented
- Comprehensive testing suite
- Docker Compose integration for bonus points

### 10.2. Challenges Overcome

1. **Docker/Prisma Compatibility:** Resolved OpenSSL library conflicts between Alpine and Debian base images
2. **Session Management:** Implemented cookie-based session tracking for anonymous users
3. **Database Seeding:** Created automated seeding script for development and testing
4. **CSS Styling:** Fixed contrast issues and created professional, accessible design

### 10.3. Future Enhancements

**Short-term improvements:**
1. **User Authentication:** Implement JWT-based user registration and login
2. **Payment Integration:** Add Stripe/PayPal payment processing
3. **Email Notifications:** Order confirmation and shipping updates
4. **Product Reviews:** User ratings and review system
5. **Advanced Search:** Full-text search with filters

**Long-term improvements:**
1. **Microservices Architecture:** Split into independent services (Product, Order, Payment)
2. **GraphQL API:** Alternative to REST for flexible data fetching
3. **Mobile App:** React Native mobile application
4. **AI Recommendations:** Machine learning-based product suggestions
5. **Multi-language Support:** Internationalization (i18n)
6. **Analytics Dashboard:** Sales reports and business intelligence
7. **Inventory Management:** Automated stock alerts and supplier integration

### 10.4. Lessons Learned

- **Containerization is essential** for consistent development and deployment environments
- **Type safety** (TypeScript) significantly reduces runtime errors
- **Layered architecture** makes testing and maintenance much easier
- **Agile methodology** allows for flexibility and rapid iteration
- **Proper documentation** is crucial for project maintainability

---

## 11. References

### Documentation
1. Next.js Official Documentation - https://nextjs.org/docs
2. Prisma Documentation - https://www.prisma.io/docs
3. PostgreSQL Documentation - https://www.postgresql.org/docs/
4. Docker Documentation - https://docs.docker.com/
5. Jest Testing Framework - https://jestjs.io/docs/getting-started
6. React Documentation - https://react.dev/
7. TypeScript Handbook - https://www.typescriptlang.org/docs/

### Design Patterns
8. Gang of Four Design Patterns - "Design Patterns: Elements of Reusable Object-Oriented Software"
9. Martin Fowler - Patterns of Enterprise Application Architecture
10. Repository Pattern - https://martinfowler.com/eaaCatalog/repository.html

### Agile/Scrum Methodology
11. Scrum Guide - https://scrumguides.org/
12. Agile Manifesto - https://agilemanifesto.org/
13. Atlassian Agile Coach - https://www.atlassian.com/agile

### Web Development
14. MDN Web Docs - https://developer.mozilla.org/
15. REST API Best Practices - https://restfulapi.net/
16. Tailwind CSS Documentation - https://tailwindcss.com/docs

### Tools & Technologies
17. GitHub - Version Control - https://github.com/
18. Docker Hub - Container Registry - https://hub.docker.com/
19. npm Registry - Package Management - https://www.npmjs.com/

---

**End of Documentation**

---

**Appendix A: Running the Application**

```bash
# Clone repository
git clone <repository-url>
cd project

# Start with Docker Compose
docker-compose -f docker-compose.dev.yml up --build -d

# Access application
http://localhost:3000

# Run tests
docker-compose -f docker-compose.dev.yml run --rm app npm test

# Seed database
docker-compose -f docker-compose.dev.yml exec app npm run prisma:seed

# Stop application
docker-compose -f docker-compose.dev.yml down
```

**Appendix B: Environment Variables**

```env
DATABASE_URL="postgresql://postgres:postgres@db:5432/onlineshop"
NODE_ENV="development"
PORT=3000
```
