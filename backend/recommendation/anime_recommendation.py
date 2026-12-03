import os
import faiss
from recommendation.shared import CsvRowStore, embed_texts


BASE_DIR = os.path.dirname(os.path.abspath(__file__))

ANIME_FOLDER = os.path.join(BASE_DIR, "..", "indexes", "Anime_data")

dataset_path = os.path.join(ANIME_FOLDER, "final_anime_dataset.csv")
index_path = os.path.join(ANIME_FOLDER, "anime_index")


store = CsvRowStore(dataset_path)
index = faiss.read_index(index_path, faiss.IO_FLAG_MMAP)

print("Anime recommender loaded successfully.")


def recommend_anime(title, genre, overview):
    query = "Title: " + title + " Genre: " + genre + " Overview: " + overview

    embedding = embed_texts([query])

    search_results = min(500, index.ntotal)
    scores, indexes = index.search(embedding, search_results)

    valid_indices = [int(indexes[0][pos]) for pos in range(search_results)]
    rows = store.get_rows(valid_indices)

    normal_matches = []
    franchise_matches = []

    input_title = title.lower().strip()

    for position in range(search_results):
        i = int(indexes[0][position])
        anime = rows.get(i)

        if anime is None:
            continue

        anime_title = str(anime["title"]).strip()
        anime_overview = str(anime["overview"]).strip()
        anime_url = str(anime["url"]).strip()
        anime_genre = str(anime["genre"]).strip() or "Unknown"

        if anime_title.lower() == input_title:
            continue

        if anime_title == "" or anime_title.lower() == "unknown":
            continue

        if anime_overview == "" or anime_overview.lower() == "no overview available.":
            continue

        result = {
            "rank": position + 1,
            "score": float(scores[0][position]),
            "title": anime_title,
            "genre": anime_genre,
            "overview": anime_overview,
            "url": anime_url
        }

        if input_title in anime_title.lower():
            franchise_matches.append(result)
        else:
            normal_matches.append(result)

    recommendations = normal_matches + franchise_matches
    recommendations = recommendations[:70]

    for rank in range(len(recommendations)):
        recommendations[rank]["rank"] = rank + 1

    return recommendations
