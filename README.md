# Clínica Dental Dr. Luis Domínguez

[Ver la maqueta](https://marcos9003.github.io/clinica-dental-las-rozas/)

Prototipo estático en español para revisar el diseño en móvil y escritorio.
Los tratamientos y las tarifas son ejemplos. El calendario usa el horario habitual de Madrid, sin excepciones por festivos ni disponibilidad real. La simulación no registra citas ni envía datos.

## Desarrollo

Con Python 3, ejecuta desde la raíz del proyecto:

    python -m http.server 8765 --bind 127.0.0.1

Abre http://127.0.0.1:8765/ y revisa la navegación, el calendario y la galería. No requiere compilación. El mapa integrado carga contenido externo de Google al aproximarse a la sección de contacto.

## Publicación

GitHub Pages sirve la raíz de la rama main. Cada envío a esa rama actualiza la maqueta pública. La etiqueta noindex solicita que los buscadores no la indexen. No restringe el acceso.

## Recursos

El retrato está adaptado con IA y las demás fotografías son ilustrativas. La sonrisa no representa un resultado clínico. Las opiniones son una selección estática con nombres abreviados. DM Sans se distribuye con su licencia en OFL.txt.
