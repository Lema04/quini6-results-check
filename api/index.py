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
    url = "https://www.lanacion.com.ar/loterias/quini-6/"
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
    fecha = soup.find("span", class_="subtitle --fivexs").getText()
    sorteos = soup.find_all("article", class_="lottery-card")
    for sorteo in sorteos:
        titulo = sorteo.find("h2").getText()
        numeros = sorteo.find_all("div", class_="--twoxs --font-bold ball")
        numeros_text = [num.getText() for num in numeros]
        resultados.append({
            "titulo":titulo,
            "numeros": numeros_text
        })
    data = {
        "fecha": fecha.strip().split(" ")[-1],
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