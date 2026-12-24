# 🏡 Wanderlust – Property Listing Web Application

Wanderlust is a full-stack web application inspired by Airbnb that allows users to explore, create, manage, and review property listings. Users can discover accommodation options, view property details, upload images, and share their experiences through reviews.

The application provides secure authentication, authorization, and property management functionality, offering a complete platform for listing and discovering accommodations.

## ✨ Features

- **User Authentication:** Secure user registration, login, and logout using Passport.js.
- **Property Listings:** Browse and explore available property listings.
- **Create Listings:** Authenticated users can create new property listings.
- **Update & Delete:** Listing owners can edit or delete their own listings.
- **Image Upload:** Upload and manage property images using Cloudinary.
- **Reviews & Ratings:** Users can add reviews and ratings to property listings.
- **Authorization:** Only listing owners can edit or delete their properties.
- **Review Authorization:** Users can manage their own reviews.
- **Form Validation:** Server-side validation using Joi.
- **Flash Messages:** Display success and error notifications.
- **Responsive Design:** Responsive user interface using Bootstrap.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript, Bootstrap |
| Templating Engine | EJS, EJS-Mate |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | Passport.js, Passport Local |
| Session Management | Express Session, Connect Mongo |
| Image Upload | Multer, Cloudinary |
| Validation | Joi |
| Notifications | Connect Flash |
| Version Control | Git, GitHub |

## 🏗️ Project Architecture

The application follows the **MVC (Model-View-Controller)** architectural pattern.

- **Models:** Define database schemas and manage data using Mongoose.
- **Views:** Render dynamic web pages using EJS.
- **Controllers:** Handle application logic and process user requests.
- **Routes:** Define application endpoints and connect them to controllers.
- **Middleware:** Handle authentication, authorization, validation, and error handling.

## 📂 Project Structure

```text
Wanderlust/
│
├── controllers/
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
│
├── models/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── routes/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── views/
│   ├── layouts/
│   ├── includes/
│   ├── listings/
│   └── users/
│
├── public/
│   ├── css/
│   └── js/
│
├── utils/
│   ├── ExpressError.js
│   └── wrapAsync.js
│
├── middleware.js
├── schema.js
├── cloudConfig.js
├── app.js
├── package.json
├── .gitignore
└── README.md
```

*Note: The structure above is illustrative. Adjust it to match your actual repository.*

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd Wanderlust
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add the following:

```env
ATLASDB_URL=your_mongodb_connection_string

SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_cloud_name

CLOUD_API_KEY=your_cloudinary_api_key

CLOUD_API_SECRET=your_cloudinary_api_secret
```

Replace the placeholder values with your actual credentials.

**Important:** Never upload your `.env` file or expose API credentials on GitHub.

### 5. Start the Application

```bash
node app.js
```

Or, if your project has a start script:

```bash
npm start
```

### 6. Open in Browser

```text
http://localhost:8080
```

## 🔐 Authentication & Authorization

Wanderlust implements secure authentication and authorization using Passport.js and Express Session.

**Authentication:**
- User registration and login.
- Password hashing using Passport Local Mongoose.
- Session-based user authentication.
- Login and logout functionality.

**Authorization:**
- Only authenticated users can create listings.
- Only listing owners can edit or delete their listings.
- Only review authors can delete their reviews.

## 🗄️ Database Design

The application uses MongoDB with Mongoose for database management.

Main collections:

**1. Users**
- Username
- Email
- Hashed password and authentication data.

**2. Listings**
- Property title
- Description
- Price
- Location
- Country
- Images
- Owner reference

**3. Reviews**
- Rating
- Comment
- Author reference

Relationships:
- One user can create multiple listings.
- One listing can contain multiple reviews.
- Each review belongs to a user and a listing.

## 🔄 Application Workflow

```text
       User
        |
        v
   EJS Frontend
        |
        v
   Express Routes
        |
        v
    Middleware
        |
        v
   Controllers
        |
        v
     Mongoose
        |
        v
     MongoDB
        |
        v
   Response to User
```

For image uploads:

```text
User Uploads Image
        |
        v
      Multer
        |
        v
    Cloudinary
        |
        v
  Image URL Stored
     in MongoDB
```

## 🚀 Future Enhancements

- Property booking and reservation system.
- Online payment integration.
- Advanced search and filtering.
- Google Maps integration.
- Wishlist functionality.
- Real-time messaging.
- Email notifications.
- Admin dashboard.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Full-stack web application development.
- Building RESTful routes and CRUD operations.
- Implementing authentication and authorization.
- Designing MongoDB schemas and relationships.
- Integrating third-party cloud services.
- Handling file uploads using Multer and Cloudinary.
- Implementing server-side validation and error handling.
- Understanding MVC architecture.

⭐ If you find this project interesting, consider giving it a star!
