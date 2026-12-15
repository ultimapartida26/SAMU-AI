SERVIDOR DE IA DE SAMU
Requisitos: Node.js 20+ y una cuenta de API de OpenAI con facturación configurada.
1) En esta carpeta ejecuta: npm install
2) Configura la variable de entorno OPENAI_API_KEY con tu clave secreta.
3) Ejecuta: npm start
4) Despliega este servidor en un hosting HTTPS.
5) Copia la URL pública terminada en /chat.
6) Sustituye backendUrl en MainActivity.kt por esa URL HTTPS.

La clave nunca se pone en la aplicación Android ni se comparte por chat.
La API de OpenAI es independiente de ChatGPT y puede tener costes por uso.
Antes de publicar, añade autenticación, límites de peticiones y protección contra abuso.
