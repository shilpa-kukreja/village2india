import axios from "axios";
import orderModel from "../models/orderModel.js";


// export const pushOrderToShipmozo = async (req, res) => {
//   try {
//     const { orderId } = req.params;

//     // 1️⃣ Fetch order from DB
//     const order = await orderModel.findOne({ orderid: orderId });
//     if (!order) {
//       return res.status(404).json({ message: "Order not found" });
//     }

//     // 2️⃣ Map DB items → Shipmozo product_detail
//     const product_detail = order.items.map(item => ({
//       name: item.name,
//       sku_number: item.productId.toString(),
//       quantity: item.quantity,
//       discount: "",
//       hsn: "",
//       unit_price: item.price,
//       product_category: "Other"
//     }));

//     // 3️⃣ Prepare Shipmozo payload
//     const payload = {
//       order_id: order.orderid,
//       order_date: new Date(order.createdAt).toISOString().split("T")[0],
//       order_type: "ESSENTIALS",

//       consignee_name: order.address.fullName,
//       consignee_phone: Number(order.address.phone),
//       consignee_alternate_phone: "",
//       consignee_email: order.address.email,

//       consignee_address_line_one: order.address.address1,
//       consignee_address_line_two: order.address.address2 || "",
//       consignee_pin_code: Number(order.address.postalCode),
//       consignee_city: order.address.city,
//       consignee_state: order.address.state,

//       product_detail,

//       payment_type: order.payment ? "PREPAID" : "COD",
//       cod_amount: order.payment ? "" : order.amount,

//       weight: 500,     // grams (adjust if needed)
//       length: 10,
//       width: 10,
//       height: 10,

//       warehouse_id: process.env.SHIPMOZO_WAREHOUSE_ID,
//       gst_ewaybill_number: "",
//       gstin_number: ""
//     };

//     // 4️⃣ Call Shipmozo API
//     const response = await axios.post(
//       "https://shipping-api.com/app/api/v1/push-order",
//       payload,
//       {
//         headers: {
//           "Content-Type": "application/json",
//           "public-key": process.env.SHIPMOZO_PUBLIC_KEY,
//           "private-key": process.env.SHIPMOZO_PRIVATE_KEY
//         }
//       }
//     );

//     console.log("Shipmozo Response:", response.data);

//     // 5️⃣ Return response
//     return res.json(response.data);

//   } catch (error) {
//     console.error(error.response?.data || error.message);
//     return res.status(500).json({
//       message: "Shipmozo order push failed",
//       error: error.response?.data || error.message
//     });
//   }
// };



// export const pushOrderToShipmozo = async (req, res) => {
//   try {
//     const { orderId } = req.params;

//     const order = await orderModel.findOne({ orderid: orderId });
//     if (!order) {
//       return res.status(404).json({ message: "Order not found" });
//     }

//     const product_detail = order.items.map(item => ({
//       name: item.name,
//       sku_number: item.productId.toString(),
//       quantity: item.quantity,
//       discount: "",
//       hsn: "",
//       unit_price: item.price,
//       product_category: "Other"
//     }));

//     const payload = {
//       order_id: order.orderid,
//       order_date: new Date(order.createdAt).toISOString().split("T")[0],
//       order_type: "ESSENTIALS",

//       consignee_name: order.address.fullName,
//       consignee_phone: Number(order.address.phone),
//       consignee_alternate_phone: "", // MUST be empty or different
//       consignee_email: order.address.email,

//       consignee_address_line_one: order.address.address1,
//       consignee_address_line_two: order.address.address2 || "",
//       consignee_pin_code: Number(order.address.postalCode),
//       consignee_city: order.address.city,
//       consignee_state: order.address.state,

//       product_detail,

//       payment_type: order.payment ? "PREPAID" : "COD",
//       cod_amount: order.payment ? "" : order.amount,

//       weight: 500,
//       length: 10,
//       width: 10,
//       height: 10,

//       warehouse_id: process.env.SHIPMOZO_WAREHOUSE_ID
//     };

//     const response = await axios.post(
//       "https://shipping-api.com/app/api/v1/push-order",
//       payload,
//       {
//         headers: {
//           "Content-Type": "application/json",
//           "public-key": process.env.SHIPMOZO_PUBLIC_KEY,
//           "private-key": process.env.SHIPMOZO_PRIVATE_KEY
//         }
//       }
//     );

//     // ✅ SAVE SHIPMOZO DATA
//     if (response.data.result === "1") {
//       await orderModel.updateOne(
//         { orderid: orderId },
//         {
//           shipmozo: {
//             orderId: response.data.data.order_id,
//             referenceId: response.data.data.refrence_id
//           }
//         }
//       );
//     }

//     return res.json({
//       success: true,
//       shipmozo: response.data.data
//     });

//   } catch (error) {
//     console.error(error.response?.data || error.message);
//     res.status(500).json({ message: "Shipmozo push failed" });
//   }
// };



// export const trackShipmozoOrder = async (req, res) => {
//   try {
//     const { orderId } = req.params;

//     // 1️⃣ Find order in DB
//     const order = await orderModel.findOne({ orderid: orderId });

//     if (!order || !order.shipmozo?.referenceId) {
//       return res.status(404).json({
//         success: false,
//         message: "Shipmozo reference ID not found"
//       });
//     }

//     // 2️⃣ Call Shipmozo Tracking API (CORRECT PARAM)
//     const response = await axios.post(
//       "https://shipping-api.com/app/api/v1/track-order",
//       {
//         reference_id: order.shipmozo.referenceId
//       },
//       {
//         headers: {
//           "Content-Type": "application/json",
//           "public-key": process.env.SHIPMOZO_PUBLIC_KEY,
//           "private-key": process.env.SHIPMOZO_PRIVATE_KEY
//         }
//       }
//     );

//     const trackingData = response.data;

//     // 3️⃣ Update DB
//     await orderModel.updateOne(
//       { orderid: orderId },
//       {
//         shipmentStatus:
//           trackingData?.data?.current_status || "PENDING",
//         shipmentHistory:
//           trackingData?.data?.tracking || []
//       }
//     );

//     // 4️⃣ Response
//     res.json({
//       success: true,
//       tracking: trackingData.data
//     });

//   } catch (error) {
//     console.error("Shipmozo Tracking Error:",
//       error?.response?.data || error.message
//     );

//     res.status(500).json({
//       success: false,
//       message: "Failed to fetch tracking status"
//     });
//   }
// };

// export const trackShipmozoOrder = async (req, res) => {
//   try {
//     const { orderId } = req.params;

//     const order = await orderModel.findOne({ orderid: orderId });

//     if (!order?.shipmozo?.orderId) {
//       return res.status(404).json({
//         success: false,
//         message: "Shipmozo order ID not found"
//       });
//     }

//     const response = await axios.post(
//       "https://shipping-api.com/app/api/v1/track-order",
//       {
//         order_id: order.shipmozo.orderId   // ✅ IMPORTANT
//       },
//       {
//         headers: {
//           "Content-Type": "application/json",
//           "public-key": process.env.SHIPMOZO_PUBLIC_KEY.trim(),
//           "private-key": process.env.SHIPMOZO_PRIVATE_KEY.trim()
//         }
//       }
//     );

//     const data = response.data;

//     await orderModel.updateOne(
//       { orderid: orderId },
//       {
//         shipmentStatus: data?.data?.current_status || "PENDING",
//         shipmentHistory: data?.data?.tracking || []
//       }
//     );

//     res.json({
//       success: true,
//       tracking: data.data
//     });

//   } catch (error) {
//     console.error("🚨 Shipmozo Tracking Error:",
//       error.response?.data || error.message
//     );

//     res.status(500).json({
//       success: false,
//       message: error.response?.data?.message || "Tracking failed"
//     });
//   }
// };






// const IS_DEV = process.env.NEXT_PUBLIC_ENV === "DEV";

// // DEV MOCK DATA
// const DEV_MOCK_TRACKING = {
//   order_id: "DEV12345",
//   reference_id: "DEV12345",
//   awb_number: "DEVAWB123",
//   courier: "Mock Courier",
//   current_status: "IN_TRANSIT",
//   scan_detail: [
//     { status: "ORDERED", date: "2026-01-17 09:12" },
//     { status: "PROCESSED", date: "2026-01-17 10:00" },
//     { status: "PICKED_UP", date: "2026-01-17 12:00" }
//   ]
// };

// /* =========================
//    PUSH ORDER TO SHIPMOZO
// ========================= */
// export const pushOrderToShipmozo = async (req, res) => {
//   try {
//     const { orderId } = req.params;
//     const order = await orderModel.findOne({ orderid: orderId });

//     if (!order) return res.status(404).json({ message: "Order not found" });

//     const product_detail = order.items.map(item => ({
//       name: item.name,
//       sku_number: item.productId.toString(),
//       quantity: item.quantity,
//       discount: "",
//       hsn: "",
//       unit_price: item.price,
//       product_category: "Other"
//     }));

//     const payload = {
//       order_id: order.orderid,
//       order_date: new Date(order.createdAt).toISOString().split("T")[0],
//       order_type: "ESSENTIALS",
//       consignee_name: order.address.fullName,
//       consignee_phone: Number(order.address.phone),
//       consignee_alternate_phone: "",
//       consignee_email: order.address.email,
//       consignee_address_line_one: order.address.address1,
//       consignee_address_line_two: order.address.address2 || "",
//       consignee_pin_code: Number(order.address.postalCode),
//       consignee_city: order.address.city,
//       consignee_state: order.address.state,
//       product_detail,
//       payment_type: order.payment ? "PREPAID" : "COD",
//       cod_amount: order.payment ? "" : order.amount,
//       weight: 500,
//       length: 10,
//       width: 10,
//       height: 10,
//       warehouse_id: process.env.SHIPMOZO_WAREHOUSE_ID
//     };

//     // DEV Mode → Skip real API
//     if (IS_DEV) {
//       console.log("⚡ DEV Mode → Mock Shipmozo push", payload);
//       await orderModel.updateOne(
//         { orderid: orderId },
//         { shipmozo: { orderId: "DEV12345", referenceId: orderId } }
//       );
//       return res.json({ success: true, shipmozo: DEV_MOCK_TRACKING });
//     }

//     const response = await axios.post(
//       "https://shipping-api.com/app/api/v1/push-order",
//       payload,
//       {
//         headers: {
//           "Content-Type": "application/json",
//           "public-key": process.env.SHIPMOZO_PUBLIC_KEY.trim(),
//           "private-key": process.env.SHIPMOZO_PRIVATE_KEY.trim()
//         }
//       }
//     );

//     if (response.data.result === "1") {
//       await orderModel.updateOne(
//         { orderid: orderId },
//         {
//           shipmozo: {
//             orderId: response.data.data.order_id,
//             referenceId: response.data.data.refrence_id
//           }
//         }
//       );
//     }

//     res.json({ success: true, shipmozo: response.data.data });
//   } catch (err) {
//     console.error("❌ Shipmozo push error:", err.response?.data || err.message);
//     res.status(500).json({ success: false, message: "Shipmozo push failed" });
//   }
// };

// /* =========================
//    TRACK ORDER
// ========================= */
// export const trackShipmozoOrder = async (req, res) => {
//   try {
//     const { orderId } = req.params;

//     // DEV Mode → return mock tracking without DB
//     if (IS_DEV) {
//       console.log("⚡ DEV Mode → Returning mock tracking for", orderId);
//       return res.json({
//         success: true,
//         tracking: {
//           order_id: orderId,
//           reference_id: orderId,
//           awb_number: "DEVAWB123",
//           courier: "Mock Courier",
//           current_status: "IN_TRANSIT",
//           scan_detail: [
//             { status: "ORDERED", date: "2026-01-17 09:12" },
//             { status: "PROCESSED", date: "2026-01-17 10:00" },
//             { status: "PICKED_UP", date: "2026-01-17 12:00" }
//           ]
//         }
//       });
//     }

//     // PROD → normal behavior
//     const order = await orderModel.findOne({ orderid: orderId });
//     if (!order?.shipmozo?.orderId) {
//       return res.status(404).json({
//         success: false,
//         message: "Shipmozo order ID not found"
//       });
//     }

//     const response = await axios.get(
//       "https://shipping-api.com/app/api/v1/track-order",
//       {
//         params: { awb_number: order.shipmozo.awb },
//         headers: {
//           "public-key": process.env.SHIPMOZO_PUBLIC_KEY.trim(),
//           "private-key": process.env.SHIPMOZO_PRIVATE_KEY.trim()
//         }
//       }
//     );

//     const data = response.data;

//     await orderModel.updateOne(
//       { orderid: orderId },
//       {
//         shipmentStatus: data?.data?.current_status || "PENDING",
//         shipmentHistory: data?.data?.scan_detail || []
//       }
//     );

//     res.json({ success: true, tracking: data.data });
//   } catch (err) {
//     console.error("🚨 Shipmozo tracking error:", err.response?.data || err.message);
//     res.status(500).json({ success: false, message: "Tracking failed" });
//   }
// };



const IS_DEV = process.env.NEXT_PUBLIC_ENV === "DEV";


// Enhanced mock data with realistic scenarios
const DEV_MOCK_TRACKING = {
  order_id: "DEV12345",
  reference_id: "DEV12345",
  awb_number: "DEVAWB" + Math.floor(Math.random() * 1000000),
  courier: ["Delhivery", "DTDC", "Blue Dart", "Ecom Express"][Math.floor(Math.random() * 4)],
  current_status: "IN_TRANSIT",
  estimated_delivery: "2026-01-20",
  scan_detail: [
    { 
      status: "ORDERED", 
      date: "2026-01-17 09:12",
      location: "Mumbai Warehouse",
      remark: "Order received"
    },
    { 
      status: "PROCESSED", 
      date: "2026-01-17 10:00",
      location: "Mumbai Warehouse",
      remark: "Order processed for shipping"
    },
    { 
      status: "PICKED_UP", 
      date: "2026-01-17 12:00",
      location: "Mumbai",
      remark: "Picked up by courier partner"
    },
    { 
      status: "IN_TRANSIT", 
      date: "2026-01-17 18:30",
      location: "Pune Hub",
      remark: "In transit to destination"
    }
  ]
};

// Cache for tracking responses to reduce API calls
const trackingCache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

/* =========================
   PUSH ORDER TO SHIPMOZO
========================= */
export const pushOrderToShipmozo = async (req, res) => {
  try {
    const { orderId } = req.params;
    
    // Input validation
    if (!orderId || orderId.trim() === '') {
      return res.status(400).json({ 
        success: false, 
        message: "Order ID is required" 
      });
    }

    const order = await orderModel.findOne({ orderid: orderId });

    if (!order) {
      return res.status(404).json({ 
        success: false, 
        message: "Order not found",
        code: "ORDER_NOT_FOUND"
      });
    }

    // Check if already pushed to Shipmozo
    if (order.shipmozo?.orderId && !IS_DEV) {
      return res.status(400).json({
        success: false,
        message: "Order already pushed to shipping service",
        code: "ALREADY_PUSHED"
      });
    }

    const product_detail = order.items.map(item => ({
      name: item.name,
      sku_number: item.productId.toString(),
      quantity: item.quantity,
      discount: "",
      hsn: "",
      unit_price: item.price,
      product_category: "Other",
      weight: item.weight || 0.5,
      dimensions: item.dimensions || "10x10x10"
    }));

    const payload = {
      order_id: order.orderid,
      order_date: new Date(order.createdAt).toISOString().split("T")[0],
      order_type: "ESSENTIALS",
      consignee_name: order.address.fullName,
      consignee_phone: Number(order.address.phone),
      consignee_alternate_phone: "",
      consignee_email: order.address.email,
      consignee_address_line_one: order.address.address1,
      consignee_address_line_two: order.address.address2 || "",
      consignee_pin_code: Number(order.address.postalCode),
      consignee_city: order.address.city,
      consignee_state: order.address.state,
      product_detail,
      payment_type: order.payment ? "PREPAID" : "COD",
      cod_amount: order.payment ? "" : order.amount,
      weight: order.totalWeight || 500,
      length: 10,
      width: 10,
      height: 10,
      warehouse_id: process.env.SHIPMOZO_WAREHOUSE_ID,
      pickup_address: process.env.WAREHOUSE_PICKUP_ADDRESS || "",
      pickup_pincode: process.env.WAREHOUSE_PICKUP_PINCODE || "",
      pickup_city: process.env.WAREHOUSE_PICKUP_CITY || "",
      pickup_state: process.env.WAREHOUSE_PICKUP_STATE || "",
      is_returnable: true,
      return_window_days: 7
    };

    // DEV Mode → Skip real API
    if (IS_DEV) {
      console.log("⚡ DEV Mode → Mock Shipmozo push", { orderId: payload.order_id });
      
      const mockResponse = {
        result: "1",
        data: {
          order_id: "DEV" + Date.now(),
          refrence_id: order.orderid,
          awb_number: "DEV" + Math.random().toString(36).substr(2, 9).toUpperCase(),
          message: "Order successfully pushed to shipping",
          estimated_delivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        }
      };

      await orderModel.updateOne(
        { orderid: orderId },
        { 
          shipmozo: { 
            orderId: mockResponse.data.order_id, 
            referenceId: order.orderid,
            awb: mockResponse.data.awb_number,
            pushedAt: new Date(),
            estimatedDelivery: mockResponse.data.estimated_delivery
          },
          shippingStatus: "PROCESSING"
        }
      );
      
      return res.json({ 
        success: true, 
        message: "Order pushed successfully (DEV MODE)",
        data: mockResponse.data 
      });
    }

    // PRODUCTION: Make actual API call
    const response = await axios.post(
      `${process.env.SHIPMOZO_BASE_URL || "https://shipping-api.com"}/app/api/v1/push-order`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
          "public-key": process.env.SHIPMOZO_PUBLIC_KEY.trim(),
          "private-key": process.env.SHIPMOZO_PRIVATE_KEY.trim(),
          "x-api-version": "1.0"
        },
        timeout: 30000 // 30 second timeout
      }
    );

    if (response.data.result === "1") {
      await orderModel.updateOne(
        { orderid: orderId },
        {
          shipmozo: {
            orderId: response.data.data.order_id,
            referenceId: response.data.data.refrence_id,
            awb: response.data.data.awb_number,
            pushedAt: new Date(),
            estimatedDelivery: response.data.data.estimated_delivery,
            courierName: response.data.data.courier_name
          },
          shippingStatus: "PROCESSING"
        }
      );
      
      // Clear tracking cache for this order
      trackingCache.delete(orderId);
    }

    res.json({ 
      success: true, 
      message: "Order pushed successfully",
      data: response.data.data 
    });
  } catch (err) {
    console.error("❌ Shipmozo push error:", {
      message: err.message,
      response: err.response?.data,
      orderId: req.params.orderId
    });
    
    const statusCode = err.response?.status || 500;
    const errorMessage = err.response?.data?.message || "Shipmozo push failed";
    
    res.status(statusCode).json({ 
      success: false, 
      message: errorMessage,
      code: err.response?.data?.code || "SHIPMOZO_PUSH_ERROR",
      details: IS_DEV ? err.message : undefined
    });
  }
};

/* =========================
   TRACK ORDER
========================= */
export const trackShipmozoOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { forceRefresh = false } = req.query;

    // Input validation
    if (!orderId || orderId.trim() === '') {
      return res.status(400).json({ 
        success: false, 
        message: "Order ID is required",
        code: "INVALID_ORDER_ID"
      });
    }

    // Check cache first (unless force refresh)
    const cacheKey = `track_${orderId}`;
    const cachedData = trackingCache.get(cacheKey);
    
    if (!forceRefresh && cachedData && (Date.now() - cachedData.timestamp < CACHE_TTL)) {
      console.log(`⚡ Returning cached tracking data for ${orderId}`);
      return res.json({
        success: true,
        tracking: cachedData.data,
        cached: true,
        timestamp: cachedData.timestamp
      });
    }

    // DEV Mode → return mock tracking
    if (IS_DEV) {
      console.log("⚡ DEV Mode → Returning mock tracking for", orderId);
      
      // Fetch order to simulate realistic data
      const order = await orderModel.findOne({ orderid: orderId });
      let mockData = { ...DEV_MOCK_TRACKING };
      
      if (order) {
        mockData.order_id = order.orderid;
        mockData.reference_id = order.orderid;
        
        // Simulate different statuses based on order age
        const orderAge = Date.now() - new Date(order.createdAt).getTime();
        const daysOld = orderAge / (1000 * 60 * 60 * 24);
        
        if (daysOld > 5) {
          mockData.current_status = "DELIVERED";
          mockData.scan_detail.push({
            status: "DELIVERED",
            date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().replace('T', ' ').substr(0, 16),
            location: `${order.address.city}, ${order.address.state}`,
            remark: "Delivered successfully"
          });
        } else if (daysOld > 3) {
          mockData.current_status = "OUT_FOR_DELIVERY";
          mockData.scan_detail.push({
            status: "OUT_FOR_DELIVERY",
            date: new Date().toISOString().replace('T', ' ').substr(0, 16),
            location: `${order.address.city} Local Hub`,
            remark: "Out for delivery"
          });
        }
      }

      // Cache the mock response
      trackingCache.set(cacheKey, {
        data: mockData,
        timestamp: Date.now()
      });

      return res.json({
        success: true,
        tracking: mockData,
        devMode: true
      });
    }

    // PRODUCTION: Fetch from database first
    const order = await orderModel.findOne({ orderid: orderId });
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
        code: "ORDER_NOT_FOUND"
      });
    }

    if (!order.shipmozo?.awb) {
      return res.status(400).json({
        success: false,
        message: "Shipping not initiated for this order",
        code: "SHIPPING_NOT_INITIATED",
        suggestion: "Contact support or try again later"
      });
    }

    // Call Shipmozo API
    const response = await axios.get(
      `${process.env.SHIPMOZO_BASE_URL || "https://shipping-api.com"}/app/api/v1/track-order`,
      {
        params: { 
          awb_number: order.shipmozo.awb,
          order_id: order.shipmozo.orderId 
        },
        headers: {
          "public-key": process.env.SHIPMOZO_PUBLIC_KEY.trim(),
          "private-key": process.env.SHIPMOZO_PRIVATE_KEY.trim(),
          "x-api-version": "1.0"
        },
        timeout: 15000 // 15 second timeout
      }
    );

    const data = response.data;

    // Update order with latest tracking info
    const updateFields = {
      shipmentStatus: data?.data?.current_status || "PENDING",
      shipmentHistory: data?.data?.scan_detail || [],
      "shipmozo.lastTracked": new Date(),
      "shipmozo.courier": data?.data?.courier || order.shipmozo.courierName,
      "shipmozo.estimatedDelivery": data?.data?.estimated_delivery || order.shipmozo.estimatedDelivery
    };

    await orderModel.updateOne(
      { orderid: orderId },
      updateFields
    );

    // Cache the response
    trackingCache.set(cacheKey, {
      data: data.data,
      timestamp: Date.now()
    });

    res.json({ 
      success: true, 
      tracking: data.data,
      orderInfo: {
        orderId: order.orderid,
        amount: order.amount,
        paymentMethod: order.paymentMethod,
        itemsCount: order.items.length
      },
      cached: false
    });
  } catch (err) {
    console.error("🚨 Shipmozo tracking error:", {
      message: err.message,
      response: err.response?.data,
      orderId: req.params.orderId
    });

    // Fallback to cached data if available
    const cacheKey = `track_${req.params.orderId}`;
    const cachedData = trackingCache.get(cacheKey);
    
    if (cachedData) {
      console.log("⚠️ Using cached data due to API error");
      return res.json({
        success: true,
        tracking: cachedData.data,
        cached: true,
        warning: "Real-time data unavailable, showing cached information",
        timestamp: cachedData.timestamp
      });
    }

    const statusCode = err.response?.status || 500;
    const errorMessage = err.response?.data?.message || "Tracking service temporarily unavailable";
    
    res.status(statusCode).json({ 
      success: false, 
      message: errorMessage,
      code: err.response?.data?.code || "TRACKING_ERROR",
      suggestion: "Please try again in a few minutes"
    });
  }
};

/* =========================
   GET MULTIPLE ORDERS TRACKING
========================= */
export const trackMultipleOrders = async (req, res) => {
  try {
    const { orderIds } = req.body;
    
    if (!Array.isArray(orderIds) || orderIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order IDs array is required",
        code: "INVALID_INPUT"
      });
    }

    if (orderIds.length > 20) {
      return res.status(400).json({
        success: false,
        message: "Maximum 20 orders per request",
        code: "TOO_MANY_ORDERS"
      });
    }

    const trackingResults = [];
    
    for (const orderId of orderIds) {
      try {
        // Use existing tracking function for each order
        const mockReq = { params: { orderId }, query: {} };
        const mockRes = {
          json: (data) => ({ orderId, data }),
          status: () => mockRes
        };
        
        // In production, you'd call the internal function or batch API
        if (IS_DEV) {
          trackingResults.push({
            orderId,
            success: true,
            tracking: { ...DEV_MOCK_TRACKING, order_id: orderId }
          });
        } else {
          const order = await orderModel.findOne({ orderid: orderId });
          if (order?.shipmozo?.awb) {
            // Simulate batch tracking - in real implementation, use Shipmozo batch API
            trackingResults.push({
              orderId,
              success: true,
              tracking: {
                order_id: order.orderid,
                awb_number: order.shipmozo.awb,
                current_status: order.shipmentStatus || "PROCESSING",
                courier: order.shipmozo.courier || "Unknown"
              }
            });
          }
        }
      } catch (error) {
        trackingResults.push({
          orderId,
          success: false,
          error: error.message
        });
      }
    }

    res.json({
      success: true,
      results: trackingResults,
      count: trackingResults.length
    });
  } catch (err) {
    console.error("🚨 Multiple orders tracking error:", err);
    res.status(500).json({
      success: false,
      message: "Batch tracking failed",
      code: "BATCH_TRACKING_ERROR"
    });
  }
};