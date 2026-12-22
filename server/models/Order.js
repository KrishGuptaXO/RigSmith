import cryto from "crypto";
import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
    {
        itemType: {
            type: String,
            enum: ["inventory", "build"],
            required: true,
        },

        inventoryId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Inventory",
            default: null,
        },

        buildId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Build",
            default: null,
        },

        name: {
            type: String,
            required: true,
            trim: true,
        },

        price: {
            type: Number,
            required: true,
            min: 0,
        },

        quantity: {
            type: Number,
            required: true,
            min: 1,
        },

        customizations: {
            type: String,
            default: "",
            trim: true,
        },

        components: {
            type: [
                new mongoose.Schema(
                    {
                        inventoryId: {
                            type: mongoose.Schema.Types.ObjectId,
                            ref: "Inventory",
                            required: true,
                        },
                        name: {type: String, default: "", trim: true},
                        quantity: {type: Number, required: true, min: 1},
                    },
                    {_id: false}
                ),
            ],
            default: undefined,
        },
    },
    {_id: false}
);

const OrderSchema = new mongoose.Schema(
    {
        orderNumber: {
            type: String,
            unique: true,
            required: true,
            immutable: true,
        },

        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        items: {
            type: [orderItemSchema],
            required: true,
            validate: {
                validator: (items) => items.length > 0,
                message: "An order must contain at least one item.",
            },
        },

        // Price breakdown. Orders placed before these existed do not have them.
        subtotal: { type: Number, min: 0 },
        
        gst: { type: Number, min: 0 },
        
        shippingFee: { type: Number, min: 0 },
        
        totalAmount: {
            type: Number,
            required: true,
            min: 0,
        },

        status: {
            type: String,
            enum: [
                "pending",
                "confirmed",
                "processing",
                "shipped",
                "delivered",
                "cancelled",
            ],
            default: "pending",
        },

        shippingAddress: {
            name: {
                type: String,
                required: true,
                trim: true,
            },

            phone: {
                type: String,
                required: true,
                trim: true,
            },

            addressLine: {
                type: String,
                required: true,
                trim: true,
            },

            city: {
                type: String,
                required: true,
                trim: true,
            },

            state: {
                type: String,
                required: true,
                trim: true,
            },

            postalCode: {
                type: String,
                required: true,
                trim: true,
            },
        },
    },
    {timestamps: true}
);
OrderSchema.pre("validate", function (next) {
    if (!this.orderNumber) {
        this.orderNumber = `RS-${cryto
            .randomBytes(4)
            .toString("hex")
            .toUpperCase()
        }`;
    }

    next();
});

const Order = mongoose.model("Order", OrderSchema);

export default Order;