import csv

# Nazwy plików
input_csv = "domeny_fingerprints.csv"
output_ts = "mapa.ts"

# Słownik dla TypeScript
ts_map = {}

# Wczytanie CSV
with open(input_csv, newline='', encoding='utf-8') as csvfile:
    reader = csv.DictReader(csvfile)
    for row in reader:
        domain = row['domena']
        fingerprint = row['fingerprint'].strip()
        if fingerprint:  # tylko niepuste wartości
            ts_map[domain] = fingerprint

# Tworzenie tekstu TypeScript
ts_lines = ["export const fingerprintMap: Record<string, string> = {"]
for domain, fingerprint in ts_map.items():
    ts_lines.append(f'  "{domain}": "{fingerprint}",')
ts_lines.append("};\n")

# Zapis do pliku .ts
with open(output_ts, "w", encoding="utf-8") as f:
    f.write("\n".join(ts_lines))

print(f"Mapa TypeScript zapisana do {output_ts}")
