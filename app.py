from flask import Flask, request, jsonify, send_from_directory

app = Flask(__name__)

# 👉 HOME ROUTE (IMPORTANT FIX)
@app.route('/')
def home():
    return send_from_directory('.', 'index.html')


# AI Logic
def generate_fashion_data(gender, season, clothing):

    if season.lower() == "summer":
        fabric = "Cotton (Cambric / Mulmul)"
        price = "₹200–₹400 per meter"
    elif season.lower() == "winter":
        fabric = "Wool Blend / Heavy Rayon"
        price = "₹400–₹900 per meter"
    else:
        fabric = "Rayon / Linen Blend"
        price = "₹300–₹700 per meter"

    if clothing.lower() == "shirt":
        meters = "1.6 – 2 meters"
    elif clothing.lower() == "dress":
        meters = "2.5 – 3 meters"
    else:
        meters = "2 – 2.5 meters"

    stores = [
        "Local Textile Shops",
        "Fabriclore",
        "iTokri",
        "Amazon / Flipkart"
    ]

    return {
        "fabric": fabric,
        "price": price,
        "meters_required": meters,
        "stores": stores
    }


@app.route('/generate', methods=['POST'])
def generate():
    data = request.json

    result = generate_fashion_data(
        data.get('gender'),
        data.get('season'),
        data.get('clothing')
    )

    return jsonify(result)


if __name__ == '__main__':
    app.run(debug=True)