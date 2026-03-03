const mongoose = require('mongoose');

const messageSchema = mongoose.Schema({
    timestamp: { type: Date, default: Date.now },
    from_id: { type: String, required: true },
    to_id: { type: String, required: true },
    message: { type: String, required: true }
});

const Message = mongoose.model('Message', messageSchema);

module.exports = Message;
