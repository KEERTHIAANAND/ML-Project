# 🌧️ AI Rain Prediction App

A modern full-stack web application that uses advanced machine learning to predict rainfall with **87.84% accuracy**. Built with React.js frontend and Flask backend.

## 🚀 Features

- **High Accuracy**: 87.84% accuracy using ensemble machine learning models
- **Modern UI**: Beautiful, responsive React interface with real-time predictions  
- **Easy to Use**: Simple form with example presets (Rainy Day, Sunny Day, Moderate)
- **Real-time Predictions**: Instant rainfall predictions with confidence levels
- **Model Transparency**: View model accuracy, AUC score, and prediction confidence

## 🛠️ Technology Stack

### Backend
- **Python Flask**: RESTful API server
- **Scikit-learn**: Machine learning models (Random Forest, Logistic Regression, SVM ensemble)
- **Pandas & NumPy**: Data processing
- **Flask-CORS**: Cross-origin resource sharing

### Frontend  
- **React.js**: Modern UI framework
- **CSS3**: Custom responsive design with animations
- **Fetch API**: HTTP client for backend communication

## 📊 Model Performance

- **Model Type**: Ensemble (Random Forest + Logistic Regression + SVM)
- **Accuracy**: 87.84%
- **AUC Score**: 92.08%
- **Cross-Validation**: 85.68% ± 8.01%

### Improvements Applied:
✅ Upsampling for class balancing  
✅ Multiple algorithm comparison  
✅ Enhanced hyperparameter tuning  
✅ Feature scaling for linear models  
✅ Ensemble methods (Voting Classifier)

## 🔧 Installation & Setup

### Prerequisites
- Python 3.7+ 
- Node.js 14+
- npm or yarn

### Quick Start (Windows)
1. **Clone/Navigate to project directory**
2. **Run the setup script**:
   ```bash
   start_app.bat
   ```
   This will automatically:
   - Install Python dependencies
   - Start Flask backend (http://localhost:5000)  
   - Start React frontend (http://localhost:3000)

### Manual Setup

#### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python app.py
```

#### Frontend Setup  
```bash
cd frontend
npm install
npm start
```

## 🌦️ Usage

1. **Open the app** at http://localhost:3000
2. **Enter weather parameters**:
   - Atmospheric Pressure (950-1050 hPa)
   - Dew Point (-40 to 40°C)
   - Humidity (0-100%)
   - Cloud Cover (0-100)
   - Sunshine Hours (0-24)
   - Wind Direction (0-360°)
   - Wind Speed (0-200 km/h)

3. **Use example presets** for quick testing:
   - 🌧️ **Rainy Day**: High humidity, low pressure conditions
   - ☀️ **Sunny Day**: Low humidity, high pressure conditions  
   - ☁️ **Moderate**: Balanced weather conditions

4. **Get predictions** with confidence levels and model information

## 📡 API Endpoints

### Backend API (http://localhost:5000)

- `GET /` - Health check and model info
- `POST /predict` - Make rainfall prediction
- `GET /model-info` - Get detailed model information

### Example API Request:
```json
POST /predict
{
  "pressure": 1015.9,
  "dewpoint": 19.9, 
  "humidity": 95,
  "cloud": 81,
  "sunshine": 0.0,
  "winddirection": 40.0,
  "windspeed": 13.7
}
```

### Example API Response:
```json
{
  "status": "success",
  "prediction": "Rainfall",
  "will_rain": true,
  "confidence": 0.8129,
  "confidence_percentage": 81.29,
  "model_info": {
    "name": "Ensemble Model", 
    "accuracy": "0.8784",
    "auc_score": "0.9208"
  }
}
```

## 📁 Project Structure

```
rainprediction/
├── backend/
│   ├── app.py                                    # Flask API server
│   ├── requirements.txt                          # Python dependencies  
│   ├── improved_rainfall_prediction_model.pkl    # Trained ML model
│   └── Rainfall_Prediction_using_Machine_Learning.ipynb
├── frontend/
│   ├── src/
│   │   ├── App.js                               # Main React component
│   │   └── App.css                              # Styles
│   ├── public/
│   └── package.json                             # Node.js dependencies
├── start_app.bat                                # Quick start script
└── README.md                                    # This file
```

## 🎯 Model Training Details

The model was trained on weather data with the following improvements:

1. **Data Preprocessing**: Handled missing values, encoded categorical variables
2. **Class Balancing**: Used upsampling to balance rainfall/no-rainfall classes  
3. **Feature Engineering**: Removed highly correlated features, applied scaling
4. **Algorithm Comparison**: Tested Random Forest, Logistic Regression, SVM, Gradient Boosting
5. **Hyperparameter Tuning**: GridSearchCV with StratifiedKFold cross-validation
6. **Ensemble Method**: Combined top 3 models with soft voting

## 🔍 Troubleshooting

### Backend Issues
- **Model not found**: Ensure `improved_rainfall_prediction_model.pkl` is in the backend folder
- **Import errors**: Run `pip install -r requirements.txt`
- **Port conflicts**: Change port in `app.py` if 5000 is occupied

### Frontend Issues  
- **CORS errors**: Ensure backend is running and CORS is enabled
- **Connection refused**: Check backend URL in fetch requests (http://localhost:5000)
- **npm errors**: Delete `node_modules` and run `npm install`

## 🚀 Future Enhancements

- [ ] Add weather data visualization charts
- [ ] Implement user location-based weather data fetching
- [ ] Add historical prediction accuracy tracking  
- [ ] Deploy to cloud platforms (Heroku, Netlify)
- [ ] Add mobile app version
- [ ] Integrate with real weather APIs

## 📜 License

This project is created for educational and demonstration purposes.

## 👨‍💻 Author

Created with ❤️ as an AI/ML demonstration project showcasing modern web development and machine learning integration.

---

**Enjoy predicting the weather with AI! 🌦️**

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
