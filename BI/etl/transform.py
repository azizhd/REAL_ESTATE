# etl/transform.py
import pandas as pd
import json

def transform_properties(df):
    # Garder les colonnes importantes
    df = df[['_id','title','description','price','status','imageUrl','reviews','createdAt']].copy()
    
    # Convertir ObjectId en string
    df['_id'] = df['_id'].astype(str)
    
    # Convertir les listes de reviews en JSON string pour MySQL
    df['reviews'] = df['reviews'].apply(lambda x: json.dumps([str(r) for r in x]) if isinstance(x, list) else '[]')
    
    # Renommer les colonnes
    df = df.rename(columns={'_id':'property_id','createdAt':'created_at'})
    
    # Remplacer les valeurs manquantes
    df['imageUrl'] = df['imageUrl'].fillna('https://via.placeholder.com/400x200')
    df['description'] = df['description'].fillna('No description')
    
    # Transformer le prix en float
    df['price'] = df['price'].astype(float)
    
    return df

def transform_users(df):
    df = df[['_id','username','email','role','favorites','createdAt']].copy()
    
    # Convertir ObjectId en string
    df['_id'] = df['_id'].astype(str)
    
    # Renommer les colonnes
    df = df.rename(columns={'_id':'user_id','createdAt':'created_at'})
    
    # Remplacer les valeurs manquantes
    df['role'] = df['role'].fillna('user')
    
    # Convertir la liste favorites en JSON string si nécessaire
    df['favorites'] = df['favorites'].apply(lambda x: json.dumps([str(r) for r in x]) if isinstance(x, list) else '[]')
    
    return df

def transform_reviews(df):
    df = df[['_id','property','user','rating','comment','date']].copy()
    
    # Convertir ObjectId en string
    df['_id'] = df['_id'].astype(str)
    df['property'] = df['property'].astype(str)
    df['user'] = df['user'].astype(str)
    
    # Renommer les colonnes
    df = df.rename(columns={'_id':'review_id','property':'property_id','user':'user_id','date':'created_at'})
    
    # Remplacer les valeurs manquantes et typer correctement
    df['rating'] = df['rating'].astype(int)
    df['comment'] = df['comment'].fillna('')
    
    return df
