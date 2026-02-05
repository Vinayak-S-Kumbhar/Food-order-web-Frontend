export async function addToCart(userId, foodItemId, quantity) {
    const response = await fetch("http://localhost:8080/cart/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userId: userId,
            foodItemId: foodItemId,
            quantity: quantity
        })
        
    });
    window.dispatchEvent(new Event("cartUpdated"));

    if (!response.ok) {
        const errorText = await response.json();
        throw new Error(errorText.message || "Failed to add to cart");
    }

    return await response.json();
}


export async function getUserCart(userId) {
    const response = await fetch(`http://localhost:8080/cart/${userId}`);

    if (!response.ok) {
        throw new Error("Failed to load cart");
    }

    return await response.json();
}
