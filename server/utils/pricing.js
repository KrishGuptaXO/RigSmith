// Single source of truth for what an order costs. The client only previews this.
export const GST_RATE = 0.18;
export const SHIPPING_FEE = 999;
export const FREE_SHIPPING_ABOVE = 100000;

export const PICKUP_ADDRESS = {
    name: "Pickup",
    phone: "N/A",
    addressLine: "Customer Pickup",
    city: "RigSmith Facility",
    state: "N/A",
    postalCode: "N/A",
};
export const calculateTotals = (subtotal, isPickup = false) => {
    const gst = Math.round(subtotal * GST_RATE);
        const shippingFee = isPickup || subtotal > FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;

    return { subtotal, gst, shippingFee, totalAmount: subtotal + gst + shippingFee };
};