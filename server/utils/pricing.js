// Single source of truth for what an order costs. The client only previews this.
export const GST_RATE = 0.18;
export const SHIPPING_FEE = 999;
export const FREE_SHIPPING_ABOVE = 100000;

export const calculateTotals = (subtotal) => {
    const gst = Math.round(subtotal * GST_RATE);
    const shippingFee = subtotal > FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;

    return { subtotal, gst, shippingFee, totalAmount: subtotal + gst + shippingFee };
};