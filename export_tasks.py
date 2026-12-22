import csv
import psycopg2

conn = psycopg2.connect(
    host="localhost",
    port=5432,
    dbname="task_db",
    user="postgres",
    password="123456",
)
cur = conn.cursor()
cur.execute("SELECT id, title, description, status, created_at FROM tasks ORDER BY id")
rows = cur.fetchall()

with open("tasks.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["id", "title", "description", "status", "created_at"])
    writer.writerows(rows)

print(f"Экспортировано {len(rows)} задач в tasks.csv")

cur.close()
conn.close()