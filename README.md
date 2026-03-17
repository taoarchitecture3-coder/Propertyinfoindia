# PropertyInfo India - Construction & Legal Information Portal

A comprehensive web application providing accurate construction cost estimates, stamp duty calculations, and home loan EMI calculations for properties across India. Built with React, TypeScript, and Express.js.

## 🏗️ Features

### Core Calculators
- **Construction Cost Calculator**: Get accurate construction cost estimates for 50+ Indian cities
- **Stamp Duty Calculator**: Calculate property registration charges for all Indian states
- **Home Loan EMI Calculator**: Calculate monthly loan payments with detailed breakdowns

### SEO-Optimized Pages
- **Programmatic SEO**: Automatically generated pages for construction costs by city
- **State-wise Stamp Duty Guides**: Comprehensive guides for all Indian states
- **Responsive Design**: Mobile-first design with modern UI/UX

### Data Coverage
- **50+ Cities**: Major cities including Pune, Mumbai, Bengaluru, Chennai, Delhi, Hyderabad, and more
- **15+ States**: Complete stamp duty data for all major Indian states
- **Real-time Calculations**: Instant calculations with detailed cost breakdowns

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd property-info-india
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
property-info-india/
├── api/                    # Express.js backend
│   ├── routes/            # API routes
│   │   ├── auth.ts        # Authentication routes
│   │   └── seo.ts         # SEO routes (sitemap, robots.txt)
│   ├── app.ts             # Express app configuration
│   └── server.ts          # Server entry point
├── src/                   # React frontend
│   ├── components/        # React components
│   │   ├── ConstructionCostCalculator.tsx
│   │   ├── StampDutyCalculator.tsx
│   │   └── EMICalculator.tsx
│   ├── data/             # Static data files
│   │   ├── constructionData.json
│   │   ├── stampDutyData.json
│   │   └── propertyData.csv
│   ├── pages/            # Page components
│   │   ├── Home.tsx
│   │   ├── ConstructionCostPage.tsx
│   │   └── StampDutyPage.tsx
│   ├── utils/            # Utility functions
│   │   └── generatePages.ts
│   └── App.tsx            # Main app component
├── public/               # Static assets
└── package.json          # Dependencies and scripts
```

## 🧮 Calculator Details

### Construction Cost Calculator
- **City Selection**: Choose from 50+ Indian cities
- **Area Input**: Enter construction area in square feet
- **Quality Levels**: Basic, Standard, and Premium construction options
- **Cost Breakdown**: Detailed labour and material cost analysis
- **Real-time Updates**: Instant calculations as you type

### Stamp Duty Calculator
- **State Selection**: All Indian states with current rates
- **Gender-based Rates**: Different rates for male and female buyers
- **Registration Fees**: Including maximum caps
- **Total Cost Calculation**: Combined stamp duty and registration fees

### EMI Calculator
- **Loan Amount**: Flexible loan amount input
- **Interest Rates**: Customizable annual interest rates
- **Tenure Options**: 1-30 years loan tenure
- **Payment Breakdown**: Principal vs interest visualization

## 📊 Data Sources

Construction costs are based on current market rates from:
- Industry reports (JK Cement, SVTN, JSW)
- Local builder associations
- Real estate market analysis

Stamp duty rates are sourced from:
- State government IGR (Inspector General of Registration) websites
- Official notifications and circulars
- Recent policy updates

## 🔧 API Endpoints

### SEO Endpoints
- `GET /api/sitemap.xml` - Dynamic XML sitemap
- `GET /api/robots.txt` - Robots.txt file

### Health Check
- `GET /api/health` - Server health status

## 🎯 SEO Features

### Programmatic SEO
- **Dynamic Pages**: Auto-generated pages for all cities and states
- **Schema Markup**: FAQ schema for better search visibility
- **Meta Tags**: Optimized titles and descriptions
- **Clean URLs**: SEO-friendly URL structure

### Content Strategy
- **City-specific Content**: Unique content for each city
- **State-wise Guides**: Comprehensive stamp duty information
- **FAQ Sections**: Frequently asked questions for each location
- **Internal Linking**: Strategic linking between related pages

## 💰 Monetization Ready

### Ad Placement Areas
- **Header Ads**: Responsive ad units in header
- **Content Ads**: Mid-content ad placements
- **Sidebar Ads**: Sidebar ad spaces
- **Footer Ads**: Footer advertisement areas

### Affiliate Opportunities
- **Home Loan Partners**: Integration with loan providers
- **Insurance Partners**: Property insurance recommendations
- **Legal Services**: Legal document preparation services
- **Construction Materials**: Building material suppliers

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet Friendly**: Perfect tablet experience
- **Desktop Optimized**: Full-featured desktop version
- **Cross-browser**: Compatible with all modern browsers

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Environment Variables
Create a `.env` file with:
```
NODE_ENV=production
PORT=3000
```

## 🛠️ Technology Stack

### Frontend
- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icons
- **React Router**: Client-side routing

### Backend
- **Express.js**: Fast Node.js framework
- **TypeScript**: Type-safe backend development
- **CORS**: Cross-origin resource sharing
- **Nodemon**: Development server with auto-restart

### Build Tools
- **Vite**: Fast build tool and dev server
- **ESLint**: Code linting
- **TypeScript**: Type checking
- **Concurrently**: Run multiple commands simultaneously

## 📈 Performance

- **Fast Loading**: Optimized bundle sizes
- **Lazy Loading**: Components load on demand
- **Image Optimization**: Optimized images and assets
- **Caching**: Strategic caching strategies
- **CDN Ready**: Easy CDN integration

## 🔒 Security

- **Input Validation**: All user inputs are validated
- **XSS Protection**: Cross-site scripting prevention
- **CORS Configuration**: Proper CORS setup
- **HTTPS Ready**: SSL/TLS ready for production

## 📞 Support

For questions, issues, or contributions:
- Create an issue in the repository
- Submit a pull request for improvements
- Contact the development team

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Data sources: Various government websites and industry reports
- Icons: Lucide React icon library
- Framework: React and Express.js communities
- Styling: Tailwind CSS framework

---

**Made with ❤️ for the Indian property market**