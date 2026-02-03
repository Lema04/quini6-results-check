import requests
import bs4

def scrape_web():
    resultados = []
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,webp,*/*;q=0.8",
        "Accept-Language": "es-ES,es;q=0.8,en-US;q=0.5,en;q=0.3",
        "Referer": "https://www.google.com/"
    }
    try:
        response = requests.get("https://apps.loteriasantafe.gov.ar/Extractos/paginas/mostrarQuini6.xhtml?display=0", headers=headers, timeout=15)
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