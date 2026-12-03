import csv
import io
import os
import faiss
import numpy as np
from fastembed import TextEmbedding


_embedding_model = TextEmbedding(model_name="BAAI/bge-small-en-v1.5")


def embed_texts(texts):
    embeddings = np.array(list(_embedding_model.embed(texts)), dtype="float32")
    faiss.normalize_L2(embeddings)
    return embeddings


def _build_offsets(csv_path, offsets_path):
    quote_byte = 34
    newline_byte = 10
    in_quotes = False
    offsets = []

    with open(csv_path, "rb") as file:
        file.readline()
        pos = file.tell()
        offsets.append(pos)

        while True:
            chunk = file.read(4 * 1024 * 1024)
            if not chunk:
                break

            start = 0
            while True:
                q_idx = chunk.find(quote_byte, start)
                n_idx = chunk.find(newline_byte, start)

                if q_idx == -1 and n_idx == -1:
                    break

                if q_idx != -1 and (n_idx == -1 or q_idx < n_idx):
                    in_quotes = not in_quotes
                    start = q_idx + 1
                else:
                    if not in_quotes:
                        offsets.append(pos + n_idx + 1)
                    start = n_idx + 1

            pos += len(chunk)

    if offsets[-1] != pos:
        offsets.append(pos)

    np.array(offsets, dtype=np.uint64).tofile(offsets_path)


class CsvRowStore:
    def __init__(self, csv_path):
        self.csv_path = csv_path
        self.offsets_path = csv_path + ".offsets"

        if not os.path.exists(self.offsets_path) or os.path.getmtime(csv_path) > os.path.getmtime(self.offsets_path):
            _build_offsets(csv_path, self.offsets_path)

        self.offsets = np.memmap(self.offsets_path, dtype=np.uint64, mode="r")
        self.row_count = len(self.offsets) - 1

        with open(csv_path, "r", encoding="utf-8", errors="replace", newline="") as file:
            header = next(csv.reader(file))
        self.col_index = {name: idx for idx, name in enumerate(header)}

    def __len__(self):
        return self.row_count

    def _parse_line(self, raw):
        parsed = next(csv.reader(io.StringIO(raw)), [])

        def field(name):
            idx = self.col_index.get(name)
            if idx is None or idx >= len(parsed):
                return ""
            return parsed[idx]

        return {
            "title": field("title"),
            "genre": field("genre"),
            "overview": field("overview"),
            "url": field("url"),
        }

    def get_rows(self, row_indices):
        rows = {}
        with open(self.csv_path, "rb") as file:
            for row_idx in row_indices:
                if row_idx < 0 or row_idx >= self.row_count or row_idx in rows:
                    continue
                start = int(self.offsets[row_idx])
                end = int(self.offsets[row_idx + 1])
                file.seek(start)
                raw = file.read(end - start).decode("utf-8", errors="replace")
                rows[row_idx] = self._parse_line(raw)
        return rows

    def get_row(self, row_idx):
        return self.get_rows([row_idx]).get(row_idx)
