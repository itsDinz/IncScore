class HealthInsuranceApp {
    constructor() {
        this.form = document.getElementById('insuranceForm');
        this.formContainer = document.getElementById('formContainer');
        this.resultsContainer = document.getElementById('resultsContainer');
        this.loading = document.getElementById('loading');
        
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        this.form.addEventListener('submit', this.handleFormSubmit.bind(this));
        
        document.getElementById('newCalculation').addEventListener('click', () => {
            this.showForm();
        });
        
        document.getElementById('shareResults').addEventListener('click', () => {
            this.shareResults();
        });
    }

    async handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = this.collectFormData();
        
        if (!this.validateFormData(formData)) {
            alert('Please fill in all required fields.');
            return;
        }
        
        this.showLoading();
        
        try {
            const result = await this.calculateScore(formData);
            this.displayResults(result);
        } catch (error) {
            console.error('Error calculating score:', error);
            alert('There was an error calculating your score. Please try again.');
        } finally {
            this.hideLoading();
        }
    }

    collectFormData() {
        const formData = new FormData(this.form);
        
        // Collect health conditions
        const healthConditions = [];
        document.querySelectorAll('input[name="healthConditions"]:checked').forEach(checkbox => {
            healthConditions.push(checkbox.value);
        });
        
        // Collect family history
        const familyHistory = [];
        document.querySelectorAll('input[name="familyHistory"]:checked').forEach(checkbox => {
            familyHistory.push(checkbox.value);
        });
        
        return {
            age: parseInt(formData.get('age')),
            income: parseInt(formData.get('income')),
            healthConditions: healthConditions,
            chronicConditions: parseInt(formData.get('chronicConditions')) || 0,
            lifestyle: {
                smoking: formData.get('smoking'),
                exercise: formData.get('exercise'),
                diet: formData.get('diet'),
                alcohol: formData.get('alcohol')
            },
            familyHistory: familyHistory,
            coverage: {
                type: formData.get('coverageType'),
                deductible: parseInt(formData.get('deductible'))
            }
        };
    }

    validateFormData(data) {
        return data.age && 
               data.income !== null && 
               data.lifestyle.smoking && 
               data.lifestyle.exercise && 
               data.lifestyle.diet && 
               data.lifestyle.alcohol && 
               data.coverage.type && 
               data.coverage.deductible;
    }

    async calculateScore(userData) {
        const response = await fetch('/api/calculate-score', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });

        if (!response.ok) {
            throw new Error('Failed to calculate score');
        }

        return await response.json();
    }

    displayResults(result) {
        // Update score display
        document.getElementById('scoreValue').textContent = result.totalScore;
        
        // Update risk level
        const riskBadge = document.getElementById('riskBadge');
        const riskDescription = document.getElementById('riskDescription');
        
        riskBadge.textContent = result.riskLevel.level + ' Risk';
        riskBadge.className = `risk-badge ${result.riskLevel.color}`;
        riskDescription.textContent = result.riskLevel.description;
        
        // Update score breakdown
        this.displayScoreBreakdown(result.breakdown);
        
        // Update recommendations
        this.displayRecommendations(result.recommendations);
        
        // Show results and hide form
        this.showResults();
        
        // Animate score counter
        this.animateScore(result.totalScore);
    }

    displayScoreBreakdown(breakdown) {
        const breakdownGrid = document.getElementById('breakdownGrid');
        breakdownGrid.innerHTML = '';
        
        const categories = {
            age: 'Age Factor',
            health: 'Health Status',
            lifestyle: 'Lifestyle',
            coverage: 'Coverage Type',
            income: 'Income Level',
            familyHistory: 'Family History'
        };
        
        Object.entries(breakdown).forEach(([key, value]) => {
            const item = document.createElement('div');
            item.className = `breakdown-item ${value >= 0 ? 'positive' : 'negative'}`;
            
            item.innerHTML = `
                <h4>${categories[key]}</h4>
                <div class="score">${value >= 0 ? '+' : ''}${value}</div>
            `;
            
            breakdownGrid.appendChild(item);
        });
    }

    displayRecommendations(recommendations) {
        const recommendationsList = document.getElementById('recommendationsList');
        recommendationsList.innerHTML = '';
        
        if (recommendations.length === 0) {
            const item = document.createElement('li');
            item.textContent = 'Great job! Your health profile is excellent. Keep up the good work!';
            recommendationsList.appendChild(item);
        } else {
            recommendations.forEach(recommendation => {
                const item = document.createElement('li');
                item.textContent = recommendation;
                recommendationsList.appendChild(item);
            });
        }
    }

    animateScore(targetScore) {
        const scoreElement = document.getElementById('scoreValue');
        let currentScore = 0;
        const increment = targetScore / 50; // Animation duration
        
        const timer = setInterval(() => {
            currentScore += increment;
            if (currentScore >= targetScore) {
                currentScore = targetScore;
                clearInterval(timer);
            }
            scoreElement.textContent = Math.round(currentScore);
        }, 20);
    }

    showForm() {
        this.formContainer.style.display = 'block';
        this.resultsContainer.style.display = 'none';
        this.form.reset();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    showResults() {
        this.formContainer.style.display = 'none';
        this.resultsContainer.style.display = 'block';
        this.resultsContainer.classList.add('fade-in');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    showLoading() {
        this.loading.style.display = 'flex';
    }

    hideLoading() {
        this.loading.style.display = 'none';
    }

    shareResults() {
        const scoreValue = document.getElementById('scoreValue').textContent;
        const riskLevel = document.getElementById('riskBadge').textContent;
        
        const shareText = `My Health Insurance Score: ${scoreValue}/1000 (${riskLevel})
        
Check out this Health Insurance Score Calculator to get your personalized risk assessment!`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Health Insurance Score',
                text: shareText,
                url: window.location.href
            }).catch(console.error);
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(shareText).then(() => {
                alert('Results copied to clipboard!');
            }).catch(() => {
                alert('Unable to share. Please copy the URL manually.');
            });
        }
    }

    // Add form validation feedback
    addFormValidation() {
        const inputs = this.form.querySelectorAll('input[required], select[required]');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.style.borderColor = '#f56565';
                } else {
                    input.style.borderColor = '#48bb78';
                }
            });
            
            input.addEventListener('input', () => {
                if (input.value) {
                    input.style.borderColor = '#48bb78';
                }
            });
        });
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    const app = new HealthInsuranceApp();
    app.addFormValidation();
    
    // Add smooth scrolling for better UX
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // Add progressive enhancement
    if ('serviceWorker' in navigator) {
        // Could add service worker for offline functionality
        console.log('Service Worker support detected');
    }
});

// Add utility functions
const Utils = {
    formatCurrency: (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0
        }).format(amount);
    },
    
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HealthInsuranceApp;
}