import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from starlette.responses import JSONResponse
from pydantic import BaseModel
from scrape import scrape_web, comparar_jugada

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

@app.get("/")
def root():
    return {"message": "Hello World"}

@app.get("/sorteos")
def get_sorteos():
    return JSONResponse(content=scrape_web(), status_code=200)

@app.post("/comparar")
def comparar_jugada_endpoint(jugada: JugadaRequest):
    resultados = comparar_jugada(jugada.jugada)
    return JSONResponse(content=resultados, status_code=200)

if __name__ == "__main__":
    uvicorn.run(app, host="localhost", port=8000)