from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)

@app.route('/query', methods=['GET', 'POST'])
def execute_query():
    if request.method == 'POST':
        query = request.json.get('query', '')
    else:
        query = request.args.get('query', '')
    
    if not query:
        return jsonify({'error': 'No query provided'}), 400
    
    try:
        conn = sqlite3.connect('nyc_311.sqlite')
        cursor = conn.cursor()
        cursor.execute(query)
        
        results = cursor.fetchall()
        column_names = [description[0] for description in cursor.description] if cursor.description else []
        
        conn.commit()
        conn.close()
        
        return jsonify({
            'columns': column_names,
            'results': results,
            'row_count': len(results)
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5123)
