import json
import sys

try:
    with open('src/data/cityInsights.json', 'r', encoding='utf-8') as f:
        data = json.load(f)
    print("JSON is valid.")
    print(f"Number of cities: {len(data['city_insights'])}")
except json.JSONDecodeError as e:
    print(f"JSON Error: {e}")
    sys.exit(1)
except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)
