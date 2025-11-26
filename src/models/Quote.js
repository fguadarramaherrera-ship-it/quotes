import mongoose from 'mongoose';

const quoteSchema = new mongoose.Schema({
    detail: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    createdAt: { type: Date, default: Date.now },
    tags: { type: [String], default: [] }
});

// Indices
quoteSchema.index({ author: 1 });
quoteSchema.index({ tags: 1 });
quoteSchema.index({ detail: 'text' });

export default mongoose.model('Quote', quoteSchema);

