import userModel from "../models/authModel.js";

/**
 * Merge guest cart items into the logged-in user's session.
 * The storefront keeps cart in localStorage; there is no server-side cart collection yet.
 * This endpoint exists so the client can call it after login without 404s.
 */
export const mergeCart = async (req, res) => {
  try {
    const { items } = req.body || {};
    const count = Array.isArray(items) ? items.length : 0;

    const user = await userModel.findById(req.user.id).select("_id number");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    return res.json({
      success: true,
      message: "Cart merge acknowledged",
      mergedCount: count,
    });
  } catch (error) {
    console.error("mergeCart:", error);
    res.status(500).json({ success: false, message: error.message || "Server Error" });
  }
};
