# etl/main.py
from extract import extract_properties, extract_users, extract_reviews
from transform import transform_properties, transform_users, transform_reviews
from load import load_to_mysql
import os

def main():
    # Extraction
    df_props = extract_properties()
    df_users = extract_users()
    df_reviews = extract_reviews()

    # Transformation
    df_props = transform_properties(df_props)
    df_users = transform_users(df_users)
    df_reviews = transform_reviews(df_reviews)

    # Chargement
    load_to_mysql(df_props, 'dim_property')
    load_to_mysql(df_users, 'dim_user')
    load_to_mysql(df_reviews, 'dim_review')

    # Ajouter à main.py après transformations
    os.makedirs('data', exist_ok=True)
    df_props.to_csv('data/properties.csv', index=False)
    df_users.to_csv('data/users.csv', index=False)
    df_reviews.to_csv('data/reviews.csv', index=False)


if __name__ == "__main__":
    main()
