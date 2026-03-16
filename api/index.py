from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from starlette.responses import JSONResponse
from pydantic import BaseModel
import requests
import bs4
import re

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

class JugadaRequest(BaseModel):
    jugada: list[str]

def scrape_web():
    resultados = []
    pozo_extra = []
    url = "https://www.quini-6-resultados.com.ar/"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Referer": "https://www.google.com.ar/"
    }
    try:
        response = requests.get(url, headers=headers, timeout=20)
        response.raise_for_status()

    except requests.RequestException as e:
        print(f"Error fetching the webpage: {e}")
        return {}
    
    soup = bs4.BeautifulSoup(response.text, 'html.parser')

    parrafo_fecha = soup.find("p", class_="lead").getText()
    regex_fecha = r"\d{2}/\d{2}/\d{4}"
    fecha = re.search(regex_fecha, parrafo_fecha).group()

    tabla = soup.find("table", class_="table text-center")
    titulos = tabla.find_all("span", class_="sorteo")
    numeros = tabla.find_all("td", class_="nro")

    for i in range(len(titulos)):
        titulo = titulos[i].getText().capitalize()
        numeros_sorteados = numeros[i].getText().split(" - ")
        if titulo != "Siempre sale":
            pozo_extra += numeros_sorteados
        if i == (len(titulos) - 1):
            pozo_extra = [x for x in pozo_extra]
        resultados.append({
            "titulo":titulo,
            "numeros": numeros_sorteados
        })

    pozo_extra = list(set(pozo_extra))
    pozo_extra.sort(key=int)

    resultados.append({
        "titulo": "Pozo extra",
        "numeros": pozo_extra
    })
    
    data = {
        "fecha": fecha,
        "resultados": resultados
    }
    return data

def comparar_jugada(jugada):
    quini = []
    data = scrape_web()
    resultados = data.get("resultados", [])
    
    for resultado in resultados:
        aciertos = set(jugada).intersection(set(resultado['numeros']))
        quini.append({
            "titulo": resultado["titulo"],
            "aciertos": list(aciertos),
            "cantidad_aciertos": len(aciertos),
            "jugada": jugada,
            "numeros_sorteados": resultado["numeros"],
        })
    return quini

@app.get("/api/sorteos")
def get_sorteos():
    return JSONResponse(content=scrape_web(), status_code=200)

@app.post("/api/comparar")
def comparar_jugada_endpoint(jugada: JugadaRequest):
    resultados = comparar_jugada(jugada.jugada)
    return JSONResponse(content=resultados, status_code=200)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)