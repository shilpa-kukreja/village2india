import express from "express";
import orderModel from "../models/orderModel.js";
import { emailQueue } from '../config/queue.js';

const router = express.Router();

// Verify webhook signature middleware
const verifyWebhookSignature = (req, res, next) => {
  const signature = req.headers['x-shipmozo-signature'];
  const payload = JSON.stringify(req.body);
  
  // In production, verify HMAC signature
  if (process.env.NODE_ENV === 'production' && process.env.SHIPMOZO_WEBHOOK_SECRET) {
    const expectedSignature = crypto
      .createHmac('sha256', process.env.SHIPMOZO_WEBHOOK_SECRET)
      .update(payload)
      .digest('hex');
    
    if (signature !== expectedSignature) {
      return res.status(401).json({ success: false, message: "Invalid signature" });
    }
  }
  
  next();
};

router.post("/webhook/awb-update", verifyWebhookSignature, async (req, res) => {
  try {
    const { 
      order_id, 
      awb_number, 
      courier,
      tracking_url,
      estimated_delivery,
      status 
    } = req.body;
    
    console.log("📦 Shipmozo Webhook Received:", {
      order_id,
      awb_number,
      status,
      timestamp: new Date().toISOString()
    });

    if (!order_id || !awb_number) {
      return res.status(400).json({ 
        success: false, 
        message: "Missing required fields" 
      });
    }

    const updateData = {
      "shipmozo.awb": awb_number,
      "shipmozo.courier": courier || "Shipmozo",
      "shipmozo.trackingUrl": tracking_url,
      "shipmozo.estimatedDelivery": estimated_delivery,
      "shipmozo.lastUpdated": new Date(),
      shippingStatus: status || "SHIPPED"
    };

    const result = await orderModel.updateOne(
      { "shipmozo.orderId": order_id },
      updateData
    );

    if (result.modifiedCount === 0) {
      console.warn(`⚠️ Order not found for webhook: ${order_id}`);
      return res.status(404).json({ 
        success: false, 
        message: "Order not found" 
      });
    }

    // Get order for email notification
    const order = await orderModel.findOne({ "shipmozo.orderId": order_id });
    
    if (order) {
      // Queue shipping confirmation email
      await emailQueue.add('sendShippingConfirmation', {
        to: order.address.email,
        order: order.toObject(),
        trackingNumber: awb_number,
        courier: courier,
        estimatedDelivery: estimated_delivery,
        template: 'shipping_confirmation'
      });
    }

    console.log("✅ Webhook processed successfully:", order_id);
    
    res.json({ 
      success: true, 
      message: "Webhook processed",
      awb: awb_number 
    });
  } catch (err) {
    console.error("❌ Webhook processing error:", err);
    res.status(500).json({ 
      success: false, 
      message: "Webhook processing failed",
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
});

// Status update webhook
router.post("/webhook/status-update", verifyWebhookSignature, async (req, res) => {
  try {
    const { 
      order_id, 
      awb_number,
      status,
      scan_date,
      location,
      remarks 
    } = req.body;

    console.log("🔄 Status Update Webhook:", {
      order_id,
      awb_number,
      status,
      scan_date
    });

    if (!order_id || !status) {
      return res.status(400).json({ 
        success: false, 
        message: "Missing required fields" 
      });
    }

    const updateData = {
      shippingStatus: status,
      $push: {
        shipmentHistory: {
          status,
          date: scan_date || new Date(),
          location: location || "",
          remark: remarks || ""
        }
      },
      "shipmozo.lastUpdated": new Date()
    };

    const result = await orderModel.updateOne(
      { "shipmozo.orderId": order_id },
      updateData
    );

    if (result.modifiedCount > 0) {
      // Get updated order for notification
      const order = await orderModel.findOne({ "shipmozo.orderId": order_id });
      
      if (order && ['DELIVERED', 'OUT_FOR_DELIVERY', 'FAILED_DELIVERY'].includes(status)) {
        await emailQueue.add('sendShippingUpdate', {
          to: order.address.email,
          order: order.toObject(),
          status: status,
          template: 'shipping_update'
        });
      }
    }

    res.json({ success: true, message: "Status updated" });
  } catch (err) {
    console.error("❌ Status webhook error:", err);
    res.status(500).json({ success: false, message: "Status update failed" });
  }
});

export default router;