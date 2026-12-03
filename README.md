
![logo](./screenshots/RePlace-logo.png)



### We Have More When We Share.

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-78977A?style=for-the-badge)

RePlace is a community-driven gifting platform that connects people
through the sharing of pre-loved items within their local neighbourhoods.

Rather than selling or discarding unwanted belongings, users can give
them a second life by sharing them with people nearby, encouraging
sustainability, generosity and meaningful community connections.

RePlace was developed as the final full-stack project for the Ironhack
Web Development Bootcamp.

[Deployed App Link](https://replace-phi.vercel.app/)

## Inspiration

RePlace is inspired by the African philosophy of Ubuntu:

> I am because we are.

The project is built around the belief that communities become stronger
when people support one another.

By making local gifting accessible, RePlace aims to reduce unnecessary
waste, encourage conscious consumption and create a greater sense of
belonging within neighbourhoods.

One person's forgotten belonging can become another person's treasure.

## Features

### Authentication and User Accounts

- User registration and login.
- JWT-based authentication.
- Persistent authentication sessions.
- Protected application routes.
- Location-based access to sharing and discovery features.
- Personal and community member profiles.

### Location-Based Discovery

- Interactive location selection using React Leaflet.
- Discover treasures within your local neighbourhood.
- Default discovery radius of 2 km.
- Adjustable discovery radius of 1, 2, 3 or 5 km.
- Filter treasures by category.
- Change your saved location.

### Treasure Management

- Create and publish treasure listings.
- View individual treasure details.
- Edit existing listings.
- Upload a treasure image.
- Specify item categories and quantities.
- Select a collection location.
- Provide collection instructions.
- Set separate request and collection deadlines.
- Manage shared treasures through a personal dashboard.

### Request Management

- Request treasures shared by other community members.
- Manage incoming and outgoing requests.
- Owner-specific and recipient-specific listing actions.
- Track the progress of treasure-sharing activities.

### Notifications

- View personal notifications.
- Display unread notification counts.
- Mark individual notifications as read.
- Mark all notifications as read.
- Refresh the notification feed.

### User Experience

- Mobile-first responsive design.
- Consistent visual identity.
- Reusable React components.
- Loading indicators.
- Form validation and user-friendly error messages.
- Empty states and retry options.
- Accessible form labels and navigation.
- Custom 404 page.

## Technologies Used

| Technology | Purpose |
| --- | --- |
| React | Component-based user interface |
| Vite | Development environment and build tool |
| JavaScript | Application logic |
| React Router DOM | Client-side routing |
| Tailwind CSS | Styling and responsive layouts |
| Axios | Communication with the backend REST API |
| React Context API | Global authentication and notification state |
| Leaflet | Interactive mapping |
| React Leaflet | React integration with Leaflet |
| OpenStreetMap | Map tiles |
| Lucide React | Interface icons |
| React Icons | Additional interface icons |
| ESLint | Code quality and consistency |
| Git and GitHub | Version control |

## Application Routes

### Public Routes

| Route | Description |
| --- | --- |
| `/` | Home page |
| `/about` | About RePlace |
| `/signup` | Create an account |
| `/login` | Log in to an existing account |

### Protected Routes

These routes require an authenticated user.

| Route | Description |
| --- | --- |
| `/set-location` | Set or update the user's location |
| `/dashboard` | Manage treasures and requests |
| `/notifications` | View and manage notifications |
| `/profile` | Personal user profile |
| `/users/:userId` | Community member profile |

### Location-Required Routes

These routes require both authentication and a saved user location.

| Route | Description |
| --- | --- |
| `/explore` | Discover nearby treasures |
| `/listings/create` | Publish a new treasure |
| `/listings/:listingId` | View treasure details |
| `/listings/:listingId/edit` | Edit an existing treasure |

### Fallback Route

| Route | Description |
| --- | --- |
| `*` | Custom 404 Not Found page |

## Application Architecture

RePlace follows the MERN stack architecture:

- MongoDB – Database
- Express.js – Backend framework
- React – Frontend application
- Node.js – Server runtime

The frontend communicates with a separate Express REST API using Axios.

Authentication tokens are included in authenticated API requests through
an Axios interceptor. React Context is used to manage authentication
and notification state throughout the application.

## Project Structure

The frontend is organised into reusable components, pages, context
providers, services and utility functions.

    src/
    ├── components/       # Reusable UI components and route guards
    ├── context/          # Global application state
    ├── pages/            # Application pages
    ├── services/         # Axios configuration and API communication
    ├── utils/            # Shared utility functions and constants
    ├── App.jsx           # Application routing and layout
    ├── index.css         # Global styles and theme
    └── main.jsx          # Application entry point

## Screenshots
### Home Page Desktop View
![HomePage Desktop View](/screenshots/RePlace-HomePage-Desktop.png)

### Login Mobile View
![HomePage Desktop View](/screenshots/RePlace-Login-Mobile.png)

### Explore Page Mobile View
![HomePage Desktop View](/screenshots/RePlace-ExplorePage-Mobile.png)

## Installation and Local Development

### Prerequisites

- Node.js
- npm
- Git
- A running instance of the RePlace backend

### 1. Clone the repository

```bash
git clone https://github.com/dwrossouw/replace-app-client.git
```

### 2. Navigate to the project directory

```bash
cd replace-app-client
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory of the frontend project.

Add the following environment variable:

```env
VITE_SERVER_URL=http://localhost:5005
```

Replace the URL with the address of your backend server if necessary.

The backend must be running for authentication, listings, requests
and notifications to function.

### 5. Start the development server

```bash
npm run dev
```

Open the application in your browser using the URL provided by Vite,
typically:

http://localhost:5173

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Design and Visual Identity

RePlace uses a warm, nature-inspired visual identity designed to reflect
community, sustainability, trust and generosity.

The application follows a mobile-first approach and adapts to larger
screen sizes.

### Colour Palette 
![Colour Palette](./screenshots/RePlace-ColourPalette.png)
| Colour | Hex Code |
| --- | --- |
| Sage | `#78977A` |
| Deep Forest | `#304D3C` |
| Terracotta | `#D67D5D` |
| Warm Cream | `#FAF5EB` |
| Charcoal | `#28332D` |




## Future Improvements

Potential future enhancements include:

- Interactive map-based treasure discovery.
- Real-time notifications.
- In-app messaging between community members.
- Multiple images per treasure listing.
- Saved and favourite treasures.
- Community impact and sustainability statistics.
- Multilingual support.

## Project Links

- [Frontend Repository](https://github.com/dwrossouw/replace-app-client)
- [Backend Repository](https://github.com/dwrossouw/replace-app-server)
- [Deployed Application](https://replace-phi.vercel.app/)
- [Deployed Server](https://replace-app-server.vercel.app/)


## Author

**De Waal Rossouw**

Full-Stack Web Development – Ironhack

- [GitHub](https://github.com/dwrossouw)

## Acknowledgements

- **Ironhack** – For providing the knowledge, guidance and learning
  environment that made this project possible.
- **Instructors and fellow bootcamp students** – For their support,
  feedback and encouragement throughout the development journey.
- **Open-source community** – For the libraries, frameworks and
  resources used to build RePlace.
- **OpenStreetMap contributors** – For providing open geographical
  data and mapping resources.
- **Artificial Intelligence (ChatGPT)** – Used as a supporting tool
  throughout the development process, including project planning,
  brainstorming, problem-solving, debugging, code review, UI/UX
  design, documentation and learning. AI-assisted suggestions were
  reviewed and adapted to meet the project's requirements.
- **Ubuntu philosophy** – For inspiring the core values of RePlace:
  generosity, community, interconnectedness and belonging.

---

**RePlace – We Have More When We Share.**

Give something a second life. Bring your community a little closer.
