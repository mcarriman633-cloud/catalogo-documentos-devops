from src.app import app

def test_health():
    response = app.test_client().get('/health')
    assert response.status_code == 200
    assert response.json['status'] == 'ok'

def test_documentos():
    response = app.test_client().get('/api/documentos')
    assert response.status_code == 200
    assert len(response.json) > 0
    assert all({'nombre', 'categoria', 'version'} <= item.keys() for item in response.json)
