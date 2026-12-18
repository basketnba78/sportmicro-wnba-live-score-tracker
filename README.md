<!-- campaign-validation-warning:start -->
> **Validation warning:** Automated build or test validation did not pass before publication. This project may not work as intended; review and fix it before relying on it. Any claims below that it works or its tests pass may be outdated.
<!-- campaign-validation-warning:end -->

# WNBA Live Score Tracker with Sportmicro API

Open-source WNBA live score tracker powered by the [Sportmicro](https://sportmicro.com) API. Explore Basketball WNBA data through a practical developer-focused example.

## Project Overview
This project demonstrates how developers can utilize the Sportmicro sports data in real applications, particularly focusing on live scores and event updates.

## Features
- Fetch data from Sportmicro
- Responsive developer-friendly interface
- Loading states and empty states
- API error handling
- Environment-based configuration
- Live event updates

## Prerequisites
- Node.js (v12 or later)
- NPM (Node package manager)
- A Sportmicro API key

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/<publisher>/sportmicro-wnba-live-score-tracker.git
   cd sportmicro-wnba-live-score-tracker
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables in a `.env` file, using the `.env.example` as a reference:
   ```bash
   cp .env.example .env
   ```
4. Replace `YOUR_SPORTMICRO_API_KEY` with your actual API key in the `.env` file.

## Running the Project
To run the project in development mode:
```bash
npm run dev
```

To build the project for production:
```bash
npm run build
npm start
```

## Running Tests
Currently, tests are not set up. To add tests, define them in a suitable testing framework and then specify them in the `test` script in `package.json`.

## Project Structure
- `pages/`: Application pages
- `components/`: Reusable components
- `api/`: API fetch logic
- `styles/`: Tailwind CSS styles

## Known Limitations
- The project does not currently have configured tests.

## License
MIT
