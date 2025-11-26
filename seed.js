import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import Quote from './src/models/Quote.js';

dotenv.config();
const MONGO_URI = process.env.MONGO_URI;

async function run() {
    console.log('Start seed process');
    await mongoose.connect(MONGO_URI);
    await Quote.deleteMany({});
    await Quote.insertMany([
        { detail: 'La vida es bella', author: 'Anónimo', tags: ['motivación'] },
        { detail: 'El conocimiento es poder', author: 'Francis Bacon', tags: ['sabiduría', 'motivación'] },
        { detail: 'Saber es poder', author: 'Anónimo', tags: ['sabiduría'] },
        { detail: 'Haz lo que puedas, con lo que tengas, donde estés', author: 'Theodore Roosevelt', tags: ['motivación', 'acción'] },
        { detail: 'El éxito es la suma de pequeños esfuerzos repetidos día tras día', author: 'Robert Collier', tags: ['éxito', 'motivación'] },
        { detail: 'No cuentes los días, haz que los días cuenten', author: 'Muhammad Ali', tags: ['inspiración', 'motivación'] },
        { detail: 'La felicidad no es algo hecho. Proviene de tus propias acciones', author: 'Dalai Lama', tags: ['felicidad', 'vida'] },
        { detail: 'No es lo que miras lo que importa, es lo que ves', author: 'Henry David Thoreau', tags: ['perspectiva', 'sabiduría'] },
        { detail: 'El único modo de hacer un gran trabajo es amar lo que haces', author: 'Steve Jobs', tags: ['trabajo', 'inspiración'] },
        { detail: 'Aprende a estar tranquilo y seguirás adelante', author: 'Paramahansa Yogananda', tags: ['tranquilidad', 'motivación'] },
        { detail: 'El cambio es el resultado final de todo verdadero aprendizaje', author: 'Leo Buscaglia', tags: ['aprendizaje', 'cambio'] }
    ]);
    console.log('Seed completed');
    await mongoose.disconnect();
}

run().catch(err => {
    console.error('Error on seed process:', err);
    process.exit(1);
});
