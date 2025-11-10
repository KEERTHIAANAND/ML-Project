from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import pickle
import pandas as pd
import numpy as np
import os

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Load the improved model
model_path = os.path.join(os.path.dirname(__file__), "improved_rainfall_prediction_model.pkl")

try:
    with open(model_path, "rb") as file:
        model_data = pickle.load(file)
    
    model = model_data["model"]
    scaler = model_data["scaler"]
    label_encoder = model_data["label_encoder"]
    feature_names = model_data["feature_names"]
    use_scaled_data = model_data["use_scaled_data"]
    model_name = model_data["model_name"]
    accuracy = model_data["accuracy"]
    auc_score = model_data.get("auc_score", 0)
    
    print(f"✅ Model loaded successfully!")
    print(f"Model: {model_name}")
    print(f"Accuracy: {accuracy:.4f}")
    print(f"AUC Score: {auc_score:.4f}")
    print(f"Features: {feature_names}")
    
except Exception as e:
    print(f"❌ Error loading model: {e}")
    model = None

def predict_rainfall(pressure, dewpoint, humidity, cloud, sunshine, winddirection, windspeed):
    """
    Make rainfall prediction using the improved model
    """
    try:
        # Create input dataframe
        input_data = [[pressure, dewpoint, humidity, cloud, sunshine, winddirection, windspeed]]
        input_df = pd.DataFrame(input_data, columns=feature_names)
        
        # Apply scaling if needed
        if use_scaled_data:
            input_scaled = scaler.transform(input_df)
            prediction = model.predict(input_scaled)
            prediction_proba = model.predict_proba(input_scaled)[0]
        else:
            prediction = model.predict(input_df)
            prediction_proba = model.predict_proba(input_df)[0]
        
        # Get results
        will_rain = bool(prediction[0])
        confidence = float(prediction_proba[prediction[0]])
        
        return {
            "prediction": "Rainfall" if will_rain else "No Rainfall",
            "will_rain": will_rain,
            "confidence": confidence,
            "confidence_percentage": round(confidence * 100, 2)
        }
        
    except Exception as e:
        return {"error": str(e)}

@app.route('/', methods=['GET'])
def home():
    """Health check endpoint"""
    if model is None:
        return jsonify({
            "status": "error",
            "message": "Model not loaded"
        }), 500
    
    return jsonify({
        "status": "success",
        "message": "Rain Prediction API is running",
        "model": model_name,
        "accuracy": f"{accuracy:.4f}",
        "auc_score": f"{auc_score:.4f}"
    })

@app.route('/predict', methods=['POST'])
def predict():
    """Main prediction endpoint"""
    if model is None:
        return jsonify({
            "status": "error",
            "message": "Model not loaded"
        }), 500
    
    try:
        # Get data from request
        data = request.json
        
        # Extract parameters
        pressure = float(data['pressure'])
        dewpoint = float(data['dewpoint'])
        humidity = float(data['humidity'])
        cloud = float(data['cloud'])
        sunshine = float(data['sunshine'])
        winddirection = float(data['winddirection'])
        windspeed = float(data['windspeed'])
        
        # Validate ranges (optional - you can adjust these based on your data)
        if not (950 <= pressure <= 1050):
            return jsonify({"status": "error", "message": "Pressure should be between 950-1050 hPa"}), 400
        if not (0 <= humidity <= 100):
            return jsonify({"status": "error", "message": "Humidity should be between 0-100%"}), 400
        if not (0 <= cloud <= 100):
            return jsonify({"status": "error", "message": "Cloud cover should be between 0-100"}), 400
        if not (0 <= sunshine <= 24):
            return jsonify({"status": "error", "message": "Sunshine should be between 0-24 hours"}), 400
        if not (0 <= winddirection <= 360):
            return jsonify({"status": "error", "message": "Wind direction should be between 0-360 degrees"}), 400
        if not (0 <= windspeed <= 200):
            return jsonify({"status": "error", "message": "Wind speed should be between 0-200 km/h"}), 400
        
        # Make prediction
        result = predict_rainfall(pressure, dewpoint, humidity, cloud, sunshine, winddirection, windspeed)
        
        if "error" in result:
            return jsonify({
                "status": "error",
                "message": result["error"]
            }), 500
        
        return jsonify({
            "status": "success",
            "input": {
                "pressure": pressure,
                "dewpoint": dewpoint,
                "humidity": humidity,
                "cloud": cloud,
                "sunshine": sunshine,
                "winddirection": winddirection,
                "windspeed": windspeed
            },
            "prediction": result["prediction"],
            "will_rain": result["will_rain"],
            "confidence": result["confidence"],
            "confidence_percentage": result["confidence_percentage"],
            "model_info": {
                "name": model_name,
                "accuracy": f"{accuracy:.4f}",
                "auc_score": f"{auc_score:.4f}"
            }
        })
        
    except KeyError as e:
        return jsonify({
            "status": "error",
            "message": f"Missing required parameter: {e}"
        }), 400
    except ValueError as e:
        return jsonify({
            "status": "error",
            "message": f"Invalid parameter value: {e}"
        }), 400
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": f"Server error: {str(e)}"
        }), 500

@app.route('/model-info', methods=['GET'])
def model_info():
    """Get model information"""
    if model is None:
        return jsonify({
            "status": "error",
            "message": "Model not loaded"
        }), 500
    
    return jsonify({
        "status": "success",
        "model_name": model_name,
        "accuracy": accuracy,
        "auc_score": auc_score,
        "feature_names": feature_names,
        "improvements_applied": model_data.get("improvements_applied", [])
    })


# Serve a simple static UI so the app can run without Node/react dev server
@app.route('/ui', methods=['GET'])
def serve_ui():
    static_dir = os.path.join(os.path.dirname(__file__), 'static')
    index_path = os.path.join(static_dir, 'index.html')
    if os.path.exists(index_path):
        return send_from_directory(static_dir, 'index.html')
    else:
        return jsonify({"status": "error", "message": "UI not found"}), 404


# Serve static assets (css/js) from backend/static
@app.route('/static/<path:filename>')
def static_files(filename):
    static_dir = os.path.join(os.path.dirname(__file__), 'static')
    return send_from_directory(static_dir, filename)

if __name__ == '__main__':
    print("\n🌧️ Starting Rain Prediction API...")
    print(f"Backend URL: http://localhost:5000")
    print(f"Health Check: http://localhost:5000/")
    print(f"Prediction Endpoint: http://localhost:5000/predict")
    print(f"Model Info: http://localhost:5000/model-info")
    
    app.run(debug=True, port=5000)