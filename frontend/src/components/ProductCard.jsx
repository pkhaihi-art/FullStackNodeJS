export default function ProductCard({ p }) {
    return (
        <div style={{
            border: "1px solid #eee", borderRadius: 12, padding: 12,
            display: "flex", flexDirection: "column", gap: 6
        }}>
            <div style={{ fontWeight: 600 }}>{p.title}</div>
            <div style={{ color: "#666", fontSize: 14 }}>{p.description}</div>
            <div style={{ marginTop: 6 }}>
                <b>{Number(p.price).toLocaleString()} ₫</b> · {p.category || "—"} · Tồn: {p.stock ?? 0}
            </div>
        </div>
    );
}
