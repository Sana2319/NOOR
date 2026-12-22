
<div align="center">

# N O O R .

### Modest Fashion. Modern Technology.

*An ERP-integrated, full-stack e-commerce platform.*

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Django](https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

![Status](https://img.shields.io/badge/Status-MVP_Developed-556B2F?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)
![Payments](https://img.shields.io/badge/Payments-Demo_Mode-orange?style=flat-square)

[Overview](#-overview) •
[Features](#-features) •
[Architecture](#-system-architecture) •
[Installation](#-getting-started) •
[API](#-api-reference)

<br>


</div>

---

## ✨ Overview

**NOOR** brings together the elegance of modest fashion and the efficiency of enterprise resource planning.

Built from scratch using React, Django REST Framework and PostgreSQL, the platform connects the customer shopping experience with centralized business operations.

> One platform. Multiple business operations. A seamless shopping experience.

<div align="center">

| 🛍️ Shopping | 📦 Inventory | 👤 Customers | 💳 Payments |
|:---:|:---:|:---:|:---:|
| Product discovery | Stock tracking | Authentication | COD |
| Shopping cart | Product variants | Customer records | Demo payments |
| Checkout | Stock deduction | Order history | Transaction IDs |

</div>

## 🌿 Our Collection

<div align="center">

<table>
<tr>
<td align="center" width="20%">
<img src="./frontend/public/images/hijab.png" width="140"/><br>
<b>Hijabs</b>
</td>
<td align="center" width="20%">
<img src="./frontend/public/images/abaya.png" width="140"/><br>
<b>Abayas</b>
</td>
<td align="center" width="20%">
<img src="./frontend/public/images/dress.png" width="140"/><br>
<b>Dresses</b>
</td>
<td align="center" width="20%">
<img src="./frontend/public/images/coord.png" width="140"/><br>
<b>Co-ord Sets</b>
</td>
<td align="center" width="20%">
<img src="./frontend/public/images/accessories.png" width="140"/><br>
<b>Accessories</b>
</td>
</tr>
</table>

</div>

---

## 🚀 Features

<table>
<tr>
<td width="50%" valign="top">

### 🛒 Customer Experience

- Responsive storefront
- Category-based product filtering
- Product variant selection
- Persistent shopping cart
- Authentication-protected checkout
- Personal order history
- Order status tracking

</td>
<td width="50%" valign="top">

### 🔐 Authentication

- Customer registration
- Secure password hashing
- Token-based authentication
- Login and logout
- Protected API endpoints
- Customer-specific order access

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📦 Inventory Management

- Product and category management
- Colour and size variants
- Real-time stock validation
- Automatic stock deduction
- Atomic database transactions
- Centralized inventory records

</td>
<td width="50%" valign="top">

### 💳 Order & Payment Management

- Server-side price calculation
- Delivery information
- Cash on Delivery
- Simulated online payments
- Unique demo transaction IDs
- Payment status tracking

</td>
</tr>
</table>

## 🏢 ERP Integration

NOOR integrates core business operations into a centralized system.

```mermaid
flowchart TD
    ERP["NOOR ERP System"]
    ERP --> A["Customer Management"]
    ERP --> B["Inventory Management"]
    ERP --> C["Sales Management"]
    ERP --> D["Payment Management"]
    ERP --> E["Administration"]
    A --> DB[("Centralized PostgreSQL Database")]
    B --> DB
    C --> DB
    D --> DB
    E --> DB

    style ERP fill:#414b3b,color:#fff
    style DB fill:#414b3b,color:#fff
```

| ERP Module | Business Function |
|---|---|
| CRM | Customer registration and management |
| Inventory | Product variants and stock control |
| Sales | Cart, checkout and order processing |
| Finance | Payment records and transaction tracking |
| Administration | Centralized operational management |

---

## 🏗 System Architecture

```mermaid
flowchart LR
    U["Customer"] --> FE["React + Vite"]
    FE <-->|"REST API / JSON"| BE["Django REST Framework"]
    BE --> AUTH["Token Authentication"]
    BE --> P["Products"]
    BE --> O["Orders"]
    AUTH --> DB[("PostgreSQL")]
    P --> DB
    O --> DB
    AD["Django Admin"] --> BE

    style FE fill:#20232a,color:#61dafb
    style BE fill:#092e20,color:#fff
    style DB fill:#316192,color:#fff
```

### Technology Breakdown

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React.js | Interactive user interface |
| Styling | Tailwind CSS & CSS | Responsive design |
| Build Tool | Vite | Frontend development and build |
| Backend | Django | Application logic |
| API | Django REST Framework | RESTful communication |
| Database | PostgreSQL | Persistent relational data |
| Authentication | DRF Token Authentication | User access control |
| Administration | Django Admin | Business management |

## 🗄️ Database Design

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    CATEGORY ||--o{ PRODUCT : contains
    PRODUCT ||--o{ PRODUCT_VARIANT : has
    ORDER ||--o{ ORDER_ITEM : contains
    PRODUCT_VARIANT ||--o{ ORDER_ITEM : references
    USER ||--o| TOKEN : authenticates
```

### Database Highlights

- Relational database architecture
- Foreign key relationships
- Product variant uniqueness constraints
- Password hashing
- Transaction-safe inventory updates
- Server-side order total calculation

---

## 🔄 Customer Journey

```mermaid
flowchart TD
    A["Explore Collection"] --> B["Select Product"]
    B --> C["Add to Bag"]
    C --> D{"Authenticated?"}
    D -->|No| E["Login / Register"]
    E --> F["Checkout"]
    D -->|Yes| F
    F --> G["Delivery Details"]
    G --> H{"Payment Method"}
    H --> I["Cash on Delivery"]
    H --> J["Online Payment - Demo"]
    I --> K["Create Order"]
    J --> K
    K --> L["Update Inventory"]
    L --> M["My Orders"]

    style A fill:#414b3b,color:#fff
    style M fill:#414b3b,color:#fff
```

## 📂 Project Structure

```text
NOOR/
│
├── backend/
│   ├── config/          # Settings, authentication and routing
│   ├── products/        # Product and inventory module
│   ├── orders/          # Order and payment module
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   │   └── images/      # Product and collection images
│   ├── src/
│   │   ├── App.jsx      # Application logic and UI
│   │   ├── index.css    # Styling
│   │   └── main.jsx     # React entry point
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── LICENSE
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have Python, Node.js, PostgreSQL and Git installed.

### 01 — Clone the Repository

```bash
git clone https://github.com/Sana2319/NOOR.git
cd NOOR
```

### 02 — Configure the Backend

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Create a PostgreSQL database named `modest_fashion`.

Create a `.env` file inside the backend directory:

```env
DB_NAME=modest_fashion
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
```

Run migrations and start Django:

```bash
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Add categories, products and variants through Django Admin.

### 03 — Configure the Frontend

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

### 04 — Explore the Application

| Service | URL |
|---|---|
| Storefront | http://localhost:5173 |
| Backend | http://127.0.0.1:8000 |
| Admin Dashboard | http://127.0.0.1:8000/admin/ |
| Products API | http://127.0.0.1:8000/api/products/ |

---

## 🔌 API Reference

<details>
<summary><b>Authentication APIs</b></summary>

<br>

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register/` | Register customer |
| POST | `/api/auth/login/` | Authenticate customer |
| POST | `/api/auth/logout/` | Logout customer |

Protected requests require:

```http
Authorization: Token YOUR_AUTH_TOKEN
```

</details>

<details>
<summary><b>Product APIs</b></summary>

<br>

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/categories/` | Retrieve categories |
| GET | `/api/products/` | Retrieve products |
| GET | `/api/products/{id}/` | Retrieve product details |

</details>

<details>
<summary><b>Order APIs</b></summary>

<br>

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/orders/` | Create order |
| GET | `/api/my-orders/` | Retrieve customer orders |

Both endpoints require authentication.

</details>

## 🔒 Security

- Password hashing using Django's authentication system
- Token-based API authentication
- Protected order creation
- Customer-specific order access
- Environment-based database credentials
- Server-side stock and price validation
- Atomic database transactions

> Production deployment requires additional security hardening, including HTTPS and secure token management.

## 💳 Payment Integration

| Payment Method | Availability |
|---|---|
| Cash on Delivery | Supported |
| Online Payment Simulation | Supported |
| Live Razorpay Integration | Planned |

> **Note:** Online payments are simulated for academic demonstration. No real money is processed.

## 🧪 Testing Scope

- User registration and login
- Invalid authentication requests
- Product browsing and filtering
- Shopping cart operations
- Inventory validation
- Checkout and order creation
- Demo payment processing
- Customer order history
- Administrative operations

## 🗺️ Development Roadmap

- [x] Project architecture
- [x] PostgreSQL integration
- [x] Product management
- [x] Responsive storefront
- [x] Shopping cart
- [x] User authentication
- [x] Protected checkout
- [x] Inventory management
- [x] Order history
- [x] Simulated payment integration
- [x] Django Admin dashboard
- [ ] Live deployment
- [ ] Live payment gateway
- [ ] Email notifications
- [ ] Advanced ERP analytics
- [ ] Supplier management

## 🌐 Deployment

| Service | Planned Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | Neon PostgreSQL |

Live deployment is currently in progress.

---
<div align="center">


## 📄 License

Distributed under the MIT License. See `LICENSE` for details.

---

<div align="center">

### N O O R .

**Where Modest Fashion Meets Technology.**

*Designed with elegance. Engineered with purpose.*

⭐ Star this repository if you find the project interesting.

</div>
