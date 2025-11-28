# Nova Act Gym

**The Nova Act Gym** provides a subset of demo environments that showcase how Nova Act interacts with web interfaces. In the future, we'll also release environments that can be used for training agents. Each environment simulates a specific web interface. These interactive demos illustrate how AI agents can safely practice and master real-world tasks without impacting production systems. The environments are accessible through this repo and a centrally hosted Gym Home landing page at nova.amazon.com/act/gym.

## About Amazon Nova Act

Amazon Nova Act is an AWS service to build and manage fleets of reliable AI agents for automating production UI workflows at scale. Nova Act completes repetitive UI workflows in the browser. You can define workflows by combining the flexibility of natural language with Python code. Start by exploring in the web playground at [nova.amazon.com/act](https://nova.amazon.com/act), develop and debug in [your IDE](https://marketplace.visualstudio.com/items?itemName=AmazonWebServices.amazon-nova-act-extension), deploy to AWS, and monitor your workflows in the AWS Console, all in just a few steps.

Nova Act also integrates with external tools (preview) through API calls, remote MCP, or agentic frameworks, such as Strand Agents, and escalates to a human supervisor when appropriate.

### Current Gyms

#### 🚀 NextDot Travels (Gym #1)
An immersive interstellar travel booking system that demonstrates complex multi-step workflows, data management, and user experience design.

**Features:**
- Real-time flight search across multiple carriers
- 12 exoplanet destinations (7 bookable, 5 coming soon)
- 5-step booking flow (traveler details, medical clearance, cabin selection, cargo, payment)
- Deterministic flight generation for consistent results
- Secure payment processing with no sensitive data storage
- Space-themed UI with animated starfields and nebula overlays

#### ✨ More Coming Soon
Additional gym experiences are in development and will be added to the gym.

## 🌟 Features

- **🏠 Gym Home** - Central landing page for discovering and accessing all gym experiences
- **🎨 Consistent Design System** - Shared space-themed aesthetic across all gyms
- **📱 Responsive Design** - Optimized experience across desktop and mobile devices

## 🛠 Tech Stack

- **React 19** - Modern functional components with hooks
- **TypeScript 5.9** - Full type safety throughout the application
- **Vite 7** - Lightning-fast build tool and dev server
- **React Router DOM 7** - Client-side routing with nested routes
- **React Datepicker** - Accessible date selection components
- **Bootstrap 5** - UI component framework
- **Custom CSS** - Space-themed styling with CSS custom properties

## 📁 Project Structure

```
src/
├── shared/                    # Shared across all gyms
│   ├── components/
│   ├── styles/
│   └── utils/
│
├── gyms/
│   ├── home/                 # Gym Home (landing page)
│   │   ├── pages/
│   │   └── styles/
│   │
│   └── next-dot/             # NextDot Travels Gym (interstellar travel)
│       ├── components/
│       │   ├── booking/      # Booking-specific components
│       │   ├── layout/       # Header, Footer
│       │   └── ui/           # DatePicker, Dropdown, etc.
│       ├── constants/
│       ├── data/
│       │   └── flight-data.json
│       ├── hooks/
│       │   └── useNextDotNavigate.ts
│       ├── pages/            # All NextDot Travels pages
│       ├── services/
│       ├── styles/           # All NextDot Travels styles
│       ├── types/
│       └── utils/
│
├── App.tsx                   # Main app with routing
└── main.tsx                  # Entry point
```

### Structure Benefits

✅ **Isolation** - Each gym is self-contained with its own components, styles, and logic  
✅ **No Conflicts** - CSS classes and utilities don't interfere between gyms  
✅ **Scalability** - Easy to add new gyms without affecting existing ones  
✅ **Shared Resources** - Common utilities (logger, validation) in one place  
✅ **Clear Organization** - Obvious where each file belongs

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

1. Clone the repository:
```bash
git clone https://github.com/amazon-agi-labs/nova-act-gyms.git
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/act/gym/`

**Routes:**
- `/act/gym/` - Gym Home (landing page)
- `/act/gym/next-dot` - NextDot Travels home
- `/act/gym/next-dot/search` - NextDot Travels flight search
- `/act/gym/next-dot/booking` - NextDot Travels booking flow

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production (TypeScript compilation + Vite build)
- `npm run release` - Build and copy assets to deployment directory
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview production build locally


## 🏗 Architecture

### NextDot Travels Gym Architecture

**Deterministic Flight Generation** - Flights are generated consistently based on search criteria using hash-based seeding, ensuring the same search always returns the same results.

**Data Flow:**
```
User Search → FlightService (deterministic generation) → Flight Results
    ↓
Flight Selection → SessionStorage → Booking Flow (5 steps)
    ↓
Form Data → LocalStorage (per step) → Payment → Confirmation
    ↓
Clear Storage → Return to Gym Home
```

**Component Organization:**
- `components/booking/` - Booking-specific components (JourneySummary)
- `components/layout/` - Layout components (Header, Footer)
- `components/ui/` - Reusable UI components (DatePicker, Dropdown)
- `pages/` - Page components for each route
- `services/` - Business logic (flight generation, data management)
- `utils/` - Gym-specific utilities (storage management)

## 📞 Support

For questions, issues, or feature requests, please open an issue on GitHub.

**Built with ❤️ for immersive interactive experiences**
