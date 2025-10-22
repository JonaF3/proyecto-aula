import cx_Oracle

def obtener_conexion():
    return cx_Oracle.connect("system", "sistemas", "localhost/XE")
