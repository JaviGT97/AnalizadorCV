# AnalizadorCV

**Analiza tu currículum como lo haría un sistema ATS y compáralo con la oferta a la que optas.**

[![Demo](https://img.shields.io/badge/Demo-en_vivo-15803d?style=for-the-badge)](https://javigt97.github.io/AnalizadorCV/)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)

Herramienta web gratuita y sin registro. Pegas tu CV (o lo subes en PDF), añades la descripción del puesto y obtienes una puntuación con recomendaciones concretas para mejorar tus opciones de pasar el primer filtro automático.

👉 **[Probar la demo](https://javigt97.github.io/AnalizadorCV/)**

## Funcionalidades

- 📄 **Subida en PDF** con extracción de texto en el navegador (PDF.js), o pegado directo del texto.
- 🤖 **Análisis ATS**: estructura, formato, datos de contacto y legibilidad para sistemas automáticos.
- 🎯 **Comparación con la oferta**: habilidades que coinciden y palabras clave que faltan.
- 📊 **Puntuación de 0 a 100** con desglose por categorías y estadísticas del texto.
- 💡 **Recomendaciones personalizadas** según los fallos detectados.
- 🔒 Todo el análisis ocurre **en tu navegador**: el CV no se envía a ningún servidor.

## Tecnologías

HTML, CSS y JavaScript vanilla, sin dependencias de build. PDF.js para leer el PDF y GitHub Pages para el despliegue.

## Cómo ejecutarlo en local

```bash
git clone https://github.com/JaviGT97/AnalizadorCV.git
cd AnalizadorCV
npx serve .
```

---

**Autor:** [Javier Garrido Terrón](https://github.com/JaviGT97) · [Portfolio](https://javigt97.github.io/portfolio/) · [LinkedIn](https://www.linkedin.com/in/javier-garrido-terron/)
