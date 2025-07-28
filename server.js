const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Health Insurance Scoring Algorithm
class HealthInsuranceScorer {
  constructor() {
    this.baseScore = 100;
    this.maxScore = 1000;
    this.minScore = 50;
  }

  calculateScore(userProfile) {
    let score = this.baseScore;

    // Age factor (20-30% of score)
    score += this.calculateAgeScore(userProfile.age);

    // Health conditions factor (30-40% of score)
    score += this.calculateHealthScore(userProfile.healthConditions, userProfile.chronicConditions);

    // Lifestyle factor (15-25% of score)
    score += this.calculateLifestyleScore(userProfile.lifestyle);

    // Coverage preferences factor (10-15% of score)
    score += this.calculateCoverageScore(userProfile.coverage);

    // Income factor (5-10% of score)
    score += this.calculateIncomeScore(userProfile.income);

    // Family history factor (5-10% of score)
    score += this.calculateFamilyHistoryScore(userProfile.familyHistory);

    // Ensure score is within bounds
    score = Math.max(this.minScore, Math.min(this.maxScore, score));

    return {
      totalScore: Math.round(score),
      breakdown: this.getScoreBreakdown(userProfile),
      riskLevel: this.getRiskLevel(score),
      recommendations: this.getRecommendations(score, userProfile)
    };
  }

  calculateAgeScore(age) {
    if (age < 25) return 200; // Young, lower risk
    if (age < 35) return 150;
    if (age < 45) return 100;
    if (age < 55) return 50;
    if (age < 65) return 0;
    return -50; // Higher age, higher risk
  }

  calculateHealthScore(conditions, chronicConditions) {
    let score = 150;
    
    // Deduct for existing conditions
    if (conditions.includes('diabetes')) score -= 100;
    if (conditions.includes('heart_disease')) score -= 120;
    if (conditions.includes('cancer_history')) score -= 150;
    if (conditions.includes('high_bp')) score -= 50;
    if (conditions.includes('asthma')) score -= 30;
    if (conditions.includes('obesity')) score -= 80;
    
    // Chronic conditions impact
    score -= chronicConditions * 40;
    
    return score;
  }

  calculateLifestyleScore(lifestyle) {
    let score = 0;
    
    if (lifestyle.smoking === 'never') score += 100;
    else if (lifestyle.smoking === 'former') score += 50;
    else if (lifestyle.smoking === 'occasional') score -= 50;
    else if (lifestyle.smoking === 'regular') score -= 150;
    
    if (lifestyle.exercise === 'daily') score += 80;
    else if (lifestyle.exercise === 'weekly') score += 50;
    else if (lifestyle.exercise === 'monthly') score += 20;
    else score -= 30;
    
    if (lifestyle.diet === 'excellent') score += 60;
    else if (lifestyle.diet === 'good') score += 30;
    else if (lifestyle.diet === 'fair') score += 10;
    else score -= 20;
    
    if (lifestyle.alcohol === 'none') score += 40;
    else if (lifestyle.alcohol === 'moderate') score += 20;
    else if (lifestyle.alcohol === 'heavy') score -= 60;
    
    return score;
  }

  calculateCoverageScore(coverage) {
    let score = 0;
    
    // Higher deductible = higher score (lower premium)
    if (coverage.deductible >= 5000) score += 80;
    else if (coverage.deductible >= 2500) score += 50;
    else if (coverage.deductible >= 1000) score += 20;
    
    // Coverage type
    if (coverage.type === 'basic') score += 60;
    else if (coverage.type === 'standard') score += 30;
    else if (coverage.type === 'premium') score -= 20;
    
    return score;
  }

  calculateIncomeScore(income) {
    if (income >= 100000) return 50;
    if (income >= 75000) return 30;
    if (income >= 50000) return 20;
    if (income >= 30000) return 10;
    return 0;
  }

  calculateFamilyHistoryScore(familyHistory) {
    let score = 50;
    
    if (familyHistory.includes('heart_disease')) score -= 30;
    if (familyHistory.includes('diabetes')) score -= 25;
    if (familyHistory.includes('cancer')) score -= 40;
    if (familyHistory.includes('stroke')) score -= 35;
    
    return score;
  }

  getScoreBreakdown(profile) {
    return {
      age: this.calculateAgeScore(profile.age),
      health: this.calculateHealthScore(profile.healthConditions, profile.chronicConditions),
      lifestyle: this.calculateLifestyleScore(profile.lifestyle),
      coverage: this.calculateCoverageScore(profile.coverage),
      income: this.calculateIncomeScore(profile.income),
      familyHistory: this.calculateFamilyHistoryScore(profile.familyHistory)
    };
  }

  getRiskLevel(score) {
    if (score >= 700) return { level: 'Low', color: 'green', description: 'Excellent health profile with low insurance risk' };
    if (score >= 500) return { level: 'Medium', color: 'yellow', description: 'Moderate health profile with average insurance risk' };
    if (score >= 300) return { level: 'High', color: 'orange', description: 'Higher risk profile requiring careful consideration' };
    return { level: 'Very High', color: 'red', description: 'High-risk profile with significant health concerns' };
  }

  getRecommendations(score, profile) {
    const recommendations = [];
    
    if (profile.lifestyle.smoking !== 'never') {
      recommendations.push('Consider smoking cessation programs to improve your health score');
    }
    
    if (profile.lifestyle.exercise === 'rarely' || profile.lifestyle.exercise === 'never') {
      recommendations.push('Regular exercise can significantly improve your health profile');
    }
    
    if (profile.coverage.deductible < 2500) {
      recommendations.push('Consider a higher deductible plan to reduce premium costs');
    }
    
    if (profile.healthConditions.length > 0) {
      recommendations.push('Regular health checkups and condition management can help maintain better rates');
    }
    
    if (score < 400) {
      recommendations.push('Consider working with a healthcare provider to develop a comprehensive health improvement plan');
    }
    
    return recommendations;
  }
}

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/api/calculate-score', (req, res) => {
  try {
    const scorer = new HealthInsuranceScorer();
    const result = scorer.calculateScore(req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: 'Invalid input data' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Health Insurance Scorer API is running' });
});

app.listen(PORT, () => {
  console.log(`Health Insurance Scorer API running on port ${PORT}`);
});