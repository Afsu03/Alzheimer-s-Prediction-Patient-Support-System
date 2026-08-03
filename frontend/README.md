# Frontend - Humanized UI for Alzheimer's Prediction System

## Overview

A modern, accessible React frontend for the Alzheimer's prediction system. Built with Vite, React Router, Zustand, and Tailwind CSS.

## Features

### 🎨 User Interfaces

1. **Dashboard**
   - Overview statistics (total patients, assessments, confidence)
   - Cognitive progress charts
   - Recent assessments list
   - Quick access to key features

2. **Assessment Page**
   - Organized form with collapsible sections
   - 12 clinical input fields
   - Real-time diagnosis prediction
   - Confidence visualization
   - Personalized recommendations
   - Next steps guidance

3. **Components**
   - DiagnosisCard: Results display with confidence metrics
   - AssessmentForm: Structured form with validation
   - ProgressChart: Cognitive trend visualization
   - RecommendationsList: Personalized care recommendations
   - Alert: Flexible notification system
   - StatCard: Key metrics display
   - Header: Navigation and user menu

### ✨ Design System

- **Colors**: Clean blue primary palette with success/warning/danger states
- **Typography**: Inter font family, clear hierarchy
- **Spacing**: Consistent 4px base unit
- **Components**: Pre-styled buttons, inputs, cards, forms
- **Animations**: Smooth fade-in transitions

### 🔧 Tech Stack

```
React 18.2              - UI framework
React Router 6          - Client-side routing
Vite 4.4                - Build tool
Tailwind CSS 3.3        - Styling
Zustand 4.3             - State management
Axios 1.4               - HTTP client
Recharts 2.7            - Data visualization
Lucide Icons            - Icon library
Date-fns 2.30           - Date utilities
```

## Project Structure

```
frontend/
├── src/
│   ├── components/              # Reusable React components
│   │   ├── Alert.jsx            # Notification component
│   │   ├── AssessmentForm.jsx   # Patient assessment form
│   │   ├── DiagnosisCard.jsx    # Diagnosis results display
│   │   ├── Header.jsx           # Navigation header
│   │   ├── ProgressChart.jsx    # Cognitive progress chart
│   │   ├── RecommendationsList.jsx  # Care recommendations
│   │   └── StatCard.jsx         # Metric display card
│   ├── pages/                   # Page components
│   │   ├── Dashboard.jsx        # Main dashboard
│   │   └── AssessmentPage.jsx   # Assessment workflow
│   ├── services/                # API integration
│   │   └── api.js               # Axios client & endpoints
│   ├── store/                   # State management
│   │   └── store.js             # Zustand store
│   ├── styles/                  # Global styles
│   │   └── index.css            # Tailwind + custom CSS
│   ├── App.jsx                  # Root component
│   └── main.jsx                 # Entry point
├── index.html                   # HTML template
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind theme
├── package.json                 # Dependencies
└── README.md                    # This file
```

## Installation & Setup

### Prerequisites
- Node.js 16+
- npm or yarn

### Install Dependencies

```bash
cd frontend
npm install
```

### Development Server

```bash
npm run dev
```

Server runs on `http://localhost:3000`

### Build for Production

```bash
npm run build
```

Output in `dist/` directory

## API Integration

The frontend connects to a backend API with the following endpoints:

### Prediction Endpoints

**POST /api/predict** - Single patient prediction
```json
{
  "patient_data": {
    "Age": 72,
    "MMSE_Score": 20,
    ...
  },
  "model_name": "random_forest"
}
```

**POST /api/predict/batch** - Batch predictions
```json
{
  "patients": [{...}, {...}],
  "model_name": "random_forest"
}
```

**GET /api/models/info** - Available models

**GET /api/recommendations/{diagnosis}** - Personalized recommendations

## Component Examples

### AssessmentForm
Collapsible form with 12 clinical inputs organized by category.

### DiagnosisCard
Displays prediction results with:
- Diagnosis label (color-coded)
- Confidence percentage
- Probability distribution bar chart

### ProgressChart
Line chart showing cognitive assessment trends over time.

## State Management

Using Zustand for global state:

```javascript
import useStore from './store/store';

const { patients, predictions, isLoading } = useStore();
```

## Styling

### Tailwind Classes

Pre-defined utility classes:
- `.btn` - Button base
- `.btn-primary` - Primary button
- `.btn-outline` - Outline button
- `.card` - Card component
- `.input` - Form input
- `.label` - Form label

### Custom CSS

Animations and component variants in `src/styles/index.css`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Code splitting with React Router
- Lazy loading of components
- Memoization of expensive computations
- Optimized bundle with Vite

## Accessibility

- ARIA labels on form inputs
- Semantic HTML structure
- Keyboard navigation support
- Color contrast compliance (WCAG AA)
- Screen reader friendly

## Environment Variables

Create `.env` file:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Future Enhancements

1. **Patient Management**
   - Patient list/directory
   - Edit patient profiles
   - Assessment history

2. **Advanced Features**
   - Caregiver dashboard
   - Progress notifications
   - Export reports
   - Multi-language support

3. **Analytics**
   - Cohort analysis
   - Population health metrics
   - Predictive modeling

4. **Mobile**
   - Responsive mobile UI
   - Native mobile apps
   - Offline support

## Contributing

1. Create feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit changes (`git commit -m 'Add AmazingFeature'`)
3. Push to branch (`git push origin feature/AmazingFeature`)
4. Open Pull Request

## License

MIT License - See LICENSE file for details

## Support

For issues or questions:
- Open GitHub Issue
- Contact development team
- Check documentation
