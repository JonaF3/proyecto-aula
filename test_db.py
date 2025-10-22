import cx_Oracle

try:
    conn = cx_Oracle.connect("system", "12345", "localhost/XE")
    print("✅ Conexión exitosa a Oracle XE")
    conn.close()
except cx_Oracle.Error as e:
    print("❌ Error al conectar:", e)
