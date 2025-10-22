from flask import Flask, render_template, request, redirect, url_for, session, flash, render_template
import db
import cx_Oracle
from datetime import timedelta

app = Flask(__name__)
app.secret_key = 'clave_secreta_segura'
app.permanent_session_lifetime = timedelta(minutes=30)

@app.before_request
def make_session_permanent():
    session.permanent = True
    
@app.route('/')
def index():
    return render_template('index.html')


@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        correo = request.form['correo']
        contrasena = request.form['contrasena']
        con = db.obtener_conexion()
        cursor = con.cursor()
        cursor.execute("""
            SELECT id, nombre FROM usuarios 
            WHERE correo = :correo AND contraseña = :contrasena
        """, correo=correo, contrasena=contrasena)
        user = cursor.fetchone()
        cursor.close()
        con.close()

        if user:
            session['user_id'] = user[0]
            session['nombre'] = user[1]
            flash("✅ Inicio de sesión exitoso.")
            return redirect(url_for('dashboard'))
        else:
            flash("❌ Credenciales inválidas.")
            return redirect(url_for('login'))
    
    return render_template('login.html')

@app.route("/registro", methods=["GET", "POST"])
def registro():
    if request.method == "POST":
        nombre = request.form["name"]
        correo = request.form["email"]
        contraseña = request.form["password"]
        confirm = request.form["confirmPassword"]

        if contraseña != confirm:
            flash("❌ Las contraseñas no coinciden.")
            return render_template("registro.html")

        try:
            conexion = db.obtener_conexion()
            cursor = conexion.cursor()
            cursor.execute("""
                INSERT INTO usuarios (nombre, correo, contraseña) 
                VALUES (:1, :2, :3)
            """, (nombre, correo, contraseña))
            conexion.commit()
            flash("✅ Usuario creado exitosamente.")
            return redirect(url_for("login"))
        except cx_Oracle.IntegrityError:
            flash("❌ El correo ya está registrado.")
        finally:
            cursor.close()
            conexion.close()

    return render_template("registro.html")

@app.route("/dashboard")
def dashboard():
    if "user_id" not in session:
        flash("⚠️ Debes iniciar sesión para acceder al dashboard.")
        return redirect(url_for("login"))
    return render_template("dashboard.html")

@app.route("/logout", methods=["GET", "POST"])
def logout():
    session.clear()
    flash("✅ Has cerrado sesión correctamente.")
    return redirect(url_for("login"))




@app.route('/platform-detail')
def platform_detail():
    platform = request.args.get('platform')
    return render_template('platform-detail.html', platform=platform)

if __name__ == '__main__':
    app.run(debug=True)
