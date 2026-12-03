import os
import faiss
from recommendation.shared import CsvRowStore, embed_texts


BASE_DIR = os.path.dirname(os.path.abspath(__file__))

DATA_FOLDER = os.path.join(BASE_DIR, "..", "indexes", "webseries_data")

dataset_path = os.path.join(DATA_FOLDER, "web_series_dataset.csv")
index_path = os.path.join(DATA_FOLDER, "webseries_index")


store = CsvRowStore(dataset_path)
index = faiss.read_index(index_path, faiss.IO_FLAG_MMAP)

print("Web series recommendation system loaded successfully.")


def recommend_webseries(title, genre, overview):
    query = "Title: " + title + " Genre: " + genre + " Overview: " + overview

    embedding = embed_texts([query])

    search_results = min(500, index.ntotal)

    scores, indexes = index.search(embedding, search_results)

    valid_indices = [int(indexes[0][pos]) for pos in range(search_results)]
    rows = store.get_rows(valid_indices)

    recommendations = []

    input_title = title.lower().strip()

    for position in range(search_results):
        i = int(indexes[0][position])
        series = rows.get(i)

        if series is None:
            continue

        series_title = str(series["title"]).strip()
        series_genre = str(series["genre"]).strip()
        series_overview = str(series["overview"]).strip()
        poster_url = str(series["url"]).strip()

        if series_title.lower() == input_title:
            continue

        result = {
            "rank": len(recommendations) + 1,
            "score": float(scores[0][position]),
            "title": series_title,
            "genre": series_genre,
            "overview": series_overview,
            "url": poster_url
        }

        recommendations.append(result)

        if len(recommendations) == 70:
            break

    return recommendations
