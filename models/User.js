const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  id: Number,
  name: String,
  username: String,
  email: String,
  phone: String,
  address: {
    street: String,
    city: String,
    zipcode: String
  }
});

module.exports = mongoose.model('User', userSchema);
