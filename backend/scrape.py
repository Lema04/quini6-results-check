import requests
import bs4

def scrape_web():
    resultados = []
    response = requests.get("https://apps.loteriasantafe.gov.ar:8443/Extractos/paginas/mostrarQuini6.xhtml?display=0")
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