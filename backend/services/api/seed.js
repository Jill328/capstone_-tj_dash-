import 'dotenv/config';
import { q } from './src/db.js';
import { faker } from '@faker-js/faker';



async function seed() {
    try {
        await q(
            `INSERT INTO stores (name, address_line1, city, state, delivery_radius_mi)
             VALUES ($1, $2, $3, $4, $5)
             ON CONFLICT DO NOTHING`,
             ['TJ DASH', '1010 Veterans', 'New Orleans', 'LA', 10]
        );

    const store = await q('SELECT id FROM stores ORDER BY id LIMIT 1');
    if (!store.length) throw new Error('No store found. Seed a store first.');
    const storeId = store[0].id;

const categories = [
    'Fruit',
    'Vegetables',
    'Meat/Fish',
    'Dairy',
    'Frozen Food',
    'Pantry Items',
    'Beverages'
];        

//products
    for (const category of categories) {
     for (let i = 0; i < 5; i++) {
        const name= faker.commerce.productName();
        const description = faker.commerce.productDescription();
        const priceCents = Math.floor(Number(faker.commerce.price({ min: 1, max: 25 })) * 100);
        const imageUrl = faker.image.urlPicsumPhotos();

    const sku = `TJ-${category.replace(/[^A-Z]/gi, '').toUpperCase().slice(0,3)}-${faker.string.alphanumeric(6).toUpperCase()}`;

        
        await q(
            `INSERT INTO products (id, store_id, name, category, base_price_cents, description, image_url, is_active)
             VALUES ($1, $2, $3, $4, $5, $6, $7, true) 
             ON CONFLICT DO NOTHING`,
             [sku, storeId, name, category, priceCents, description, imageUrl]
        );
      }
    }
    
    console.log('Seeding completed!');
 } catch (err) {
    console.error('seeding failed:', err);
 }
}

seed();
