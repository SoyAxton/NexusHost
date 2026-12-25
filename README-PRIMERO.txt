NEXUSHOST - REGISTRO E INICIO DE SESIÓN

ARCHIVOS
- login.html: inicio de sesión con email y contraseña.
- register.html: creación de cuenta.
- dashboard.html: comprueba que exista una sesión.
- config.js: URL y clave pública de Supabase.
- auth.js: funciones de autenticación.

CONFIGURACIÓN
1. Creá un proyecto en https://supabase.com/
2. En el panel de Supabase buscá Project Settings > API (o API Keys).
3. Copiá Project URL y la clave anon/public (publishable/anon).
4. Abrí config.js y reemplazá:
   PEGAR_AQUI_URL_DE_SUPABASE
   PEGAR_AQUI_CLAVE_ANON_PUBLICA
5. Guardá los cambios y subí TODOS estos archivos al mismo directorio de tu repositorio.
6. Abrí register.html desde un sitio web HTTPS para crear la primera cuenta.
7. Si está activada la confirmación por correo, confirmá el email antes de iniciar sesión.

IMPORTANTE
- No uses la clave service_role/secret en config.js, HTML, JavaScript ni GitHub.
- La clave anon/public está diseñada para el navegador; la seguridad de los datos se completa con políticas RLS.
- No publiques archivos con contraseñas, tokens de Discord ni secretos.
- Esta versión permite registro por email para pruebas. Todavía NO aplica la regla de "solo el administrador crea cuentas". Antes de abrir el registro a otras personas, hay que desactivarlo y crear un flujo de invitación seguro del lado del servidor.
- El dashboard solo demuestra autenticación; todavía no ejecuta bots ni protege funciones de administración.
- Para probar en GitHub, necesitás servir los archivos desde un sitio HTTPS. Abrir el HTML como archivo local puede impedir algunos flujos de autenticación.
