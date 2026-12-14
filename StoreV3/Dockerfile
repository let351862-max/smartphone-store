FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt && useradd -m store && mkdir /data && chown store /data
COPY app.py schema.sql products.json admin.py ./
COPY web ./web
RUN chown -R store:store /app/web/images
ENV STORE_DB=/data/store.sqlite3
USER store
EXPOSE 8000
CMD ["sh","-c","exec python -m uvicorn app:app --host 0.0.0.0 --port ${PORT:-8000}"]
