const mongoose = require('mongoose');

const diaryEntrySchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true
        },
        encryptedPayload: {
            type: String,
            required: true
        },
        iv: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('DiaryEntry', diaryEntrySchema);