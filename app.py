import os
from dotenv import load_dotenv
from flask import Flask, render_template, jsonify

app = Flask(__name__)

# Basic route to serve the main page
@app.route('/')
def index():
    return render_template('index.html')

# Simple API endpoint for demonstration
@app.route('/api/status')
def status():
    return jsonify({
        "status": "online",
        "message": "Welcome to the Website Project Template!",
        "version": "1.0.0"
    })

if __name__ == '__main__':
    # Run the application in debug mode for development
    port = int(os.environ.get('PORT', 5000))
    debug_mode = os.environ.get('FLASK_DEBUG', 'True') == 'True'
    app.run(debug=debug_mode, port=port)
