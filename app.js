// Exercise Library Data
const exerciseLibrary = [
    { id: 1, name: "Walking", category: "cardio", description: "Brisk walking to start your fitness journey", progression: "Beginner: 10 min → Advanced: 45 min", caloriesPerHour: 200 },
    { id: 2, name: "Running", category: "cardio", description: "Great for burning calories and heart health", progression: "Beginner: 1 min run/2 min walk → Advanced: 5k run", caloriesPerHour: 600 },
    { id: 3, name: "Jumping Jacks", category: "cardio", description: "Full body cardio exercise", progression: "Beginner: 20 reps → Advanced: 100 reps", caloriesPerHour: 400 },
    { id: 4, name: "Squats", category: "strength", description: "Build leg and glute strength", progression: "Beginner: Body weight 10 reps → Advanced: Weighted 30 reps", caloriesPerHour: 300 },
    { id: 5, name: "Push-ups", category: "strength", description: "Upper body strength", progression: "Beginner: Knee push-ups 5 reps → Advanced: 30 standard", caloriesPerHour: 350 },
    { id: 6, name: "Lunges", category: "strength", description: "Leg and balance improvement", progression: "Beginner: 10 each leg → Advanced: 30 weighted", caloriesPerHour: 320 },
    { id: 7, name: "Plank", category: "strength", description: "Core stability", progression: "Beginner: 15 sec → Advanced: 60 sec", caloriesPerHour: 250 },
    { id: 8, name: "Yoga Stretch", category: "flexibility", description: "Full body stretching", progression: "Beginner: 5 min → Advanced: 20 min flow", caloriesPerHour: 150 },
    { id: 9, name: "Arm Circles", category: "flexibility", description: "Shoulder mobility", progression: "Beginner: 10 circles → Advanced: 50 circles", caloriesPerHour: 100 },
];

// Age-specific healthy BMI ranges
function getAgeAdjustedBMIrange(age) {
    if (age < 18) {
        return { min: 15, max: 22, ideal: "18.5" };
    } else if (age >= 18 && age <= 40) {
        return { min: 18.5, max: 24.9, ideal: "22" };
    } else if (age >= 41 && age <= 60) {
        return { min: 20, max: 26, ideal: "23" };
    } else {
        return { min: 21, max: 27, ideal: "24" };
    }
}

// Get health status with detailed advice
function getHealthStatus(bmi, age) {
    const range = getAgeAdjustedBMIrange(age);
    
    if (!bmi) return { status: "unknown", message: "Enter your details", advice: "", color: "#666" };
    
    if (bmi < range.min) {
        return {
            status: "underweight",
            message: "⚠️ You're Underweight for Your Age",
            advice: `For age ${age}, healthy BMI range is ${range.min}–${range.max}. You need to gain healthy weight.`,
            color: "#2196F3",
            action: "gain"
        };
    } else if (bmi > range.max) {
        if (bmi > 32) {
            return {
                status: "obese",
                message: "⚠️ You're in the Obese Range",
                advice: `Your BMI is ${bmi}. For age ${age}, healthy range is ${range.min}–${range.max}. Start with gentle exercise and consult a doctor.`,
                color: "#f44336",
                action: "lose"
            };
        }
        return {
            status: "overweight",
            message: "📊 You're Overweight for Your Age",
            advice: `Your BMI ${bmi} is above the healthy range (${range.min}–${range.max}) for age ${age}. Follow this plan to reach your ideal weight.`,
            color: "#FF9800",
            action: "lose"
        };
    } else {
        return {
            status: "fit",
            message: "🎉 Congratulations! You're Fit!",
            advice: `Your BMI ${bmi} is perfectly within the healthy range (${range.min}–${range.max}) for age ${age}. Maintain this with balanced nutrition and regular exercise.`,
            color: "#4CAF50",
            action: "maintain"
        };
    }
}

// Generate 7-day diet plan based on health status
function getDietPlan(healthStatus, calories, bmi) {
    const plans = {
        underweight: {
            title: "🥑 Healthy Weight Gain Diet Plan (7 Days)",
            goal: "Add 300-500 calories daily with nutrient-dense foods",
            days: [
                { day: "Day 1", meals: ["Breakfast: Oatmeal with banana, peanut butter, and honey", "Lunch: Rice with chicken, avocado, and olive oil", "Snack: Greek yogurt with nuts and berries", "Dinner: Pasta with meat sauce and parmesan", "Before Bed: Glass of warm milk"] },
                { day: "Day 2", meals: ["Breakfast: 3-egg omelet with cheese and toast", "Lunch: Beef burger with sweet potato fries", "Snack: Protein shake with banana", "Dinner: Salmon with quinoa and roasted veggies", "Before Bed: Cottage cheese"] },
                { day: "Day 3", meals: ["Breakfast: Smoothie with protein powder, milk, mango", "Lunch: Tuna sandwich with whole grain bread", "Snack: Trail mix and dried fruits", "Dinner: Lamb curry with rice", "Before Bed: Yogurt with honey"] }
            ]
        },
        overweight: {
            title: "🔥 Healthy Weight Loss Diet Plan (7 Days)",
            goal: "Reduce 500 calories daily with high protein, low carbs",
            days: [
                { day: "Day 1", meals: ["Breakfast: Greek yogurt with berries (300 cal)", "Lunch: Grilled chicken salad with olive oil (400 cal)", "Snack: Apple with 10 almonds (150 cal)", "Dinner: Baked salmon with broccoli (450 cal)", "Drink: 3L water minimum"] },
                { day: "Day 2", meals: ["Breakfast: 2 eggs with spinach (250 cal)", "Lunch: Lentil soup with whole grain bread (350 cal)", "Snack: Carrot sticks with hummus (100 cal)", "Dinner: Grilled fish with cauliflower rice (400 cal)", "Drink: Green tea 2x daily"] },
                { day: "Day 3", meals: ["Breakfast: Overnight oats with chia seeds (280 cal)", "Lunch: Turkey wrap with lettuce (380 cal)", "Snack: Small orange (60 cal)", "Dinner: Stir-fry tofu with vegetables (420 cal)", "Drink: Infused water"] }
            ]
        },
        obese: {
            title: "💪 Doctor-Recommended Weight Loss Plan",
            goal: "Slow, sustainable weight loss with medical guidance",
            days: [
                { day: "Day 1", meals: ["Breakfast: 2 boiled eggs + 1 fruit", "Lunch: Large salad with grilled chicken", "Snack: Cucumber slices", "Dinner: Steamed fish + vegetables", "Note: No sugar, no processed food"] },
                { day: "Day 2", meals: ["Breakfast: Oatmeal with cinnamon", "Lunch: Chicken soup + salad", "Snack: Handful of almonds", "Dinner: Grilled tofu + steamed broccoli", "Note: Walk 3000 steps daily"] }
            ]
        },
        fit: {
            title: "🌟 Maintenance & Performance Diet Plan",
            goal: "Maintain current weight with balanced nutrition",
            days: [
                { day: "Day 1", meals: ["Breakfast: Whole grain toast with avocado", "Lunch: Quinoa bowl with veggies and chicken", "Snack: Fruit smoothie", "Dinner: Grilled fish with sweet potato", "Note: Keep portions consistent"] },
                { day: "Day 2", meals: ["Breakfast: Smoothie bowl with granola", "Lunch: Brown rice with lean beef", "Snack: Rice cakes with hummus", "Dinner: Shrimp stir-fry with noodles", "Note: Try 1 new healthy recipe weekly"] }
            ]
        }
    };
    
    return plans[healthStatus] || plans.fit;
}

// Global variables
let userData = {
    name: '',
    height: null,
    weight: null,
    age: null,
    gender: '',
    activityLevel: 1.55,
    weightHistory: [],
    completedWorkouts: []
};

let weightChart = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadUserData();
    setupEventListeners();
    updateAllDisplays();
    renderExerciseLibrary();
});

function loadUserData() {
    const saved = localStorage.getItem('fitguide_user_data');
    if (saved) {
        userData = JSON.parse(saved);
        if (!userData.weightHistory) userData.weightHistory = [];
        if (!userData.completedWorkouts) userData.completedWorkouts = [];
    }
}

function saveUserData() {
    localStorage.setItem('fitguide_user_data', JSON.stringify(userData));
}

function setupEventListeners() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const page = btn.dataset.page;
            switchPage(page);
        });
    });
    
    document.getElementById('profileForm').addEventListener('submit', (e) => {
        e.preventDefault();
        updateUserProfile();
    });
    
    document.getElementById('logWeightBtn').addEventListener('click', () => {
        logWeight();
    });
    
    document.getElementById('resetDataBtn').addEventListener('click', () => {
        if (confirm('Are you sure? This will delete all your progress.')) {
            localStorage.clear();
            location.reload();
        }
    });
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderExerciseLibrary(btn.dataset.category);
        });
    });
}

function switchPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.page === pageId);
    });
    
    if (pageId === 'dashboard') {
        updateDashboard();
    } else if (pageId === 'nutrition') {
        renderDietPlanPage();
    }
}

function updateUserProfile() {
    userData.name = document.getElementById('name').value || 'Fitness Enthusiast';
    userData.height = parseFloat(document.getElementById('height').value);
    userData.weight = parseFloat(document.getElementById('weight').value);
    userData.age = parseInt(document.getElementById('age').value);
    userData.gender = document.getElementById('gender').value;
    userData.activityLevel = parseFloat(document.getElementById('activityLevel').value);
    
    if (userData.weightHistory.length === 0 && userData.weight) {
        userData.weightHistory.push({
            date: new Date().toISOString().split('T')[0],
            weight: userData.weight
        });
    }
    
    saveUserData();
    updateAllDisplays();
    alert('✅ Analysis complete! Check your personalized health status and diet plan.');
}

function calculateBMI() {
    if (!userData.height || !userData.weight) return null;
    const heightM = userData.height / 100;
    const bmi = userData.weight / (heightM * heightM);
    return Math.round(bmi * 10) / 10;
}

function calculateBMR() {
    if (!userData.weight || !userData.height || !userData.age) return null;
    let bmr;
    if (userData.gender === 'male') {
        bmr = 10 * userData.weight + 6.25 * userData.height - 5 * userData.age + 5;
    } else {
        bmr = 10 * userData.weight + 6.25 * userData.height - 5 * userData.age - 161;
    }
    return bmr;
}

function calculateTDEE() {
    const bmr = calculateBMR();
    if (!bmr) return null;
    return Math.round(bmr * userData.activityLevel);
}

function getCalorieTarget() {
    const tdee = calculateTDEE();
    const bmi = calculateBMI();
    const healthStatus = bmi && userData.age ? getHealthStatus(bmi, userData.age) : null;
    
    if (!tdee) return null;
    
    if (healthStatus && healthStatus.action === 'lose') {
        return tdee - 500;
    } else if (healthStatus && healthStatus.action === 'gain') {
        return tdee + 400;
    }
    return tdee;
}

function updateAllDisplays() {
    updateDashboard();
    populateProfileForm();
}

function updateDashboard() {
    const bmi = calculateBMI();
    const healthStatus = bmi && userData.age ? getHealthStatus(bmi, userData.age) : null;
    const calories = getCalorieTarget();
    const workouts = getRecommendedWorkouts(healthStatus);
    const range = userData.age ? getAgeAdjustedBMIrange(userData.age) : null;
    
    // Update health status card
    if (healthStatus && healthStatus.status !== 'unknown') {
        const statusCard = document.getElementById('healthStatusCard');
        const badge = document.getElementById('statusBadge');
        const message = document.getElementById('healthMessage');
        const advice = document.getElementById('healthAdvice');
        
        badge.textContent = healthStatus.message;
        badge.className = `status-badge ${healthStatus.status}`;
        message.textContent = healthStatus.message;
        advice.textContent = healthStatus.advice;
        statusCard.style.background = `linear-gradient(135deg, ${healthStatus.color} 0%, ${healthStatus.color}dd 100%)`;
    }
    
    document.getElementById('bmiValue').textContent = bmi || '--';
    document.getElementById('bmiStatus').textContent = healthStatus ? healthStatus.message : '--';
    if (range) {
        document.getElementById('healthyRange').innerHTML = `${range.min} - ${range.max}<div class="stat-sub">for age ${userData.age}</div>`;
    }
    document.getElementById('caloriesValue').textContent = calories || '--';
    
    if (healthStatus && healthStatus.action === 'lose') {
        document.getElementById('calorieAdvice').textContent = 'to reach healthy weight';
    } else if (healthStatus && healthStatus.action === 'gain') {
        document.getElementById('calorieAdvice').textContent = 'to gain healthy weight';
    } else {
        document.getElementById('calorieAdvice').textContent = 'to maintain fitness';
    }
    
    renderActionPlan(healthStatus, calories);
    renderTodaysWorkout(workouts);
    renderWeightChart();
    renderGoalProgress(healthStatus);
}

function renderActionPlan(healthStatus, calories) {
    const container = document.getElementById('actionPlan');
    if (!healthStatus || healthStatus.status === 'unknown') {
        container.innerHTML = '<div class="action-item">⚠️ Please complete your profile to see your personalized action plan.</div>';
        return;
    }
    
    let planHTML = '';
    
    if (healthStatus.action === 'lose') {
        planHTML = `
            <div class="action-item">🔥 <strong>Action Plan for Weight Loss:</strong> Eat ${calories} calories/day. Focus on protein and vegetables. Exercise 4-5x weekly.</div>
            <div class="action-item">📅 <strong>7-Day Goal:</strong> Lose 0.5-1 kg this week. Walk 8,000 steps daily.</div>
            <div class="action-item">🥗 <strong>Diet Focus:</strong> Cut sugar, increase water intake to 3L/day, eat protein with every meal.</div>
            <div class="action-item">🏃 <strong>Exercise Priority:</strong> Cardio (running, cycling) + strength training 3x weekly.</div>
        `;
    } else if (healthStatus.action === 'gain') {
        planHTML = `
            <div class="action-item">💪 <strong>Action Plan for Healthy Weight Gain:</strong> Eat ${calories} calories/day. Add healthy fats and proteins.</div>
            <div class="action-item">📅 <strong>7-Day Goal:</strong> Gain 0.25-0.5 kg this week. Eat 5-6 small meals daily.</div>
            <div class="action-item">🥑 <strong>Diet Focus:</strong> Nuts, avocados, whole milk, protein shakes, rice, and pasta.</div>
            <div class="action-item">🏋️ <strong>Exercise Priority:</strong> Strength training (squats, push-ups, deadlifts) 3-4x weekly.</div>
        `;
    } else {
        planHTML = `
            <div class="action-item">🌟 <strong>Action Plan for Maintenance:</strong> Eat ${calories} calories/day. Keep balanced nutrition.</div>
            <div class="action-item">📅 <strong>7-Day Goal:</strong> Maintain current weight. Try 1 new healthy recipe.</div>
            <div class="action-item">🥗 <strong>Diet Focus:</strong> 40% carbs, 30% protein, 30% fats. Stay hydrated.</div>
            <div class="action-item">🧘 <strong>Exercise Priority:</strong> Mix of cardio, strength, and flexibility training.</div>
        `;
    }
    
    container.innerHTML = planHTML;
}

function getRecommendedWorkouts(healthStatus) {
    let workouts = [];
    const action = healthStatus ? healthStatus.action : 'maintain';
    
    if (action === 'lose') {
        workouts = exerciseLibrary.filter(e => e.category === 'cardio').slice(0, 3);
        workouts.push(exerciseLibrary.find(e => e.id === 4));
        workouts.push(exerciseLibrary.find(e => e.id === 7));
    } else if (action === 'gain') {
        workouts = exerciseLibrary.filter(e => e.category === 'strength').slice(0, 4);
        workouts.push(exerciseLibrary.find(e => e.id === 2));
    } else {
        workouts = [
            exerciseLibrary.find(e => e.id === 2),
            exerciseLibrary.find(e => e.id === 4),
            exerciseLibrary.find(e => e.id === 7),
            exerciseLibrary.find(e => e.id === 8)
        ];
    }
    
    return workouts.filter(w => w);
}

function renderTodaysWorkout(workouts) {
    const container = document.getElementById('todaysWorkout');
    container.innerHTML = workouts.map(workout => `
        <div class="workout-item ${userData.completedWorkouts.includes(workout.id) ? 'completed' : ''}">
            <div>
                <strong>${workout.name}</strong>
                <div style="font-size:0.9rem; color:#666">${workout.description}</div>
                <div style="font-size:0.85rem; color:#2C7A47; margin-top:0.25rem">📈 ${workout.progression}</div>
            </div>
            <input type="checkbox" class="workout-check" data-id="${workout.id}" ${userData.completedWorkouts.includes(workout.id) ? 'checked' : ''}>
        </div>
    `).join('');
    
    document.querySelectorAll('.workout-check').forEach(cb => {
        cb.addEventListener('change', (e) => {
            const workoutId = parseInt(e.target.dataset.id);
            if (e.target.checked) {
                if (!userData.completedWorkouts.includes(workoutId)) {
                    userData.completedWorkouts.push(workoutId);
                }
            } else {
                userData.completedWorkouts = userData.completedWorkouts.filter(id => id !== workoutId);
            }
            saveUserData();
            updateDashboard();
        });
    });
}

function logWeight() {
    const weight = parseFloat(document.getElementById('weightInput').value);
    const unit = document.getElementById('weightUnit').value;
    
    if (!weight || isNaN(weight)) {
        alert('Please enter a valid weight');
        return;
    }
    
    let weightInKg = weight;
    if (unit === 'lbs') {
        weightInKg = weight * 0.453592;
    }
    
    userData.weightHistory.push({
        date: new Date().toISOString().split('T')[0],
        weight: Math.round(weightInKg * 10) / 10
    });
    
    userData.weight = weightInKg;
    saveUserData();
    updateAllDisplays();
    document.getElementById('weightInput').value = '';
    alert('✅ Weight logged successfully!');
}

function renderWeightChart() {
    const ctx = document.getElementById('weightChart').getContext('2d');
    const history = userData.weightHistory.slice(-14);
    
    if (weightChart) weightChart.destroy();
    
    if (history.length > 0) {
        weightChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: history.map(h => h.date),
                datasets: [{
                    label: 'Your Weight (kg)',
                    data: history.map(h => h.weight),
                    borderColor: '#2C7A47',
                    backgroundColor: 'rgba(44, 122, 71, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true
            }
        });
    }
}

function renderGoalProgress(healthStatus) {
    const container = document.getElementById('goalProgress');
    if (!healthStatus || userData.weightHistory.length < 2) {
        container.innerHTML = '<div class="goal-progress">📊 Log your weight twice to see progress trend</div>';
        return;
    }
    
    const firstWeight = userData.weightHistory[0].weight;
    const lastWeight = userData.weightHistory[userData.weightHistory.length - 1].weight;
    const change = (lastWeight - firstWeight).toFixed(1);
    
    let message = '';
    if (healthStatus.action === 'lose' && change < 0) {
        message = `🎉 Great job! You've lost ${Math.abs(change)} kg! Keep going!`;
    } else if (healthStatus.action === 'gain' && change > 0) {
        message = `💪 Excellent! You've gained ${change} kg toward your goal!`;
    } else if (healthStatus.action === 'maintain' && Math.abs(change) < 1) {
        message = `🌟 Perfect! You're maintaining your weight well!`;
    } else {
        message = `📊 Your weight has changed by ${change} kg. Stay consistent with your plan!`;
    }
    
    container.innerHTML = `<div class="goal-progress">${message}</div>`;
}

function renderExerciseLibrary(category = 'all') {
    const filtered = category === 'all' 
        ? exerciseLibrary 
        : exerciseLibrary.filter(e => e.category === category);
    
    const grid = document.getElementById('exerciseGrid');
    grid.innerHTML = filtered.map(ex => `
        <div class="exercise-card">
            <div class="exercise-content">
                <div class="exercise-title">${ex.name}</div>
                <span class="exercise-category">${ex.category}</span>
                <div class="exercise-desc">${ex.description}</div>
                <div class="exercise-progression">📈 ${ex.progression}</div>
                <div style="margin-top:0.5rem; font-size:0.85rem; color:#666;">🔥 ~${ex.caloriesPerHour} cal/hour</div>
            </div>
        </div>
    `).join('');
}

function renderDietPlanPage() {
    const bmi = calculateBMI();
    const healthStatus = bmi && userData.age ? getHealthStatus(bmi, userData.age) : null;
    const calories = getCalorieTarget();
    
    if (!healthStatus || healthStatus.status === 'unknown') {
        document.getElementById('dietPlanCard').innerHTML = `
            <div style="text-align:center; padding:3rem;">
                <h3>⚠️ Complete Your Profile First</h3>
                <p>Go to Profile tab and enter your height, weight, and age to get your personalized diet plan.</p>
                <button onclick="document.querySelector('[data-page=\'profile\']').click()" class="btn-primary" style="margin-top:1rem;">Go to Profile</button>
            </div>
        `;
        return;
    }
    
    const dietPlan = getDietPlan(healthStatus.status, calories, bmi);
    const range = getAgeAdjustedBMIrange(userData.age);
    
    let dietHTML = `
        <div style="margin-bottom:2rem;">
            <h2>${dietPlan.title}</h2>
            <p style="color: var(--primary); font-weight: bold; margin: 0.5rem 0;">🎯 ${dietPlan.goal}</p>
            <div style="background: #e8f5e9; padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                <strong>📊 Your Health Summary:</strong><br>
                • Age: ${userData.age} years<br>
                • BMI: ${bmi} (Healthy range for your age: ${range.min}–${range.max})<br>
                • Daily Calories: ${calories || '--'} cal/day<br>
                • Activity Level: ${userData.activityLevel === 1.2 ? 'Sedentary' : userData.activityLevel === 1.375 ? 'Lightly active' : userData.activityLevel === 1.55 ? 'Moderately active' : userData.activityLevel === 1.725 ? 'Very active' : 'Extremely active'}
            </div>
        </div>
        <div class="weekly-diet">
            <h3>📅 7-Day Diet Schedule</h3>
    `;
    
    // Show all days (repeat pattern if needed)
    for (let i = 0; i < 7; i++) {
        const dayPlan = dietPlan.days[i % dietPlan.days.length];
        dietHTML += `
            <div class="diet-day">
                <h4>${dayPlan.day}</h4>
                <ul>
                    ${dayPlan.meals.map(meal => `<li>${meal}</li>`).join('')}
                </ul>
            </div>
        `;
    }
    
    dietHTML += `
        </div>
        <div style="background: #FFF3E0; padding: 1rem; border-radius: 8px; margin-top: 1.5rem;">
            <strong>💡 Important Tips:</strong><br>
            • Drink 2-3 liters of water daily<br>
            • Get 7-8 hours of sleep<br>
            • Don't skip meals<br>
            • Consult a doctor before making major diet changes
        </div>
    `;
    
    document.getElementById('dietPlanCard').innerHTML = dietHTML;
}

function populateProfileForm() {
    if (userData.name) document.getElementById('name').value = userData.name;
    if (userData.height) document.getElementById('height').value = userData.height;
    if (userData.weight) document.getElementById('weight').value = userData.weight;
    if (userData.age) document.getElementById('age').value = userData.age;
    if (userData.gender) document.getElementById('gender').value = userData.gender;
    if (userData.activityLevel) document.getElementById('activityLevel').value = userData.activityLevel;
}