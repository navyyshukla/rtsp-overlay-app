from pymongo import MongoClient

# PASTE YOUR CONNECTION STRING BELOW (Same as in app.py)
MONGO_URI = "mongodb+srv://naivedya_shukla:naivedya1401@cluster0.fmeadur.mongodb.net/?appName=Cluster0"

try:
    client = MongoClient(MONGO_URI)
    db = client['rtsp_db']
    
    # Delete all documents in the overlays collection
    result = db.overlays.delete_many({})
    
    print(f"✅ SUCCESS: Deleted {result.deleted_count} overlays.")
    print("The database is now clean. You can refresh your website.")

except Exception as e:
    print(f"❌ Error: {e}")