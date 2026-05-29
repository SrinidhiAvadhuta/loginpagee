from os import getenv
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure

# MongoDB URL
MONGO_URL = getenv(
    "MONGO_URL",
    "mongodb://localhost:27017/"
)

# Mongo Client
client = MongoClient(
    MONGO_URL,
    serverSelectionTimeoutMS=5000
)

# Check MongoDB Connection
try:
    client.admin.command("ping")
    print("MongoDB Connected Successfully")

except ConnectionFailure as exc:
    raise RuntimeError(
        f"Unable to connect to MongoDB at {MONGO_URL}: {exc}"
    )

# Database
db = client["loginpage"]

# Collections
users_collection = db["users"]
student_collection = db["students"]