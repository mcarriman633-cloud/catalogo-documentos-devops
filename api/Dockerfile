FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY src/ src/
COPY tests/ tests/
EXPOSE 5000
CMD ["python", "-m", "flask", "--app", "src.app", "run", "--host=0.0.0.0", "--port=5000"]
