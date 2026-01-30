import { Request, Response } from "express";
import User from "../models/User";

export const createProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const profileData = req.body;

    // Add avatar path if file was uploaded
    if (req.file) {
      const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;
      profileData.avatar = `${baseUrl}/uploads/${req.file.filename}`;
    }
    
    const user = await User.findByIdAndUpdate(
      userId,
      { $set: profileData },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(201).json(user);
  } catch (error) {
    console.error('Error creating profile:', error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const updateProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    let profileData: any = {};

    // Handle different content types
    if (req.headers['content-type']?.includes('multipart/form-data')) {
      // FormData handling
      profileData = { ...req.body };
      
      // Parse JSON strings from FormData
      ['skills', 'projects', 'experience', 'education', 'socialLinks'].forEach(field => {
        if (profileData[field] && typeof profileData[field] === 'string') {
          try {
            profileData[field] = JSON.parse(profileData[field]);
          } catch (e) {
            if (field === 'skills') {
              profileData[field] = profileData[field].split(',').map((s: string) => s.trim());
            } else {
              profileData[field] = field === 'socialLinks' ? {} : [];
            }
          }
        }
      });
    } else {
      // JSON handling
      profileData = req.body;
    }

    // Add avatar path if file was uploaded
    if (req.file) {
      const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;
      profileData.avatar = `${baseUrl}/uploads/${req.file.filename}`;
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { $set: profileData },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error: any) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const getPublicProfile = async (req: Request, res: Response) => {
  try {
    const { username } = req.params;
    const userId = (req as any).user?.id;
    
    const user = await User.findOne({ username }).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isOwner = userId && user._id.toString() === userId;
    res.json({ ...user.toObject(), isOwner: !!isOwner });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const getMyProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    
    const user = await User.findById(userId).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ ...user.toObject(), isOwner: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const checkOwnership = async (req: Request, res: Response) => {
  try {
    const { username } = req.params;
    const userId = (req as any).user?.id;
    
    if (!userId) {
      return res.json({ isOwner: false });
    }

    const user = await User.findOne({ username });
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isOwner = user._id.toString() === userId;
    res.json({ isOwner });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};