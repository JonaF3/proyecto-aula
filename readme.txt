# 🧠 SocialTime - Sistema de Monitoreo de Aplicaciones

Este proyecto permite registrar y visualizar el uso de aplicaciones de escritorio por usuario. Utiliza **Flask**, **Oracle XE**, y una interfaz moderna basada en HTML, CSS y JS.

---

## ✅ Requisitos previos

- Python 3.9 o superior
- Oracle XE o base de datos Oracle accesible
- SQL Developer o `sqlplus`
- Oracle Instant Client (necesario para `cx_Oracle`) La primera de todo

🔗 [Descargar Oracle Instant Client](https://www.oracle.com/database/technologies/instant-client.html)

---

## ⚙️ Pasos para ejecutar el proyecto

Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

En el powerShell (Si no tienes permisos de admin, sale este error:

    + CategoryInfo          : SecurityError: (:) [], PSSecurityException
    + FullyQualifiedErrorId : UnauthorizedAccess

)

### 1. Crear entorno virtual
python -m venv venv
venv\Scripts\activate        # En Windows

Si sale error:


🔽 1. Instalar Microsoft C++ Build Tools

    Ve a esta página:
    👉 https://visualstudio.microsoft.com/visual-cpp-build-tools/

    Descarga e instala los Build Tools for Visual Studio.

    En el instalador, marca esta casilla:

        ✅ Desarrollo de escritorio con C++

    Asegúrate de incluir el componente:

        ✅ C++ build tools (incluye el compilador MSVC 14.x)

    Termina la instalación (puede tardar varios minutos).



###2. Instalar dependencias
pip install -r requirements.txt

###3. Importar la base de datos
Abre SQL Developer.

Crea una conexión con tu base de datos (también instalar la extensión de Oracle Developer Tools).

Ejecuta el archivo esquema.sql o el script SQL completo con todas las tablas y triggers.




###4. Ejecutar el servidor Flask
python app.py

###5. Acceder al sistema
Abre tu navegador en:
👉 http://localhost:5000


