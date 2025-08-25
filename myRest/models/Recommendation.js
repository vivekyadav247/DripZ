const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  userQuery: {
    type: String,
    required: true
  },
  recommendations: {
    top: String,
    pants: String,
    footwear: String,
    accessories: String
  },
  products: [{
    name: String,
    price: String,
    rating: Number,
    likes: Number,
    desc: String,
    img: String,
    link: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Recommendation = mongoose.model('Recommendation', recommendationSchema);
module.exports = Recommendation;
