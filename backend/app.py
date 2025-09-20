from flask import Flask, request, jsonify
from flask_cors import CORS
from summarizer import summarize_text
from utils import translate_to_english

app = Flask(__name__)
CORS(app)

@app.route('/translate', methods=['POST'])
def translate():
    data = request.json
    text = data.get('text', '')
    translated = translate_to_english(text)
    return jsonify({'translated': translated})

@app.route('/summarize', methods=['POST'])
def summarize():
    data = request.json
    text = data.get('text', '')
    summary = summarize_text(text)
    return jsonify({'summary': summary})

@app.route('/upload-articles', methods=['POST'])
def upload_articles():
    if 'files' not in request.files:
        return jsonify({'error': 'No files part in the request'}), 400

    files = request.files.getlist('files')
    if not files:
        return jsonify({'error': 'No selected file'}), 400

    processed_articles = []
    for file in files:
        if file.filename == '':
            continue
        if file and file.filename.endswith('.txt'):
            # Ensure file pointer is at the beginning before reading
            file.seek(0)
            content = file.read().decode('utf-8')
            translated_text = translate_to_english(content)
            processed_articles.append({
                'filename': file.filename,
                'original_text': content, # Add original content here
                'translated_text': translated_text
            })

    return jsonify({'processed_articles': processed_articles})

if __name__ == '__main__':
    app.run(debug=True)