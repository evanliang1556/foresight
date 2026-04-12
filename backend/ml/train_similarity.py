import os
import json
import pickle
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.neighbors import NearestNeighbors

def main():
    json_path = os.path.join(os.path.dirname(__file__), "..", "..", "all.json")
    if not os.path.exists(json_path):
        raise FileNotFoundError(f"Source JSON not found at {json_path}")
        
    print(f"Loading {json_path}...")
    with open(json_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
        
    successful_statuses = {"Active", "Acquired", "Operating", "Public"}
    
    # Filter and extract
    records = []
    print("Filtering and parsing records...")
    for comp in data:
        status = comp.get("status", "")
        if status in successful_statuses:
            one_liner = comp.get("one_liner", "") or ""
            desc = comp.get("long_description", "") or ""
            name = comp.get("name", "") or ""
            
            if not isinstance(one_liner, str):
                one_liner = str(one_liner)
            if not isinstance(desc, str):
                desc = str(desc)
                
            text_corpus = f"{name} {one_liner} {desc}"
            
            if text_corpus.strip():
                records.append({
                    "name": name,
                    "one_liner": one_liner,
                    "status": status,
                    "text_corpus": text_corpus
                })
                
    df = pd.DataFrame(records)
    print(f"Retained {len(df)} successful startup records.")
    
    # TF-IDF Vectorization
    print("Training TF-IDF Vectorizer...")
    vectorizer = TfidfVectorizer(stop_words='english', max_features=10000)
    tfidf_matrix = vectorizer.fit_transform(df["text_corpus"])
    
    # NearestNeighbors
    print("Training NearestNeighbors model...")
    nn_model = NearestNeighbors(n_neighbors=3, metric='cosine', n_jobs=-1)
    nn_model.fit(tfidf_matrix)
    
    # Save Pickles
    pkl_dir = os.path.join(os.path.dirname(__file__), "..", "models", "pkl")
    os.makedirs(pkl_dir, exist_ok=True)
    
    vec_path = os.path.join(pkl_dir, "tfidf_vectorizer.pkl")
    with open(vec_path, "wb") as f:
        pickle.dump(vectorizer, f)
        
    nn_path = os.path.join(pkl_dir, "nn_similarity_model.pkl")
    with open(nn_path, "wb") as f:
        pickle.dump(nn_model, f)
        
    db_path = os.path.join(pkl_dir, "startup_database.pkl")
    # We don't need to save text_corpus in the DB to save memory
    output_db = df[["name", "one_liner", "status"]].to_dict(orient="records")
    with open(db_path, "wb") as f:
        pickle.dump(output_db, f)
        
    print("Saved vectorizer, NN model, and database to models/pkl!")

if __name__ == "__main__":
    main()
