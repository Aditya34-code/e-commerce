export async function DELETE(request) {
    try {
        const body = await request.json();
        const res  = await fetch("http://localhost:5000/cart/remove", {
            method:  "DELETE",
            headers: { "Content-Type": "application/json" },
            body:    JSON.stringify(body),
        });
        const data = await res.json();
        return Response.json(data);
    } catch {
        return Response.json({ error: "Server error" }, { status: 500 });
    }
}