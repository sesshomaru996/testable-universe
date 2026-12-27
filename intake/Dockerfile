FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 DATA_DIR=/data
WORKDIR /app
RUN pip install --no-cache-dir PyYAML==6.0.2 && mkdir /data && chown 10001:10001 /data
COPY tools/ tools/
COPY hypotheses/ hypotheses/
COPY languages/ languages/
COPY i18n/ i18n/
COPY catalogue/ catalogue/
COPY project.yml .
COPY intake/server.py intake/admin.py intake/
USER 10001:10001
CMD ["python", "intake/server.py"]
