const StylePreference = require('../models/StylePreference');
const User = require('../models/User');

// Save or update user style preferences
exports.updateStylePreference = async (req, res) => {
  try {
    const { height, bodyType, skinColor, shoeSize, colorPreference, waistSize, shirtSize } = req.body;
    const userId = req.user.id;

    // Check if user already has style preferences
    let stylePreference = await StylePreference.findOne({ userId });
    
    if (stylePreference) {
      // Update existing preferences
      stylePreference = await StylePreference.findOneAndUpdate(
        { userId },
        { 
          height, 
          bodyType, 
          skinColor, 
          shoeSize, 
          colorPreference, 
          waistSize, 
          shirtSize,
          updatedAt: Date.now()
        },
        { new: true }
      );
    } else {
      // Create new preference record
      stylePreference = new StylePreference({
        userId,
        height, 
        bodyType, 
        skinColor, 
        shoeSize, 
        colorPreference, 
        waistSize, 
        shirtSize
      });
      
      await stylePreference.save();
      
      // Update user's reference to style preferences
      await User.findByIdAndUpdate(userId, { stylePreferences: stylePreference._id });
    }
    
    res.json(stylePreference);
  } catch (error) {
    console.error('Update style preference error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get user's style preferences
exports.getStylePreference = async (req, res) => {
  try {
    const stylePreference = await StylePreference.findOne({ userId: req.user.id });
    
    if (!stylePreference) {
      return res.status(404).json({ message: 'Style preferences not found' });
    }
    
    res.json(stylePreference);
  } catch (error) {
    console.error('Get style preference error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};
