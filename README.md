# Viruez Academy 🦁

App de juegos para aprender inglés — repetición espaciada, Pomodoro, escritura, voz/pronunciación, mnemotecnia y feedback de IA ("Enséñale a Leo").

Una iniciativa de **Grupo Viruez** (Viruez Envíos · Casa de Cambios · Sabores de mi Tierra).

## Estructura del proyecto

```
viruez-academy/
├── index.html       ← la app completa (UI + lógica del juego)
├── api/
│   └── leo.js         ← función serverless: habla con Claude sin exponer tu API key
├── package.json
├── .gitignore
└── README.md
```

---

## Paso 1 — Crear el repositorio en GitHub

1. Entra a [github.com](https://github.com) y haz clic en **New repository**.
2. Nómbralo, por ejemplo, `viruez-academy`. Puede ser público o privado.
3. **No** marques "Add a README" (ya tienes uno).
4. Clic en **Create repository**.

En tu computadora, dentro de la carpeta `viruez-academy` (la que descargaste):

```bash
git init
git add .
git commit -m "Primera versión de Viruez Academy"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/viruez-academy.git
git push -u origin main
```

(Si no tienes `git` instalado, instálalo desde [git-scm.com](https://git-scm.com), o sube los archivos arrastrándolos directamente en la web de GitHub con el botón **Add file → Upload files**.)

---

## Paso 2 — Conseguir tu API key de Anthropic

La función "Enséñale a Leo" necesita una API key para que Claude le dé feedback al niño.

1. Entra a [console.anthropic.com](https://console.anthropic.com).
2. Crea una cuenta (o inicia sesión) y ve a **API Keys**.
3. Crea una key nueva y cópiala (empieza con `sk-ant-...`). Guárdala en un lugar seguro — no la pongas nunca en el código ni la subas a GitHub.

> Si prefieres no usar esto por ahora, la app funciona igual sin esta key — solo "Enséñale a Leo" mostrará un aviso de error. Todo lo demás (tarjetas, memoria, quiz, escritura, voz, Pomodoro, repaso inteligente) funciona sin IA y sin costo.

---

## Paso 3 — Desplegar en Vercel

1. Entra a [vercel.com](https://vercel.com) e inicia sesión con tu cuenta de GitHub.
2. Clic en **Add New → Project**.
3. Elige el repositorio `viruez-academy` que acabas de subir.
4. Vercel detecta automáticamente que es un proyecto estático con una función en `/api`. No necesitas cambiar ningún ajuste de build.
5. Antes de darle a **Deploy**, abre la sección **Environment Variables** y agrega:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** tu key de Anthropic (`sk-ant-...`)
6. Clic en **Deploy**. En 1-2 minutos te da una URL como `https://viruez-academy.vercel.app`.

¡Listo! Esa URL ya es la app completa, funcionando para cualquiera que la abra, en cualquier dispositivo.

---

## Paso 4 — Actualizar la app en el futuro

Cada vez que quieras cambiar algo (agregar vocabulario, cambiar colores, etc.):

```bash
git add .
git commit -m "Descripción del cambio"
git push
```

Vercel vuelve a desplegar automáticamente en cuanto detecta el push. No necesitas hacer nada más.

---

## Notas importantes

- **El progreso se guarda en el navegador de cada chico** (`localStorage`), no en una base de datos central. Si el niño borra el caché del navegador o cambia de dispositivo, pierde su progreso. Para varios chicos compartiendo progreso real (ranking de toda la clase, por ejemplo) hace falta una base de datos — lo puedo armar como siguiente paso si te interesa.
- **`ANTHROPIC_API_KEY` nunca debe ir en el `index.html`** ni subirse a GitHub. Por eso vive solo como variable de entorno en Vercel y se usa desde `api/leo.js`, que corre en el servidor.
- **La voz (🔊) usa la síntesis de voz nativa del navegador** (no requiere API ni costo extra), pero la calidad de la voz depende del dispositivo del alumno. En computadoras suele sonar mejor que en celulares Android antiguos.
- El dominio gratuito de Vercel (`tuapp.vercel.app`) es perfectamente usable para compartir con alumnos. Si más adelante quieres un dominio propio (por ejemplo `academia.viruez.com` o similar, ligado a tu marca), se conecta desde el panel de Vercel → Settings → Domains.
