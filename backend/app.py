# import os
# import requests
# from flask import Flask, jsonify, request
# from flask_cors import CORS
# from dotenv import load_dotenv

# # Firebase Admin
# import firebase_admin
# from firebase_admin import credentials, firestore

# load_dotenv()  # load TMDB_API_KEY

# TMDB_API_KEY = os.getenv("TMDB_API_KEY")

# TMDB_BASE_URL = "https://api.themoviedb.org/3"

# app = Flask(__name__)
# CORS(app)

# # Initialize Firebase Admin SDK (serviceAccountKey.json should be in backend folder)
# if not firebase_admin._apps:
#     cred = credentials.Certificate("serviceAccountKey.json")
#     firebase_admin.initialize_app(cred)
# db = firestore.client()

# # ----------------------------
# # TMDB helper
# # ----------------------------
# def tmdb_get(path, params=None):
#     if params is None:
#         params = {}
#     if not TMDB_API_KEY:
#         raise ValueError("TMDB_API_KEY is missing. Check your .env file.")
#     params["api_key"] = TMDB_API_KEY
#     url = f"{TMDB_BASE_URL}{path}"
#     response = requests.get(url, params=params)
#     response.raise_for_status()
#     return response.json()


# # ----------------------------
# # Routes: Movies from TMDB
# # ----------------------------
# @app.route("/api/trending", methods=["GET"])
# def get_trending():
#     """Return trending movies (week)"""
#     data = tmdb_get("/trending/movie/week")
#     return jsonify(data)

# @app.route("/api/popular", methods=["GET"])
# def get_popular():
#     page = request.args.get("page", 1)
#     data = tmdb_get("/movie/popular", {"page": page})
#     return jsonify(data)

# @app.route("/api/search", methods=["GET"])
# def search_movies():
#     q = request.args.get("q", "")
#     page = request.args.get("page", 1)
#     data = tmdb_get("/search/movie", {"query": q, "page": page})
#     return jsonify(data)

# @app.route("/api/movie/<int:movie_id>", methods=["GET"])
# def get_movie_details(movie_id):
#     data = tmdb_get(f"/movie/{movie_id}")
#     return jsonify(data)

# # ----------------------------
# # Routes: Firestore user watchlist/favorites
# # We expect the frontend to manage auth via Firebase client SDK and send user_uid 
# # in request body or URL. (We are not implementing server auth verification here,
# # but you can optionally verify ID tokens using firebase_admin.auth)
# # ----------------------------

# @app.route("/api/watchlist/<user_uid>", methods=["GET"])
# def get_watchlist(user_uid):
#     """Get user's watchlist documents"""
#     docs = db.collection("users").document(user_uid).collection("watchlist").stream()
#     items = []
#     for d in docs:
#         obj = d.to_dict()
#         obj["_doc_id"] = d.id
#         items.append(obj)
#     return jsonify({"watchlist": items})

# @app.route("/api/watchlist/<user_uid>", methods=["POST"])
# def add_watchlist(user_uid):
#     """Add a movie object to user's watchlist"""
#     payload = request.json or {}
#     movie = payload.get("movie")
#     if not movie:
#         return jsonify({"error": "movie payload required"}), 400
#     # Use TMDB id as doc id to avoid duplicates
#     movie_id = movie.get("id")
#     if movie_id is None:
#         return jsonify({"error": "movie must contain 'id'"}), 400
#     doc_ref = db.collection("users").document(user_uid).collection("watchlist").document(str(movie_id))
#     doc_ref.set(movie)
#     return jsonify({"message": "added"}), 201

# @app.route("/api/watchlist/<user_uid>/<int:movie_id>", methods=["DELETE"])
# def remove_watchlist(user_uid, movie_id):
#     doc_ref = db.collection("users").document(user_uid).collection("watchlist").document(str(movie_id))
#     doc_ref.delete()
#     return jsonify({"message": "deleted"}), 200

# @app.route("/api/favorites/<user_uid>", methods=["GET"])
# def get_favorites(user_uid):
#     docs = db.collection("users").document(user_uid).collection("favorites").stream()
#     items = []
#     for d in docs:
#         obj = d.to_dict()
#         obj["_doc_id"] = d.id
#         items.append(obj)
#     return jsonify({"favorites": items})

# @app.route("/api/favorites/<user_uid>", methods=["POST"])
# def add_favorite(user_uid):
#     payload = request.json or {}
#     movie = payload.get("movie")
#     if not movie:
#         return jsonify({"error": "movie payload required"}), 400
#     movie_id = movie.get("id")
#     if movie_id is None:
#         return jsonify({"error": "movie must contain 'id'"}), 400
#     db.collection("users").document(user_uid).collection("favorites").document(str(movie_id)).set(movie)
#     return jsonify({"message": "added"}), 201

# @app.route("/api/favorites/<user_uid>/<int:movie_id>", methods=["DELETE"])
# def remove_favorite(user_uid, movie_id):
#     db.collection("users").document(user_uid).collection("favorites").document(str(movie_id)).delete()
#     return jsonify({"message": "deleted"}), 200

# # ----------------------------
# # Health
# # ----------------------------
# @app.route("/api/health", methods=["GET"])
# def health():
#     return jsonify({"status": "ok"})

# if __name__ == "__main__":
#     port = int(os.getenv("PORT", 5000))
#     app.run(host="0.0.0.0", port=port, debug=True)











# from flask import Flask, jsonify, render_template
# import requests

# app = Flask(__name__)

# TMDB_API_KEY = "416e0797d8763f9c8663eeacb4b8b3c4"
# TMDB_BASE_URL = "https://api.themoviedb.org/3"

# def tmdb_get(endpoint):
#     url = f"{TMDB_BASE_URL}{endpoint}"
#     params = {"api_key": TMDB_API_KEY, "language": "en-US"}
#     response = requests.get(url, params=params)
#     return response.json()

# @app.route('/')
# def home():
#     data = tmdb_get("/trending/movie/week")
#     movies = data.get("results", [])
#     return render_template("index.html", movies=movies)

# if __name__ == "__main__":
#     app.run(debug=True)

















# from flask import Flask, jsonify
# import requests
# import os
# from flask_cors import CORS

# app = Flask(__name__)
# CORS(app)  # Allow your React frontend to connect

# # Load TMDB API key
# TMDB_API_KEY = os.getenv("TMDB_API_KEY", "416e0797d8763f9c8663eeacb4b8b3c4")
# TMDB_BASE_URL = "https://api.themoviedb.org/3"

# @app.route("/")
# def home():
#     return jsonify({"message": "🎬 Flask backend is running successfully!"})

# @app.route("/movies")
# def get_movies():
#     url = f"{TMDB_BASE_URL}/movie/popular?api_key={TMDB_API_KEY}&language=en-US&page=1"
#     response = requests.get(url)
#     data = response.json()
#     return jsonify(data)

# if __name__ == "__main__":
#     app.run(debug=True, port=5000)









from flask import Flask, jsonify, request
import requests
import os
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

TMDB_API_KEY = os.getenv("TMDB_API_KEY")
TMDB_BASE_URL = "https://api.themoviedb.org/3"

@app.route('/')
def home():
    return jsonify({"message": "🎬 Flask backend is running successfully!"})

@app.route('/api/trending', methods=['GET'])
def get_trending():
    url = f"{TMDB_BASE_URL}/trending/movie/week"
    params = {"api_key": TMDB_API_KEY}
    response = requests.get(url, params=params)
    return jsonify(response.json())

@app.route('/api/search', methods=['GET'])
def search_movies():
    query = request.args.get('q')
    if not query:
        return jsonify({"results": []})
    url = f"{TMDB_BASE_URL}/search/movie"
    params = {"api_key": TMDB_API_KEY, "query": query}
    response = requests.get(url, params=params)
    return jsonify(response.json())

if __name__ == "__main__":
    app.run(debug=True)
