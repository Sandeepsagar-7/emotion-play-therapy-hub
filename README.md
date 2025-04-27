
# Speech Therapy Game Platform

This project is a speech therapy game platform with emotion detection for children.

## Project Structure

- Frontend: React, TypeScript, Tailwind CSS
- Backend: Flask (Emotion Detection) + Express/MongoDB (Data Storage)

## Setting Up the Backend

### MongoDB Setup

1. Install MongoDB Compass from [mongodb.com](https://www.mongodb.com/try/download/compass)
2. Connect to MongoDB using the connection string: `mongodb://localhost:27017/speech_therapy`

### Flask Backend (Emotion Detection)

Create a directory called `backend` in the root of your project and add the following files:

#### `backend/app.py`
```python
from flask import Flask, request, jsonify
from flask_cors import CORS
import threading
import time
import random
import numpy as np
from flask_pymongo import PyMongo

app = Flask(__name__)
CORS(app)

# MongoDB connection
app.config["MONGO_URI"] = "mongodb://localhost:27017/speech_therapy"
mongo = PyMongo(app)

# Global variables to manage detection state
is_detecting = False
detection_thread = None
current_game_id = None
current_child_id = None
emotions = ['joy', 'sadness', 'anger', 'surprise', 'fear', 'neutral', 'focus', 'confusion', 'excitement']

def detection_worker():
    global is_detecting
    while is_detecting:
        # This would actually use FaceMesh + Transformer model in production
        # Here we're just simulating random emotion detection
        time.sleep(1)
        print("Detection running...")
    print("Detection stopped")

@app.route('/api/start_detection', methods=['GET'])
def start_detection():
    global is_detecting, detection_thread, current_game_id, current_child_id
    game_id = request.args.get('gameId')
    child_id = request.args.get('childId')
    
    if not game_id or not child_id:
        return jsonify({"error": "Missing gameId or childId parameter"}), 400
    
    if is_detecting:
        return jsonify({"error": "Detection already running"}), 400
    
    current_game_id = game_id
    current_child_id = child_id
    is_detecting = True
    detection_thread = threading.Thread(target=detection_worker)
    detection_thread.start()
    
    return jsonify({"message": "Detection started"})

@app.route('/api/stop_detection', methods=['GET'])
def stop_detection():
    global is_detecting, detection_thread, current_game_id, current_child_id
    
    if not is_detecting:
        return jsonify({"error": "Detection not running"}), 400
    
    is_detecting = False
    if detection_thread:
        detection_thread.join()
    
    current_game_id = None
    current_child_id = None
    
    return jsonify({"message": "Detection stopped"})

@app.route('/api/get_results', methods=['GET'])
def get_results():
    global is_detecting, emotions
    
    if not is_detecting:
        return jsonify({"error": "Detection not running"}), 400
    
    # This would use actual model predictions in production
    emotion = random.choice(emotions)
    intensity = int(np.random.normal(70, 15))
    intensity = max(0, min(100, intensity))  # Clip between 0-100
    
    return jsonify({
        "emotion": emotion,
        "intensity": intensity
    })

@app.route('/api/emotion/save', methods=['POST'])
def save_emotion():
    data = request.json
    
    # Validate required fields
    required_fields = ['emotion', 'intensity', 'timestamp', 'gameId', 'childId']
    for field in required_fields:
        if field not in data:
            return jsonify({"error": f"Missing required field: {field}"}), 400
    
    # Save to MongoDB
    result = mongo.db.emotions.insert_one(data)
    
    return jsonify({
        "message": "Emotion saved",
        "id": str(result.inserted_id)
    })

@app.route('/api/user/register', methods=['POST'])
def register_user():
    data = request.json
    
    # Check if user already exists
    existing_user = mongo.db.users.find_one({"name": data.get('name')})
    if existing_user:
        return jsonify({"error": "Username already exists"}), 400
    
    # Add user ID
    data['_id'] = str(time.time())
    
    # Save to MongoDB
    result = mongo.db.users.insert_one(data)
    
    return jsonify({
        "message": "User registered successfully",
        "id": str(result.inserted_id)
    })

@app.route('/api/therapist/review', methods=['POST'])
def therapist_review():
    data = request.json
    
    # Validate required fields
    required_fields = ['therapistId', 'childId', 'notes']
    for field in required_fields:
        if field not in data:
            return jsonify({"error": f"Missing required field: {field}"}), 400
    
    # Add timestamp
    data['timestamp'] = time.strftime("%Y-%m-%d %H:%M:%S")
    
    # Save to MongoDB
    result = mongo.db.reviews.insert_one(data)
    
    # Update child record with new notes
    mongo.db.users.update_one(
        {"_id": data['childId']},
        {"$set": {
            "notes": data['notes'],
            "goals": data.get('goals', '')
        }}
    )
    
    return jsonify({
        "message": "Review saved successfully",
        "id": str(result.inserted_id)
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
```

#### `backend/requirements.txt`
```
flask==2.0.1
flask-cors==3.0.10
numpy==1.21.0
flask-pymongo==2.3.0
# In a production environment, you would include:
# mediapipe
# tensorflow or pytorch
# transformers
```

### Express Backend (API Layer)

Create a directory called `server` in the root of your project and add the following files:

#### `server/index.js`
```javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3001;
const FLASK_API = 'http://localhost:5000/api';

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/speech_therapy', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// MongoDB Schemas
const userSchema = new mongoose.Schema({
  name: String,
  role: String,
  email: String,
  password: String,
  avatarUrl: String,
  age: Number,
  therapistId: String,
  gameStats: Object,
  notes: String,
  goals: String
});

const emotionSchema = new mongoose.Schema({
  emotion: String,
  intensity: Number,
  timestamp: String,
  gameId: String,
  childId: String
});

const reviewSchema = new mongoose.Schema({
  therapistId: String,
  childId: String, 
  notes: String,
  goals: String,
  timestamp: String
});

const User = mongoose.model('User', userSchema);
const Emotion = mongoose.model('Emotion', emotionSchema);
const Review = mongoose.model('Review', reviewSchema);

// Routes that proxy to Flask backend
app.get('/api/start_detection', async (req, res) => {
  try {
    const response = await axios.get(`${FLASK_API}/start_detection`, {
      params: req.query
    });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to start detection' });
  }
});

app.get('/api/stop_detection', async (req, res) => {
  try {
    const response = await axios.get(`${FLASK_API}/stop_detection`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to stop detection' });
  }
});

app.get('/api/get_results', async (req, res) => {
  try {
    const response = await axios.get(`${FLASK_API}/get_results`, {
      params: req.query
    });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get results' });
  }
});

// Routes that use Mongoose directly
app.post('/api/user/register', async (req, res) => {
  try {
    const userData = req.body;
    
    // Check if user exists
    const existingUser = await User.findOne({ name: userData.name });
    if (existingUser) {
      return res.status(400).json({ error: 'Username already exists' });
    }
    
    const user = new User(userData);
    await user.save();
    
    res.status(201).json({
      message: 'User registered successfully',
      id: user._id
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to register user' });
  }
});

app.post('/api/emotion/save', async (req, res) => {
  try {
    const emotionData = req.body;
    const emotion = new Emotion(emotionData);
    await emotion.save();
    
    res.status(201).json({
      message: 'Emotion saved successfully',
      id: emotion._id
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save emotion data' });
  }
});

app.post('/api/therapist/review', async (req, res) => {
  try {
    const reviewData = req.body;
    
    // Add timestamp
    reviewData.timestamp = new Date().toISOString();
    
    // Save review
    const review = new Review(reviewData);
    await review.save();
    
    // Update child notes and goals
    await User.findByIdAndUpdate(
      reviewData.childId,
      { 
        notes: reviewData.notes,
        goals: reviewData.goals || ''
      }
    );
    
    res.status(201).json({
      message: 'Review saved successfully',
      id: review._id
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save review' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

#### `server/package.json`
```json
{
  "name": "speech-therapy-server",
  "version": "1.0.0",
  "description": "Express server for speech therapy application",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "dependencies": {
    "axios": "^0.24.0",
    "cors": "^2.8.5",
    "express": "^4.17.1",
    "mongoose": "^6.0.12"
  },
  "devDependencies": {
    "nodemon": "^2.0.14"
  }
}
```

## Running the Full Stack

1. Start MongoDB
   ```
   mongod
   ```

2. Start Flask Backend
   ```
   cd backend
   pip install -r requirements.txt
   python app.py
   ```

3. Start Express Server
   ```
   cd server
   npm install
   npm start
   ```

4. Start React Frontend
   ```
   npm install
   npm run dev
   ```

## API Endpoints

### User Management
- `POST /api/user/register` - Register a new user (child or therapist)

### Emotion Detection
- `GET /api/start_detection?gameId=xxx&childId=xxx` - Start webcam capture and emotion detection
- `GET /api/stop_detection` - Stop webcam capture and emotion detection
- `GET /api/get_results?gameId=xxx` - Get predicted emotions
- `POST /api/emotion/save` - Save emotion data to database

### Therapist Functions
- `POST /api/therapist/review` - Save therapist review of a child

## Project Status

This is a demonstration project that shows how to integrate:
1. React/TypeScript frontend
2. Express/MongoDB for data storage
3. Flask for ML model integration (FaceMesh + Transformers)

In a production environment, you would need to:
1. Add proper authentication
2. Use HTTPS
3. Set up proper environment variables
4. Implement the actual FaceMesh and Transformer models
