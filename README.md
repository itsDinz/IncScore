# Health Insurance Score Calculator

A comprehensive web application that calculates personalized health insurance scores based on individual health profiles, lifestyle factors, and coverage preferences.

## Features

### 🏥 Comprehensive Health Assessment
- **Personal Information**: Age and income factors
- **Health Conditions**: Pre-existing conditions and chronic diseases
- **Lifestyle Factors**: Smoking, exercise, diet, and alcohol consumption
- **Family History**: Genetic predisposition risks
- **Coverage Preferences**: Insurance type and deductible preferences

### 📊 Advanced Scoring Algorithm
- **Multi-factor Analysis**: Considers 6 key categories affecting insurance risk
- **Weighted Scoring**: Each factor contributes proportionally to overall risk
- **Risk Categorization**: Low, Medium, High, and Very High risk levels
- **Score Range**: 50-1000 point scale for precise assessment

### 💡 Personalized Recommendations
- **Actionable Insights**: Specific recommendations to improve health scores
- **Lifestyle Guidance**: Exercise, diet, and smoking cessation advice
- **Coverage Optimization**: Deductible and plan type suggestions
- **Health Management**: Preventive care and condition management tips

### 🎨 Modern User Experience
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Beautiful UI**: Modern gradient design with smooth animations
- **Interactive Elements**: Hover effects and form validation
- **Loading States**: Professional loading indicators during calculations
- **Result Sharing**: Share your health score with others

## Technology Stack

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web application framework
- **CORS**: Cross-origin resource sharing
- **Body Parser**: Request parsing middleware

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations and responsive design
- **JavaScript ES6+**: Interactive functionality and API communication
- **Font Awesome**: Icon library
- **Google Fonts**: Inter font family

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd health-insurance-scorer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the application**
   ```bash
   npm start
   ```

4. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

## Usage

### Step 1: Personal Information
- Enter your age (18-100 years)
- Provide your annual income

### Step 2: Health Conditions
- Select any existing health conditions
- Specify the number of chronic conditions

### Step 3: Lifestyle Assessment
- Choose your smoking status
- Select exercise frequency
- Rate your diet quality
- Indicate alcohol consumption level

### Step 4: Family History
- Check any family history of major health conditions

### Step 5: Coverage Preferences
- Select desired coverage type (Basic/Standard/Premium)
- Choose preferred deductible amount

### Step 6: Get Your Score
- Click "Calculate Insurance Score"
- View your comprehensive results including:
  - Overall health insurance score (0-1000)
  - Risk level classification
  - Detailed score breakdown by category
  - Personalized recommendations

## Scoring Algorithm

### Categories and Weights

1. **Age Factor (20-30%)**
   - Younger ages receive higher scores
   - Score decreases with age due to increased health risks

2. **Health Status (30-40%)**
   - Pre-existing conditions reduce score
   - Chronic conditions have cumulative negative impact
   - Specific conditions weighted by insurance risk

3. **Lifestyle (15-25%)**
   - Smoking: Major negative impact
   - Exercise: Significant positive impact
   - Diet quality: Moderate impact
   - Alcohol consumption: Variable impact

4. **Coverage Preferences (10-15%)**
   - Higher deductibles increase score (lower premiums)
   - Basic coverage preferred over premium for score

5. **Income Level (5-10%)**
   - Higher income slightly improves score
   - Indicates financial stability

6. **Family History (5-10%)**
   - Genetic predisposition affects risk assessment
   - Multiple family conditions compound risk

### Risk Levels

- **Low Risk (700-1000)**: Excellent health profile, lowest insurance premiums
- **Medium Risk (500-699)**: Average health profile, standard premiums
- **High Risk (300-499)**: Higher risk profile, elevated premiums
- **Very High Risk (50-299)**: Significant health concerns, highest premiums

## API Endpoints

### `GET /`
Returns the main application interface

### `POST /api/calculate-score`
Calculates health insurance score based on user profile

**Request Body:**
```json
{
  "age": 30,
  "income": 75000,
  "healthConditions": ["high_bp"],
  "chronicConditions": 1,
  "lifestyle": {
    "smoking": "never",
    "exercise": "weekly",
    "diet": "good",
    "alcohol": "moderate"
  },
  "familyHistory": ["diabetes"],
  "coverage": {
    "type": "standard",
    "deductible": 2500
  }
}
```

**Response:**
```json
{
  "totalScore": 520,
  "breakdown": {
    "age": 150,
    "health": 100,
    "lifestyle": 120,
    "coverage": 30,
    "income": 30,
    "familyHistory": 25
  },
  "riskLevel": {
    "level": "Medium",
    "color": "yellow",
    "description": "Moderate health profile with average insurance risk"
  },
  "recommendations": [
    "Regular exercise can significantly improve your health profile",
    "Regular health checkups and condition management can help maintain better rates"
  ]
}
```

### `GET /api/health`
Health check endpoint

## Development

### Running in Development Mode
```bash
npm run dev
```

### File Structure
```
health-insurance-scorer/
├── server.js              # Express server and scoring algorithm
├── package.json           # Dependencies and scripts
├── public/                # Static files
│   ├── index.html         # Main HTML file
│   ├── styles.css         # CSS styles
│   └── script.js          # Frontend JavaScript
└── README.md              # Documentation
```

### Adding New Features

1. **New Health Conditions**: Update the scoring algorithm in `server.js`
2. **UI Improvements**: Modify `styles.css` and `index.html`
3. **Additional Metrics**: Extend the form and calculation logic

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Disclaimer

This application is for educational and informational purposes only. The calculated scores are estimates and should not be used as the sole basis for insurance decisions. Consult with qualified insurance professionals for actual coverage and pricing.

## Support

For support or questions, please open an issue in the repository or contact the development team.

---

**Built with ❤️ for better health insurance decision-making**