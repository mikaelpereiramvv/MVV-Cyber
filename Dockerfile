FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY colega.css colega.js index.html turno.html investigacao.html arquivo.js plantao.css roteiro.js painel.js plantao.js casos.js jogo.js midia.js jogo.css escudo.svg grao.svg /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/
EXPOSE 8080
