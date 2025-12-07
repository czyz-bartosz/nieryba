import csv
import ssl
import socket
import hashlib

def get_tls_fingerprint(domain, port=443):
    try:
        # Nawiązanie połączenia SSL/TLS
        context = ssl.create_default_context()
        with socket.create_connection((domain, port), timeout=5) as sock:
            with context.wrap_socket(sock, server_hostname=domain) as ssock:
                der_cert = ssock.getpeercert(binary_form=True)
                fingerprint = hashlib.sha256(der_cert).hexdigest()
                return fingerprint
    except Exception as e:
        print(f"Nie udało się pobrać certyfikatu dla {domain}: {e}")
        return None

input_file = "lista_gov_pl_z_www.csv"
output_file = "domeny_fingerprints.csv"

# Wczytanie domen
with open(input_file, newline='', encoding='utf-8') as csvfile:
    reader = csv.reader(csvfile)
    domains = [row[0].strip() for row in reader if row]

# Zapis do pliku CSV
with open(output_file, 'w', newline='', encoding='utf-8') as csvfile:
    writer = csv.writer(csvfile)
    writer.writerow(['domena', 'fingerprint'])  # nagłówek
    for domain in domains:
        fingerprint = get_tls_fingerprint(domain)
        writer.writerow([domain, fingerprint])
        print(f"{domain} -> {fingerprint}")
