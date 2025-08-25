const mongoose = require('mongoose');

const stylePreferenceSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  height: {
    type: String,
    trim: true
  },
  bodyType: {
    type: String,
    enum: ['Slim', 'Athletic', 'Average', 'Curvy', 'Plus Size']
  },
  skinColor: {
    type: String,
    enum: ['Fair', 'Medium', 'Olive', 'Brown', 'Dark']
  },
  shoeSize: {
    type: String
  },
  colorPreference: {
    type: [String]
  },
  waistSize: {
    type: String
  },
  shirtSize: {
    type: String,
    enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL']
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

const StylePreference = mongoose.model('StylePreference', stylePreferenceSchema);
module.exports = StylePreference;
