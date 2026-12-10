export const PROJECTS_DATA = [
  {
    id: 1,
    Title: "Adventure Works - End to End Data Engineering Project ",
    Description: "The Adventure Works Data Engineering Project showcases an end-to-end pipeline built on the Medallion Architecture using Azure services. It ingests raw data from GitHub via Azure Data Factory, transforms it with Databricks, and serves analytics-ready data through Synapse Analytics. Power BI is used for creating interactive dashboards and business insights.",
    Img: "/images/projects/Architecture_AW.webp",
    Link: "https://www.linkedin.com/in/chandrashekar-kasireddy/",
    Github: "https://github.com/ChandraShekar2845/Adventure-Works-Azure-Data-Engineering-Project.git",
    TechStack: ["Github", "ADF", "Databricks", "Synapse Analytics", "Power Bi"],
    Features: [
      "The project follows the Medallion Architecture, organizing data into Bronze (raw), Silver (cleaned), and Gold (curated) layers.",
      "Azure Data Factory is used to dynamically ingest 10 CSV files from GitHub using parameterized pipelines.",
      "Data is processed in Azure Databricks using PySpark, applying transformations like date parsing, column concatenation, and schema enforcement.",
      "Transformed data is stored in the Silver layer in Parquet format for optimized storage and querying.",
      "Azure Synapse Analytics serves the curated data by creating serverless SQL views and external tables using CETAS.",
      "Power BI connects to Synapse SQL endpoints to create interactive dashboards for sales, customer, and product insights."
    ]
  },
  {
    id: 2,
    Title: "Spotify End to End Data Engineering Project",
    Description: "In this project I built an ETL(Extract, Transform, Load) pipeline using the Spotify API on AWS. The pipeline will retrieve data from the Spotify API, transform it to a desired format, and load it into an AWS data store.",
    Img: "/images/projects/Architecture_SP.webp",
    Link: "https://www.linkedin.com/in/chandrashekar-kasireddy/",
    Github: "https://github.com/ChandraShekar2845/Spotify-End-to-End-Data-Engineering-Project.git",
    TechStack: ["Python", "AWS", "Snowflake", "Chatgpt", "jupyter notebook"],
    Features: [
      "Getting the data from Spotify API about Top 50 global songs because we want to know what is ringing in the world in a daily basis (songs , albums and artists).",
      "For this project we are gonna apply ETL process to deploy our project to the cloud.",
      "By implementing this fully automated data pipeline, we ensure that new data from the Spotify API is efficiently processed and made available for analysis",
      "This project showcases the power and versatility of AWS Cloud Platform in building robust and automated data engineering solutions."
    ]
  },
  {
    id: 3,
    Title: "Daily Stock Price ETL Pipeline with Apache Airflow",
    Description: "This ETL pipeline project retrieves historical stock data from the Financial Modeling Prep (FMP) API, computes moving averages, saves the results to a CSV file, and uploads the data to an Amazon S3 bucket. The pipeline is automated to run daily using Apache Airflow.",
    Img: "/images/projects/Architecture_Airflow.webp",
    Link: "https://www.linkedin.com/in/chandrashekar-kasireddy/",
    Github: "https://github.com/ChandraShekar2845/Daily-Stock-Price-ETL-Pipeline-with-Apache-Airflow.git",
    TechStack: ["Python", "Pandas", "Amazon S3", "Airflow"],
    Features: [
      "Extracts 200 days of historical stock prices (e.g., AAPL/MSFT) from the FMP API using a registered API key.",
      "Computes 50-day and 200-day Simple Moving Averages (SMA) using Pandas' rolling() and mean() functions.",
      "Saves transformed data to a local CSV file and uploads it to Amazon S3 using IAM credentials.",
      "Orchestrates the ETL process as an Airflow DAG within a Docker containerized environment.",
      "Automates daily execution to fetch, process, and load stock data without manual intervention."
    ]
  },
  {
    id: 4,
    Title: "Real-Time-Weather-Data-Ingestion-Pipeline",
    Description: "This project ingests real-time weather data from OpenWeatherMap API, stores it in raw and processed formats, and loads it into a PostgreSQL database.",
    Img: "/images/projects/Architecture_Weather.webp",
    Link: "https://www.linkedin.com/in/chandrashekar-kasireddy/",
    Github: "https://github.com/ChandraShekar2845/Real-Time-Weather-Data-Ingestion-Pipeline.git",
    TechStack: ["Python", "Amazon S3", "Postgres SQL"],
    Features: [
      "ingest.py: Pulls data from API and saves as JSON & CSV",
      "validate.py: Validates processed CSV",
      "load_to_db.py: Loads CSV data into PostgreSQL",
      "config/config.json: Configuration file with API key",
      "Add your OpenWeatherMap API key to config/config.json",
      "Run python ingest.py to collect data",
      "Run python validate.py <path_to_csv>",
      "Run python load_to_db.py to load into PostgreSQL"
    ]
  }
];
