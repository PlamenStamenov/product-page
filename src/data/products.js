// Sample catalogue. Prices are whole cents, which avoids rounding errors in totals.
const SHOE_SIZES = ['38', '39', '40', '41', '42', '43'];
const ONE_SIZE = ['One size'];

export const products = [
    { id: 'chain-flap-bag', name: 'Chain flap bag', category: 'Bags', color: 'Black', price: 8900, salePrice: 7100, rating: 4.6, reviews: 128, sizes: ONE_SIZE, image: 'black-bags.jpg', description: 'A structured black bag with a chunky silver-tone chain. Fits a phone, keys and a card holder.' },
    { id: 'court-high-tops', name: 'Court high-tops', category: 'Shoes', color: 'Blue', price: 5400, rating: 4.4, reviews: 212, sizes: SHOE_SIZES, image: 'blue-shoes.jpg', description: 'Bright blue canvas high-tops with white laces and a rubber toe cap.' },
    { id: 'everyday-tote', name: 'Everyday tote', category: 'Bags', color: 'Red', price: 7600, rating: 4.2, reviews: 64, sizes: ONE_SIZE, image: 'red-bags.jpg', description: 'A soft red shoulder bag with long handles and room for a small laptop.' },
    { id: 'suede-lace-ups', name: 'Suede lace-ups', category: 'Shoes', color: 'Brown', price: 9800, salePrice: 7900, rating: 4.7, reviews: 91, sizes: SHOE_SIZES, image: 'brown-shoes.jpg', description: 'Tan suede shoes on a stitched pale sole. Smart enough for work, soft enough for weekends.' },
    { id: 'weekend-bowler', name: 'Weekend bowler', category: 'Bags', color: 'Green', price: 9400, rating: 4.5, reviews: 47, sizes: ONE_SIZE, image: 'green-bags.jpg', description: 'A roomy green bowling bag with a zip top and a detachable strap.' },
    { id: 'air-runners', name: 'Air runners', category: 'Shoes', color: 'Red', price: 9900, rating: 4.3, reviews: 305, sizes: SHOE_SIZES, image: 'red-shoes.jpg', description: 'All-red running shoes with a cushioned heel and a breathable upper.' },
    { id: 'top-handle-mini', name: 'Top-handle mini', category: 'Bags', color: 'Blue', price: 6800, salePrice: 5400, rating: 4.8, reviews: 176, sizes: ONE_SIZE, image: 'blue-bags.jpg', description: 'A small cobalt bag with a curved handle and gold-tone clasp.' },
    { id: 'skate-lows', name: 'Skate lows', category: 'Shoes', color: 'Green', price: 6200, rating: 4.1, reviews: 83, sizes: SHOE_SIZES, image: 'green-shoes.jpg', description: 'Low green skate shoes with a grippy white sole and a contrast side stripe.' },
    { id: 'saddle-bag', name: 'Saddle bag', category: 'Bags', color: 'Brown', price: 9600, rating: 4.9, reviews: 142, sizes: ONE_SIZE, image: 'brown-bags.jpg', description: 'Brown leather and suede with a brass-tone bit. Worn across the body.' },
    { id: 'knit-trainers', name: 'Knit trainers', category: 'Shoes', color: 'Black', price: 7200, rating: 4.0, reviews: 259, sizes: SHOE_SIZES, image: 'black-shoes.jpg', description: 'Lightweight black knit trainers on a white foam sole.' },
    { id: 'slides-set', name: 'Slides gift set', category: 'Accessories', color: 'Black', price: 3900, rating: 3.9, reviews: 38, sizes: ['S', 'M', 'L'], image: 'black-accessories.jpg', description: 'Black slides boxed with a flask, card holder and earphones.' },
    { id: 'green-gift-set', name: 'Garden gift set', category: 'Accessories', color: 'Green', price: 8600, salePrice: 6900, rating: 4.4, reviews: 22, sizes: ONE_SIZE, image: 'green-accessories.jpg', description: 'Four matching pieces: a small tote, a watch, a knitted scarf and a stone ring.' },
    { id: 'red-desk-set', name: 'Red letter set', category: 'Accessories', color: 'Red', price: 4500, rating: 4.2, reviews: 57, sizes: ONE_SIZE, image: 'red-accessories.jpg', description: 'Glasses, a wallet, a pen and a few bold extras, all in red.' },
    { id: 'blue-picks', name: 'Blue hour set', category: 'Accessories', color: 'Blue', price: 2400, rating: 3.8, reviews: 19, sizes: ONE_SIZE, image: 'blue-accessories.jpg', description: 'A bundle of small blue accessories, picked to go together.' },
    { id: 'desert-set', name: 'Desert set', category: 'Accessories', color: 'Brown', price: 3200, salePrice: 1900, rating: 4.6, reviews: 73, sizes: ONE_SIZE, image: 'brown-accessories.jpg', description: 'Sunglasses, beaded bracelets and a printed scarf in warm browns.' },
];
