from flask import Flask, jsonify
import os
app = Flask(__name__)

@app.get('/health')
def health():
    return jsonify(status='ok', environment=os.getenv('APP_ENV', 'local'))

@app.get('/api/documentos')
def documentos():
    return jsonify([
        {'nombre': 'Manual de procedimientos', 'categoria': 'Procedimientos', 'version': '1.2'},
        {'nombre': 'Formulario de solicitudes', 'categoria': 'Formularios', 'version': '2.0'},
        {'nombre': 'Reglamento interno', 'categoria': 'Normativas', 'version': '1.0'}
    ])
