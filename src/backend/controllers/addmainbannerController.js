
import AddMainBanner from '../models/addmainbannerModel.js';
import fs from 'fs';
import path from 'path';

export const addmainbanner = async (req, res) => {
    const {type, link } = req.body;
    try {
        
        if (!req.file) {
            return res.status(400).json({ success: false, message: "Image is required" });
        }
        
        const image = `/uploads/addmainbanner/${req.file.filename}`;
        
        const newBanner = new AddMainBanner({
            image: image,
            type: type,
            link: link
        });
        
        await newBanner.save();
        
        res.status(201).json({ 
            success: true, 
            message: "Main Banner added successfully", 
            banner: newBanner 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: error.message 
        });
    }
}

export const getAllMainBanners = async (req, res) => {
    try {
        const banners = await AddMainBanner.find().sort({ createdAt: -1 });
        res.status(200).json({ 
            success: true, 
            banners 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: error.message 
        });
    }
}

export const deleteMainBanner = async (req, res) => {
    try {
        const { id } = req.params;
        const banner = await AddMainBanner.findById(id);
        
        if (!banner) {
            return res.status(404).json({ 
                success: false, 
                message: "Banner not found" 
            });
        }
        
        // Delete image file from server
        if (banner.image) {
            const imagePath = path.join('public', banner.image);
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }
        
        await AddMainBanner.findByIdAndDelete(id);
        
        res.status(200).json({ 
            success: true, 
            message: "Banner deleted successfully" 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: error.message 
        });
    }
}
export const updateMainBannerStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const banner = await AddMainBanner.findById(id);
        
        if (!banner) {
            return res.status(404).json({ 
                success: false, 
                message: "Banner not found" 
            });
        }
        
        // Check if this is coming from form-data (has image) or JSON body
        let hasImage = false;
        let type = undefined;
        let link = undefined;
        
        // Check if request has file (multipart/form-data)
        if (req.file) {
            hasImage = true;
            // If it's form-data, extract type and link from req.body
            type = req.body.type || undefined;
            link = req.body.link || undefined;
        } else {
            // If it's JSON, extract from req.body
            type = req.body?.type;
            link = req.body?.link;
        }
        
        // If image is being updated
        if (hasImage) {
            // Delete old image if exists
            if (banner.image) {
                const oldImagePath = path.join('public', banner.image);
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            }
            
            // Update with new image
            banner.image = `/uploads/addmainbanner/${req.file.filename}`;
        }

        // Update type if provided (check if it exists and not empty)
        if (type !== undefined && type !== '') {
            banner.type = type;
        }
        
        // Update link if provided
        if (link !== undefined) {
            banner.link = link;
        }
        
        // Only toggle status if no image, type, or link is being updated
        if (!hasImage && type === undefined && link === undefined) {
            banner.status = !banner.status;
        }
        
        await banner.save();
        
        // Determine the success message
        let message = "Banner updated successfully";
        if (hasImage) {
            message = "Banner image updated successfully";
        } else if (type !== undefined || link !== undefined) {
            message = "Banner details updated successfully";
        } else {
            message = "Banner status updated successfully";
        }
        
        res.status(200).json({ 
            success: true, 
            message,
            banner 
        });
    } catch (error) {
        console.error('Error updating banner:', error);
        res.status(500).json({ 
            success: false, 
            message: error.message 
        });
    }
}