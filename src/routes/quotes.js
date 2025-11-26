import express from 'express';

const router = express.Router();
import Quote from '../models/Quote.js';
import {createQuoteRules, updateQuoteRules, listQuoteRules, validate} from '../middlewares/validation.js';

// Get quotes (filters, searching and pagination)
router.get('/', listQuoteRules, validate, async (req,
                                                 res) => {
    try {
        console.log('Getting quotes');
        const {author, tag, detail, page = 1, limit = 10} = req.query;

        const filters = {};
        if (author) filters.author = new RegExp(author, 'i');
        if (tag) filters.tags = tag;
        if (detail) filters.detail = new RegExp(detail, 'i');

        const skip = (page - 1) * limit;

        const quotes = await Quote.find(filters)
            .skip(skip)
            .limit(limit)
            .sort({createdAt: -1});

        const total = await Quote.countDocuments(filters);

        res.json({
            total,
            page: page,
            limit: limit,
            data: quotes
        });
    } catch (error) {
        console.error('Error getting quotes', error);
        res.status(500).json({error: 'Error getting quotes'});
    }
});

// Create Quote
router.post('/', createQuoteRules, validate, async (req,
                                                    res) => {
    try {
        console.log('Getting quotes');
        const {detail, author, tags} = req.body;

        if (!detail || !author) {
            return res.status(400).json({error: 'detail and author required'});
        }

        const newQuote = await Quote.create({detail, author, tags});
        res.status(201).json(newQuote);
    } catch (error) {
        console.error('Error creating quote', error);
        res.status(500).json({error: 'Error al crear la cita'});
    }
});

// Update Quote
router.patch('/:id', updateQuoteRules, validate, async (req,
                                                        res) => {
    try {
        console.log('Updating quote...');
        const {id} = req.params;
        const updates = req.body;

        const updatedQuote = await Quote.findByIdAndUpdate(id, updates, {new: true});

        if (!updatedQuote) {
            console.error('Quote not found', id);
            return res.status(404).json({error: 'Cita no encontrada'});
        }

        res.json(updatedQuote);
    } catch (error) {
        console.error('Error updating quote', error);
        res.status(500).json({error: 'Error al actualizar la cita'});
    }
});

// Delete Quote
router.delete('/:id', updateQuoteRules, validate, async (req, res) => {
    try {
        console.log('Delete quote...');
        const {id} = req.params;

        const deletedQuote = await Quote.findByIdAndDelete(id);

        if (!deletedQuote) {
            console.error('Quote not found', id);
            return res.status(404).json({error: 'Cita no encontrada'});
        }

        res.json({message: 'Cita eliminada correctamente'});
    } catch (error) {
        console.error('Error deleting quote', error);
        res.status(500).json({error: 'Error al eliminar la cita'});
    }
});

export default router;
