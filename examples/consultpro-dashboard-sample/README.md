# ConsultPro Financial Dashboard

A modern frontend application for consulting firms to manage contracts, payrolls, taxes, cash flow, and financials for startups and small businesses.

## Features

- **Dashboard**: Visual overview of key financial metrics with interactive charts
- **Client Management**: Track client information, contracts, and revenue
- **Contract Management**: Manage contracts, timelines, and deliverables
- **Payroll Processing**: Handle employee payroll, benefits, and compensation
- **Tax Management**: Track tax liabilities and deadlines
- **Cash Flow Analysis**: Monitor and project cash flow
- **Financial Reporting**: Generate and export financial reports

## Tech Stack

- **Framework**: Next.js
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Tremor, Headless UI
- **Icons**: Heroicons
- **Charts**: Recharts

## Getting Started

### Prerequisites

- Node.js (v16 or newer)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/consultpro.git
cd consultpro
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application

## Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx       # Root layout component
│   ├── page.tsx         # Dashboard page
│   └── globals.css      # Global styles
├── components/
│   ├── dashboard/       # Dashboard-specific components
│   ├── layout/          # Layout components (header, sidebar)
│   └── ui/              # Reusable UI components
├── contexts/            # React contexts for state management
├── hooks/               # Custom React hooks
└── lib/
    └── utils.ts         # Utility functions
```

## Development

### Building for Production

```bash
npm run build
```

### Running the Production Build

```bash
npm start
```

## License

MIT 