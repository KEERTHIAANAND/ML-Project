import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    pressure: 1013.25,
    dewpoint: 15.0,
    humidity: 65,
    cloud: 50,
    sunshine: 5.0,
    winddirection: 180,
    windspeed: 10.0
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modelInfo, setModelInfo] = useState(null);
  const [error, setError] = useState('');

  // Fetch model info on component mount
  useEffect(() => {
    fetchModelInfo();
  }, []);

  const fetchModelInfo = async () => {
    try {
      const response = await fetch('http://localhost:5000/model-info');
      const data = await response.json();
      if (data.status === 'success') {
        setModelInfo(data);
      }
    } catch (error) {
      console.error('Error fetching model info:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
    // Clear previous prediction when inputs change
    if (prediction) {
      setPrediction(null);
    }
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      
      if (data.status === 'success') {
        setPrediction(data);
      } else {
        setError(data.message || 'An error occurred');
      }
    } catch (error) {
      setError('Failed to connect to the prediction service. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      pressure: 1013.25,
      dewpoint: 15.0,
      humidity: 65,
      cloud: 50,
      sunshine: 5.0,
      winddirection: 180,
      windspeed: 10.0
    });
    setPrediction(null);
    setError('');
  };

  const loadExample = (exampleType) => {
    let example = {};
    
    switch(exampleType) {
      case 'rainy':
        example = {
          pressure: 1005.0,
          dewpoint: 22.0,
          humidity: 95,
          cloud: 90,
          sunshine: 0.5,
          winddirection: 120,
          windspeed: 15.0
        };
        break;
      case 'sunny':
        example = {
          pressure: 1025.0,
          dewpoint: 8.0,
          humidity: 40,
          cloud: 15,
          sunshine: 9.0,
          winddirection: 80,
          windspeed: 5.0
        };
        break;
      case 'moderate':
        example = {
          pressure: 1015.0,
          dewpoint: 15.0,
          humidity: 70,
          cloud: 50,
          sunshine: 4.0,
          winddirection: 200,
          windspeed: 10.0
        };
        break;
      default:
        return;
    }
    
    setFormData(example);
    setPrediction(null);
    setError('');
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <div className="header-content">
            <div className="header-icon">🌧️</div>
            <div>
              <h1>AI Rain Prediction</h1>
              <p>Advanced Machine Learning Weather Forecasting</p>
              {modelInfo && (
                <div className="model-badge">
                  <span>Model: {modelInfo.model_name}</span>
                  <span>Accuracy: {(modelInfo.accuracy * 100).toFixed(2)}%</span>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="main-content">
          <div className="form-section">
            <div className="card">
              <div className="card-header">
                <h2>Weather Parameters</h2>
                <div className="example-buttons">
                  <button 
                    type="button" 
                    className="btn-example rainy" 
                    onClick={() => loadExample('rainy')}
                  >
                    ⛈️ Rainy Day
                  </button>
                  <button 
                    type="button" 
                    className="btn-example sunny" 
                    onClick={() => loadExample('sunny')}
                  >
                    ☀️ Sunny Day
                  </button>
                  <button 
                    type="button" 
                    className="btn-example moderate" 
                    onClick={() => loadExample('moderate')}
                  >
                    ☁️ Moderate
                  </button>
                </div>
              </div>

              <form onSubmit={handlePredict} className="prediction-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="pressure">
                      <span className="icon">🌀</span>
                      Atmospheric Pressure (hPa)
                    </label>
                    <input
                      type="number"
                      id="pressure"
                      name="pressure"
                      value={formData.pressure}
                      onChange={handleInputChange}
                      step="0.1"
                      min="950"
                      max="1050"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="dewpoint">
                      <span className="icon">💧</span>
                      Dew Point (°C)
                    </label>
                    <input
                      type="number"
                      id="dewpoint"
                      name="dewpoint"
                      value={formData.dewpoint}
                      onChange={handleInputChange}
                      step="0.1"
                      min="-40"
                      max="40"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="humidity">
                      <span className="icon">💦</span>
                      Humidity (%)
                    </label>
                    <input
                      type="number"
                      id="humidity"
                      name="humidity"
                      value={formData.humidity}
                      onChange={handleInputChange}
                      min="0"
                      max="100"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="cloud">
                      <span className="icon">☁️</span>
                      Cloud Cover
                    </label>
                    <input
                      type="number"
                      id="cloud"
                      name="cloud"
                      value={formData.cloud}
                      onChange={handleInputChange}
                      min="0"
                      max="100"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="sunshine">
                      <span className="icon">☀️</span>
                      Sunshine (hours)
                    </label>
                    <input
                      type="number"
                      id="sunshine"
                      name="sunshine"
                      value={formData.sunshine}
                      onChange={handleInputChange}
                      step="0.1"
                      min="0"
                      max="24"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="winddirection">
                      <span className="icon">🧭</span>
                      Wind Direction (°)
                    </label>
                    <input
                      type="number"
                      id="winddirection"
                      name="winddirection"
                      value={formData.winddirection}
                      onChange={handleInputChange}
                      min="0"
                      max="360"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="windspeed">
                      <span className="icon">💨</span>
                      Wind Speed (km/h)
                    </label>
                    <input
                      type="number"
                      id="windspeed"
                      name="windspeed"
                      value={formData.windspeed}
                      onChange={handleInputChange}
                      step="0.1"
                      min="0"
                      max="200"
                      required
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button 
                    type="submit" 
                    className="btn-predict" 
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner"></span>
                        Predicting...
                      </>
                    ) : (
                      <>
                        🔮 Predict Rainfall
                      </>
                    )}
                  </button>
                  <button 
                    type="button" 
                    className="btn-reset" 
                    onClick={resetForm}
                  >
                    🔄 Reset
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="result-section">
            {error && (
              <div className="card error-card">
                <div className="error-content">
                  <span className="error-icon">⚠️</span>
                  <div>
                    <h3>Error</h3>
                    <p>{error}</p>
                  </div>
                </div>
              </div>
            )}

            {prediction && (
              <div className="card result-card">
                <div className="result-header">
                  <div className={`result-icon ${prediction.will_rain ? 'rain' : 'no-rain'}`}>
                    {prediction.will_rain ? '🌧️' : '☀️'}
                  </div>
                  <div>
                    <h2>Prediction Result</h2>
                    <p className={`prediction-text ${prediction.will_rain ? 'rain' : 'no-rain'}`}>
                      {prediction.prediction}
                    </p>
                  </div>
                </div>

                <div className="confidence-section">
                  <div className="confidence-label">
                    <span>Confidence Level</span>
                    <span className="confidence-value">{prediction.confidence_percentage}%</span>
                  </div>
                  <div className="confidence-bar">
                    <div 
                      className={`confidence-fill ${prediction.will_rain ? 'rain' : 'no-rain'}`}
                      style={{ width: `${prediction.confidence_percentage}%` }}
                    ></div>
                  </div>
                </div>

                <div className="model-info">
                  <h4>Model Information</h4>
                  <div className="info-grid">
                    <div className="info-item">
                      <span>Model:</span>
                      <span>{prediction.model_info.name}</span>
                    </div>
                    <div className="info-item">
                      <span>Accuracy:</span>
                      <span>{(prediction.model_info.accuracy * 100).toFixed(2)}%</span>
                    </div>
                    <div className="info-item">
                      <span>AUC Score:</span>
                      <span>{(prediction.model_info.auc_score * 100).toFixed(2)}%</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
