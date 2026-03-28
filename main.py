from flask import Flask, request, jsonify
import sqlite3

app = Flask(__name__)

def init_db():
    conn = sqlite3.connect('nyc_311.sqlite')
    cursor = conn.cursor()
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY,
            username TEXT NOT NULL,
            email TEXT NOT NULL,
            password TEXT NOT NULL
        )
    ''')
    
    cursor.execute("SELECT COUNT(*) FROM users")
    if cursor.fetchone()[0] == 0:
        cursor.executemany(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            [
                ('admin', 'admin@example.com', 'secret123'),
                ('alice', 'alice@example.com', 'password456'),
                ('bob', 'bob@example.com', 'qwerty789')
            ]
        )
    
    conn.commit()
    conn.close()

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

@app.route('/')
def home():
    return '''
    <html>
        <head>
            <title>Insecure SQL Query Demo</title>
            <style>
                body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; }
                h1 { color: #c00; }
                .warning { background: #fee; border: 2px solid #c00; padding: 15px; margin: 20px 0; }
                input, button { font-size: 16px; padding: 10px; margin: 10px 0; }
                input { width: 100%; }
                pre { background: #f4f4f4; padding: 15px; overflow-x: auto; }
            </style>
        </head>
        <body>
            <h1>⚠️ Insecure SQL Query Demo</h1>
            <div class="warning">
                <strong>WARNING:</strong> This app is intentionally vulnerable to SQL injection!
                Do NOT use this pattern in production code.
            </div>
            
            <h2>Execute SQL Query</h2>
            <input type="text" id="query" placeholder="SELECT * FROM users" value="SELECT * FROM users">
            <button onclick="runQuery()">Execute Query</button>
            
            <h3>Results:</h3>
            <pre id="results">No query executed yet.</pre>
            
            <h3>Example Queries:</h3>
            <ul>
                <li><code>SELECT * FROM users</code> - View all users</li>
                <li><code>SELECT username, email FROM users WHERE id = 1</code> - Get specific user</li>
                <li><code>DROP TABLE users</code> - Delete the table (destructive!)</li>
                <li><code>SELECT * FROM users WHERE username = 'admin' OR '1'='1'</code> - SQL injection example</li>
            </ul>
            
            <script>
                function runQuery() {
                    const query = document.getElementById('query').value;
                    
                    fetch('/query', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ query: query })
                    })
                    .then(response => response.json())
                    .then(data => {
                        document.getElementById('results').textContent = JSON.stringify(data, null, 2);
                    })
                    .catch(error => {
                        document.getElementById('results').textContent = 'Error: ' + error;
                    });
                }
            </script>
        </body>
    </html>
    '''

if __name__ == '__main__':
    init_db()
    app.run(debug=True, port=5000)
