document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('predict-form');
  const resultCard = document.getElementById('result');
  const predText = document.getElementById('pred-text');
  const weatherIcon = document.getElementById('weather-icon');
  const confidenceFill = document.getElementById('confidence-fill');
  const confidencePercent = document.getElementById('confidence-percent');
  const modelInfo = document.getElementById('model-info');
  const errorCard = document.getElementById('error');
  const errorMessage = document.getElementById('error-message');
  const loadingOverlay = document.getElementById('loading-overlay');

  function showError(msg) {
    errorMessage.textContent = msg;
    errorCard.classList.remove('hidden');
    resultCard.classList.add('hidden');
    loadingOverlay.classList.add('hidden');
  }

  function clearError() {
    errorCard.classList.add('hidden');
    errorMessage.textContent = '';
  }

  function showLoading() {
    loadingOverlay.classList.remove('hidden');
  }

  function hideLoading() {
    loadingOverlay.classList.add('hidden');
  }

  function animateResult() {
    resultCard.style.animation = 'fadeInUp 0.5s ease-out';
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearError();
    showLoading();

    const data = {};
    new FormData(form).forEach((value, key) => {
      data[key] = Number(value);
    });

    try {
      const resp = await fetch('/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const json = await resp.json();
      hideLoading();

      if (!resp.ok) {
        showError(json.message || 'Prediction failed');
        return;
      }

      // Update prediction text and icon
      const willRain = json.will_rain;
      predText.textContent = json.prediction;
      
      if (willRain) {
        weatherIcon.innerHTML = '<i class="fas fa-cloud-rain" style="color: #3498db;"></i>';
        predText.style.color = '#3498db';
      } else {
        weatherIcon.innerHTML = '<i class="fas fa-sun" style="color: #f39c12;"></i>';
        predText.style.color = '#f39c12';
      }

      // Update confidence
      const confidence = (json.confidence || 0) * 100;
      confidencePercent.textContent = `${Math.round(confidence)}%`;
      
      // Animate confidence bar
      setTimeout(() => {
        confidenceFill.style.width = confidence + '%';
      }, 200);

      // Update model info
      modelInfo.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; text-align: center;">
          <div>
            <strong style="color: #2c3e50;">Model</strong><br>
            <span>${json.model_info.name}</span>
          </div>
          <div>
            <strong style="color: #2c3e50;">Accuracy</strong><br>
            <span style="color: #27ae60;">${json.model_info.accuracy}</span>
          </div>
          <div>
            <strong style="color: #2c3e50;">AUC Score</strong><br>
            <span style="color: #8e44ad;">${json.model_info.auc_score}</span>
          </div>
        </div>
      `;

      resultCard.classList.remove('hidden');
      animateResult();

      // Scroll to results
      setTimeout(() => {
        resultCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 300);

    } catch (err) {
      hideLoading();
      showError(err.message || 'Network error. Please check your connection.');
    }
  });

  // Example data presets
  const examples = {
    rain: {
      pressure: 1005.0,
      dewpoint: 22.0,
      humidity: 98,
      cloud: 90,
      sunshine: 0.0,
      winddirection: 120,
      windspeed: 15.0
    },
    sunny: {
      pressure: 1025.0,
      dewpoint: 10.0,
      humidity: 45,
      cloud: 20,
      sunshine: 8.0,
      winddirection: 80,
      windspeed: 5.0
    }
  };

  function setFormData(data) {
    Object.keys(data).forEach(key => {
      const input = form.elements[key];
      if (input) {
        input.value = data[key];
        // Add a subtle animation to highlight the changed field
        input.style.transform = 'scale(1.05)';
        input.style.transition = 'transform 0.2s ease';
        setTimeout(() => {
          input.style.transform = 'scale(1)';
        }, 200);
      }
    });
  }

  document.getElementById('example-rain').addEventListener('click', () => {
    setFormData(examples.rain);
    clearError();
    resultCard.classList.add('hidden');
  });

  document.getElementById('example-no').addEventListener('click', () => {
    setFormData(examples.sunny);
    clearError();
    resultCard.classList.add('hidden');
  });

  // Add input validation and real-time feedback
  const inputs = form.querySelectorAll('input[type="number"]');
  inputs.forEach(input => {
    input.addEventListener('input', (e) => {
      const value = parseFloat(e.target.value);
      const name = e.target.name;
      
      // Validation ranges
      const ranges = {
        pressure: { min: 950, max: 1050 },
        humidity: { min: 0, max: 100 },
        cloud: { min: 0, max: 100 },
        sunshine: { min: 0, max: 24 },
        winddirection: { min: 0, max: 360 },
        windspeed: { min: 0, max: 200 },
        dewpoint: { min: -50, max: 50 }
      };

      if (ranges[name]) {
        const { min, max } = ranges[name];
        if (value < min || value > max) {
          e.target.style.borderColor = '#e74c3c';
          e.target.style.boxShadow = '0 0 0 3px rgba(231, 76, 60, 0.1)';
        } else {
          e.target.style.borderColor = '#27ae60';
          e.target.style.boxShadow = '0 0 0 3px rgba(39, 174, 96, 0.1)';
        }
      }
    });

    input.addEventListener('blur', (e) => {
      e.target.style.borderColor = '#e1e8ed';
      e.target.style.boxShadow = 'none';
    });
  });

  // Add keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case 'Enter':
          e.preventDefault();
          form.dispatchEvent(new Event('submit'));
          break;
        case '1':
          e.preventDefault();
          document.getElementById('example-rain').click();
          break;
        case '2':
          e.preventDefault();
          document.getElementById('example-no').click();
          break;
      }
    }
  });

  // Initialize tooltips for keyboard shortcuts
  const buttons = document.querySelectorAll('button');
  buttons.forEach(button => {
    if (button.id === 'example-rain') {
      button.title = 'Rainy weather example (Ctrl+1)';
    } else if (button.id === 'example-no') {
      button.title = 'Sunny weather example (Ctrl+2)';
    } else if (button.type === 'submit') {
      button.title = 'Make prediction (Ctrl+Enter)';
    }
  });

  // Add subtle animations on page load
  setTimeout(() => {
    document.querySelector('.prediction-card').style.animation = 'fadeInUp 0.6s ease-out';
  }, 100);
});