FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 DATA_DIR=/data
WORKDIR /app
RUN pip install --no-cache-dir PyYAML==6.0.2 && mkdir /data /admin && chown 10001:10001 /data /admin
COPY tools/ tools/
COPY hypotheses/ hypotheses/
COPY languages/ languages/
COPY i18n/ i18n/
COPY catalogue/ catalogue/
COPY project.yml .
COPY intake/server.py intake/subscribe.py intake/admin.py intake/admin_web.py intake/style.css intake/
USER 10001:10001
CMD ["python", "intake/server.py"]
