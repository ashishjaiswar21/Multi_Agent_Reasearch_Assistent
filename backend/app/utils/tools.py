import os

import requests
from bs4 import BeautifulSoup
from dotenv import load_dotenv
from langchain.tools import tool
from rich import print
from tavily import TavilyClient

load_dotenv()

tavily = TavilyClient(api_key=os.getenv("TAVILY_API_KEY"))


@tool
def web_search(query: str) -> str:
    """
    Search the web for recent and reliable information on a topic.
    Returns Titles, URL and content.
    """
    results = tavily.search(query=query, max_results=5)

    out = []
    for result in results["results"]:
        out.append(
            f"Title: {result['title']}\n"
            f"URL: {result['url']}\n"
            f"Snippet: {result['content'][:300]}\n"
        )
    return "\n-----------------------------------------------------------------------\n".join(out)


@tool
def scrape_url(url: str) -> str:
    """Scrape and return clean text content from a given URL for deeper reading."""
    try:
        resp = requests.get(
            url,
            timeout=8,
            headers={
                "User-Agent": (
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                    "AppleWebKit/537.36 (KHTML, like Gecko) "
                    "Chrome/91.0.4472.124 Safari/537.36"
                )
            },
        )
        soup = BeautifulSoup(resp.text, "html.parser")
        for tag in soup(["nav", "footer", "style", "script"]):
            tag.decompose()
        return soup.get_text(separator=" ", strip=True)[:3000]

    except Exception as e:
        return f"Could not scrape URL: {str(e)}"


if __name__ == "__main__":
    my_url = "https://timesofindia.indiatimes.com/entertainment/english/hollywood/news/hollywoods-biggest-sequels-still-to-come-in-2026-from-toy-story-5-to-avengers-doomsday/photostory/131290281.cms"
    result = scrape_url.invoke(my_url)
    print(result)
