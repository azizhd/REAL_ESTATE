# etl/load.py
from sqlalchemy import create_engine, text
import pandas as pd
from dotenv import load_dotenv
import os

load_dotenv()
MYSQL_URI = "mysql+pymysql://root:Aziz123*@localhost:3306/dw_realestate"

engine = create_engine(MYSQL_URI)

def load_to_mysql(df, table_name):
    with engine.connect() as conn:
        conn.execute(text("SET FOREIGN_KEY_CHECKS=0;"))
        
        # Drop table explicitly
        conn.execute(text(f"DROP TABLE IF EXISTS {table_name}"))
        
        # Create tables with explicit schema to ensure Primary Keys exist (required for Foreign Keys)
        if table_name == 'dim_property':
            conn.execute(text("""
                CREATE TABLE dim_property (
                    property_id VARCHAR(255) PRIMARY KEY,
                    title VARCHAR(255),
                    description TEXT,
                    price FLOAT,
                    status VARCHAR(50),
                    imageUrl TEXT,
                    reviews TEXT,
                    created_at DATETIME
                )
            """))
        elif table_name == 'dim_user':
            conn.execute(text("""
                CREATE TABLE dim_user (
                    user_id VARCHAR(255) PRIMARY KEY,
                    username VARCHAR(255),
                    email VARCHAR(255),
                    role VARCHAR(50),
                    favorites TEXT,
                    created_at DATETIME
                )
            """))
        elif table_name == 'dim_review':
            conn.execute(text("""
                CREATE TABLE dim_review (
                    review_id VARCHAR(255) PRIMARY KEY,
                    property_id VARCHAR(255),
                    user_id VARCHAR(255),
                    rating INT,
                    comment TEXT,
                    created_at DATETIME
                )
            """))
            
        # Use append because we created the table manually
        df.to_sql(table_name, con=conn, if_exists='append', index=False)
        
        conn.execute(text("SET FOREIGN_KEY_CHECKS=1;"))
        conn.commit()
    print(f"{table_name} loaded successfully.")
