
import { body, param, query, validationResult } from 'express-validator';

export const createQuoteRules = [
    body('detail').isString().trim().notEmpty().withMessage('detail es requerido'),
    body('author').isString().trim().notEmpty().withMessage('author es requerido'),
    body('tags').optional().isArray().withMessage('tags debe ser una lista de cadenas')
];

export const updateQuoteRules = [
    param('id').isMongoId().withMessage('id inválido'),
    body('detail').optional().isString().trim(),
    body('author').optional().isString().trim(),
    body('tags').optional().isArray()
];

export const listQuoteRules = [
    query('author').optional().isString(),
    query('tag').optional().isString(),
    query('search').optional().isString(),
    query('page').optional().isInt({ min: 1 }).toInt(),
    query('limit').optional().isInt({ min: 1, max: 100 }).toInt()
];

export const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};
