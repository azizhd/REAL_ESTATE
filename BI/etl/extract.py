from pymongo import MongoClient
import pandas as pd

# Connexion MongoDB
MONGO_URI = "mongodb://localhost:27017"
MONGO_DB = "realestate"   # Remplace par le nom exact de ta base

client = MongoClient(MONGO_URI)
db = client[MONGO_DB]

# Fonctions d'extraction
def extract_properties():
    props = list(db.properties.find())
    return pd.DataFrame(props)

def extract_users():
    users = list(db.users.find())
    return pd.DataFrame(users)

def extract_reviews():
    reviews = list(db.reviews.find())
    return pd.DataFrame(reviews)
