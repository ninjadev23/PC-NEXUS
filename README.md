Este es mi proyecto final para el curso de Code In Place.
**PC NEXUS** es un foro de conocedores del mundo de la tecnologia software, hardware, sistemas, componentes, reseñas, preguntas y recomendaciones todo con un diseño moderno inspirado en el espacio y con un chat en tiempo real.

![](./Captura.PNG)
![](./Captura2.PNG)
![](./Captura3.PNG)
![](./Captura4.PNG)

- Tecnologias usadas en **backend**: Python, WebSocket, Django, Postgesql

- Tecnologias usadas en **frontend**: ReactJS, Tailwindcss, Vite, React Router

### Descargar y ejecutar

```bash
git clone https://github.com/ninjadev23/PC-NEXUS.git
cd PC-NEXUS
```

#### 1. Configurar el Backend (Django)

Desde la raíz del proyecto, sigue estos pasos:

1. **Crear y activar un entorno virtual de Python**:
   ```bash
   python -m venv venv
   ```
   * En Windows:
     ```bash
     .\venv\Scripts\activate
     ```
   * En macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

2. **Instalar dependencias**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Ejecutar migraciones**:
   Dirígete a la carpeta `backend` y ejecuta las migraciones de la base de datos (por defecto utilizará SQLite local, a menos que configures un archivo `.env` con la variable `DATABASE_URL` para PostgreSQL):
   ```bash
   cd backend
   python manage.py migrate
   ```

4. **Crear un Superusuario (Opcional pero Recomendado)**:
   Para administrar la plataforma y crear etiquetas/tags iniciales desde el panel de administración:
   ```bash
   python manage.py createsuperuser
   ```

5. **Iniciar el servidor de desarrollo**:
   ```bash
   python manage.py runserver
   ```
   El backend estará disponible en `http://127.0.0.1:8000/`.

---

#### 2. Configurar el Frontend (React + Vite)

Abre otra terminal o consola de comandos, dirígete al directorio raíz del proyecto y sigue estos pasos:

1. **Entrar a la carpeta frontend**:
   ```bash
   cd frontend
   ```

2. **Instalar dependencias de Node**:
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**:
   ```bash
   npm run dev
   ```
   El frontend estará disponible en `http://localhost:5173/`.