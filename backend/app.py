import os
import re
from datetime import datetime, timezone
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from flask_pymongo import PyMongo
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from dotenv import load_dotenv
from bson.objectid import ObjectId
from bson.errors import InvalidId
import cloudinary
import cloudinary.uploader
import cloudinary.api
import certifi

load_dotenv(override=True)

app = Flask(__name__)
# Enable CORS for frontend
CORS(app)

# Configuration
# Ensure the DB name is included in the URI for Flask-PyMongo
mongo_uri = os.getenv("MONGODB_URI")
if mongo_uri is None:
    raise ValueError("MONGODB_URI must be set in .env")

app.config["MONGO_URI"] = mongo_uri
app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY", "fallback-secret")
app.config["MAX_CONTENT_LENGTH"] = 16 * 1024 * 1024  # 16 MB max

cloudinary.config(
    cloud_name=os.getenv("CLOUDINARY_CLOUD_NAME"),
    api_key=os.getenv("CLOUDINARY_API_KEY"),
    api_secret=os.getenv("CLOUDINARY_API_SECRET")
)

mongo = PyMongo(app, tlsCAFile=certifi.where())
jwt = JWTManager(app)

# Test connection
import sys
try:
    if mongo.cx:
        mongo.cx.admin.command('ping')
        print("Connected to MongoDB Atlas successfully!")
        migration = mongo.db.models.update_many(
            {"price": {"$exists": True}},
            {"$unset": {"price": ""}}
        )
        if migration.modified_count:
            print(f"Removed legacy pricing from {migration.modified_count} model(s).")
except Exception as e:
    print(f"Failed to connect to MongoDB Atlas: {e}")
    sys.exit(1)

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'webp'}

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def dump_model(model):
    """Helper to serialize MongoDB document."""
    model.pop("price", None)
    model.pop("colorVariant", None)
    model["id"] = str(model.pop("_id", ""))
    if "createdAt" in model and isinstance(model["createdAt"], datetime):
        model["createdAt"] = model["createdAt"].isoformat()
    return model

def slugify_category(name):
    return re.sub(r"-+", "-", re.sub(r"[^a-z0-9]+", "-", name.lower())).strip("-")

PRODUCT_SPECIFICATION_FIELDS = (
    "technologyType",
    "capacity",
    "warranty",
    "purificationStages",
    "energyConsumption",
    "weight",
)

def read_product_specifications(data):
    return {
        field: data.get(field, "").strip() if isinstance(data.get(field), str) else ""
        for field in PRODUCT_SPECIFICATION_FIELDS
    }

def uncategorized_model_query():
    return {"$or": [
        {"categorySlug": {"$exists": False}},
        {"categorySlug": ""},
        {"categorySlug": None},
        {"categorySlug": "uncategorized"},
    ]}

def dump_category(category):
    slug = category["slug"]
    query = uncategorized_model_query() if slug == "uncategorized" else {"categorySlug": slug}
    model_count = mongo.db.models.count_documents(query)
    sample_model = mongo.db.models.find_one(query, {"imageUrl": 1}, sort=[("createdAt", 1)])
    return {
        "id": str(category.get("_id") or slug),
        "name": category["name"],
        "slug": slug,
        "modelCount": model_count,
        "coverImageUrl": sample_model.get("imageUrl") if sample_model else None,
        **{field: category.get(field, "") for field in PRODUCT_SPECIFICATION_FIELDS},
    }

def get_category_models(slug):
    query = uncategorized_model_query() if slug == "uncategorized" else {"categorySlug": slug}
    return list(mongo.db.models.find(query).sort("createdAt", -1))

def resolve_category(slug):
    category = mongo.db.categories.find_one({"slug": slug}) if slug else None
    if category is None and slug == "uncategorized":
        return {"name": "Uncategorized", "slug": slug}
    return category

@app.route('/api/admin/login', methods=['POST'])
def login():
    data = request.json
    username = data.get('username')
    password = data.get('password')
    
    if username == os.getenv("ADMIN_USERNAME") and password == os.getenv("ADMIN_PASSWORD"):
        token = create_access_token(identity=username)
        return jsonify({'token': token}), 200
    return jsonify({'error': 'Invalid credentials'}), 401

@app.route('/api/admin/categories', methods=['GET'])
@jwt_required()
def get_admin_categories():
    categories = [dump_category(category) for category in mongo.db.categories.find().sort("name", 1)]
    uncategorized = {
        "name": "Uncategorized",
        "slug": "uncategorized",
    }
    if mongo.db.models.count_documents(uncategorized_model_query()):
        categories.append(dump_category(uncategorized))
    return jsonify({"categories": categories}), 200

@app.route('/api/admin/categories', methods=['POST'])
@jwt_required()
def add_category():
    data = request.get_json(silent=True) or {}
    name = data.get("name")
    name = name.strip() if isinstance(name, str) else ""
    slug = slugify_category(name)
    if not name or not slug:
        return jsonify({"error": "A category name is required."}), 400
    if slug == "uncategorized":
        return jsonify({"error": "Uncategorized is reserved for existing unassigned models."}), 400
    specifications = read_product_specifications(data)
    if any(not value for value in specifications.values()):
        return jsonify({"error": "All default model specifications are required."}), 400

    if mongo.db.categories.find_one({"slug": slug}):
        return jsonify({"error": "A category with this name already exists."}), 409

    category = {
        "name": name,
        "slug": slug,
        **specifications,
        "createdAt": datetime.now(timezone.utc),
    }
    result = mongo.db.categories.insert_one(category)
    category["_id"] = result.inserted_id
    return jsonify({"message": "Category added successfully", "category": dump_category(category)}), 201

@app.route('/api/admin/categories/<id>', methods=['PUT'])
@jwt_required()
def edit_category(id):
    try:
        category_id = ObjectId(id)
    except InvalidId:
        return jsonify({"error": "Invalid category ID format"}), 400

    category = mongo.db.categories.find_one({"_id": category_id})
    if not category:
        return jsonify({"error": "Category not found"}), 404

    data = request.get_json(silent=True) or {}
    name = data.get("name")
    name = name.strip() if isinstance(name, str) else ""
    slug = slugify_category(name)
    if not name or not slug:
        return jsonify({"error": "A valid category name is required."}), 400
    if slug == "uncategorized":
        return jsonify({"error": "Uncategorized is reserved for existing unassigned models."}), 400
    specifications = read_product_specifications(data)
    if any(not value for value in specifications.values()):
        return jsonify({"error": "All default model specifications are required."}), 400

    duplicate = mongo.db.categories.find_one({
        "name": {"$regex": f"^{re.escape(name)}$", "$options": "i"},
        "_id": {"$ne": category_id},
    })
    if duplicate:
        return jsonify({"error": "A category with this name already exists."}), 409

    mongo.db.categories.update_one(
        {"_id": category_id},
        {"$set": {"name": name, **specifications}},
    )
    mongo.db.models.update_many(
        {"categorySlug": category["slug"]},
        {"$set": {"categoryName": name}},
    )
    updated_category = mongo.db.categories.find_one({"_id": category_id})
    return jsonify({"message": "Category updated successfully", "category": dump_category(updated_category)}), 200

@app.route('/api/admin/categories/<id>', methods=['DELETE'])
@jwt_required()
def delete_category(id):
    try:
        category_id = ObjectId(id)
    except InvalidId:
        return jsonify({"error": "Invalid category ID format"}), 400

    category = mongo.db.categories.find_one({"_id": category_id})
    if not category:
        return jsonify({"error": "Category not found"}), 404

    if mongo.db.models.count_documents({"categorySlug": category["slug"]}):
        return jsonify({"error": "Move all models to another category before deleting this category."}), 409

    mongo.db.categories.delete_one({"_id": category_id})
    return jsonify({"message": "Category deleted successfully"}), 200

@app.route('/api/admin/models', methods=['POST'])
@jwt_required()
def add_model():
    if 'image' not in request.files:
        return jsonify({"error": "No image part"}), 400
    
    file = request.files['image']
    if file.filename == '':
        return jsonify({"error": "No selected image"}), 400
        
    if not allowed_file(file.filename):
        return jsonify({"error": "Invalid file type. Allowed: jpg, png, webp"}), 400

    data = request.form
    name = data.get("name")
    category_slug = data.get("categorySlug", "").strip()
    
    if not name:
        return jsonify({"error": "Name is required"}), 400
    category = resolve_category(category_slug)
    if not category:
        return jsonify({"error": "Select a valid category for this model."}), 400
    specifications = read_product_specifications(data)
    if any(not value for value in specifications.values()):
        return jsonify({"error": "All model specifications are required."}), 400

    try:
        upload_result = cloudinary.uploader.upload(file)
        image_url = upload_result["secure_url"]
        cloudinary_id = upload_result["public_id"]
    except Exception as e:
        return jsonify({"error": f"Image upload failed: {str(e)}"}), 500

    # Construct Document
    model_doc = {
        "name": name,
        "categorySlug": category["slug"],
        "categoryName": category["name"],
        "imageUrl": image_url,
        "cloudinaryId": cloudinary_id,
        **specifications,
        "createdAt": datetime.now(timezone.utc)
    }

    result = mongo.db.models.insert_one(model_doc)
    model_doc["_id"] = result.inserted_id
    
    return jsonify({
        "message": "Model added successfully",
        "model": dump_model(model_doc)
    }), 201

@app.route('/api/admin/models', methods=['GET'])
@jwt_required()
def get_admin_models():
    models = list(mongo.db.models.find().sort("createdAt", -1))
    return jsonify({"models": [dump_model(m) for m in models]}), 200

@app.route('/api/admin/models/<id>', methods=['DELETE'])
@jwt_required()
def delete_model(id):
    try:
        obj_id = ObjectId(id)
    except:
        return jsonify({"error": "Invalid ID format"}), 400
        
    model = mongo.db.models.find_one({"_id": obj_id})
    if not model:
        return jsonify({"error": "Model not found"}), 404
        
    cloudinary_id = model.get("cloudinaryId")
    if cloudinary_id:
        try:
            cloudinary.uploader.destroy(cloudinary_id)
        except Exception as e:
            print(f"Failed to delete image from Cloudinary: {e}")
            
    mongo.db.models.delete_one({"_id": obj_id})
    return jsonify({"message": "Model deleted successfully"}), 200

@app.route('/api/admin/models/<id>', methods=['PUT'])
@jwt_required()
def edit_model(id):
    try:
        obj_id = ObjectId(id)
    except:
        return jsonify({"error": "Invalid ID format"}), 400
        
    model = mongo.db.models.find_one({"_id": obj_id})
    if not model:
        return jsonify({"error": "Model not found"}), 404
        
    data = request.form
    name = data.get("name")
    category_slug = data.get("categorySlug", "").strip()
    
    if not name:
        return jsonify({"error": "Name is required"}), 400
    category = resolve_category(category_slug)
    if not category:
        return jsonify({"error": "Select a valid category for this model."}), 400
        
    update_fields = {
        "name": name,
        "categorySlug": category["slug"],
        "categoryName": category["name"],
        **read_product_specifications(data),
    }

    if 'image' in request.files and request.files['image'].filename != '':
        file = request.files['image']
        if not allowed_file(file.filename):
            return jsonify({"error": "Invalid file type. Allowed: jpg, png, webp"}), 400
            
        try:
            upload_result = cloudinary.uploader.upload(file)
            update_fields["imageUrl"] = upload_result["secure_url"]
            update_fields["cloudinaryId"] = upload_result["public_id"]
            
            if model.get("cloudinaryId"):
                try:
                    cloudinary.uploader.destroy(model.get("cloudinaryId"))
                except Exception as e:
                    print(f"Old image delete failed: {e}")
        except Exception as e:
            return jsonify({"error": f"Image upload failed: {str(e)}"}), 500

    mongo.db.models.update_one(
        {"_id": obj_id},
        {"$set": update_fields, "$unset": {"price": "", "colorVariant": ""}}
    )
    updated_model = mongo.db.models.find_one({"_id": obj_id})
    return jsonify({
        "message": "Model updated successfully",
        "model": dump_model(updated_model)
    }), 200

@app.route('/api/models', methods=['GET'])
def get_public_models():
    models = list(mongo.db.models.find().sort("createdAt", -1))
    return jsonify({"models": [dump_model(m) for m in models]}), 200

@app.route('/api/categories', methods=['GET'])
def get_public_categories():
    categories = [dump_category(category) for category in mongo.db.categories.find().sort("name", 1)]
    uncategorized = {
        "name": "Uncategorized",
        "slug": "uncategorized",
    }
    if mongo.db.models.count_documents(uncategorized_model_query()):
        categories.append(dump_category(uncategorized))
    return jsonify({"categories": categories}), 200

@app.route('/api/categories/<slug>', methods=['GET'])
def get_public_category(slug):
    if slug == "uncategorized":
        category = {"name": "Uncategorized", "slug": slug}
        models = get_category_models(slug)
        if not models:
            return jsonify({"error": "Category not found"}), 404
    else:
        category = mongo.db.categories.find_one({"slug": slug})
        if not category:
            return jsonify({"error": "Category not found"}), 404
        models = get_category_models(slug)
    return jsonify({
        "category": dump_category(category),
        "models": [dump_model(model) for model in models],
    }), 200


if __name__ == '__main__':
    app.run()
