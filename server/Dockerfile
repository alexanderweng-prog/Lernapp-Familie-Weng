# Statische Lernapp unter einem Unterpfad. Bauen aus dem Hauptordner, siehe compose.yaml.
FROM nginxinc/nginx-unprivileged:stable-alpine
ENV BASIS_PFAD=/apps/familie
COPY server/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY index.html style.css app.js gemeinsam.js spiel.js malen.js eigene.js /usr/share/nginx/html/
COPY inhalt /usr/share/nginx/html/inhalt
COPY bilder /usr/share/nginx/html/bilder
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO /dev/null http://127.0.0.1:8080/healthz || exit 1
