from flask import Flask,request
from openpyxl import load_workbook
from datetime import datetime
app=Flask(__name__)
@app.post('/pedido')
def p():
 d=request.json
 wb=load_workbook('pedidos.xlsx');ws=wb.active
 ws.append([datetime.now().isoformat(),str(d['items']),d['total']]);wb.save('pedidos.xlsx');return {'ok':1}
app.run()
