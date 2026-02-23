from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from starlette.responses import JSONResponse
from pydantic import BaseModel
import requests
import bs4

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
    url = "https://apps.loteriasantafe.gov.ar:8443/Extractos/paginas/mostrarQuini6.xhtml?display=0"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Referer": "https://www.google.com.ar/"
    }
    try:
        response = requests.get(url, headers=headers, timeout=20)
        response.raise_for_status()

    except requests.RequestException as e:
        print(f"Error fetching the webpage: {e}")
        return []
    
    soup = bs4.BeautifulSoup(response.text, 'html.parser')
    sorteos = soup.find_all("div", class_="contenedorquini1")
    for sorteo in sorteos:
        titulo = sorteo.find("h3").getText()
        numeros = sorteo.find_all("b")
        numeros_text = [num.getText() for num in numeros]
        resultados.append({
            "titulo":titulo,
            "numeros": numeros_text
        })
    return resultados

def comparar_jugada(jugada):
    quini = []
    resultados = scrape_web()
    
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