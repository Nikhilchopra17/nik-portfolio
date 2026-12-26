// To use a real photo, add: image: '/images/your-photo.jpg' (put the file in public/images)
const item = (id, name, type, price, rating, about) => ({ id, name, type, price, rating, about });

export const products = [
  item(1, 'Ryzen 5 7600', 'CPU', 18499, 4.8, '6 cores, 12 threads. Great for gaming.'),
  item(2, 'Core i5-14400F', 'CPU', 15999, 4.6, '10 cores. Needs a separate graphics card.'),
  item(3, 'RTX 4060 8GB', 'GPU', 28999, 4.5, 'Smooth 1080p gaming.'),
  item(4, 'RX 7700 XT 12GB', 'GPU', 39999, 4.7, 'Built for 1440p gaming.'),
  item(5, '16GB DDR5 RAM', 'RAM', 5499, 4.4, '5600 MHz, two 8GB sticks.'),
  item(6, '1TB NVMe SSD', 'Storage', 6299, 4.7, 'Fast boot and load times.'),
  item(7, 'Mechanical Keyboard', 'Accessories', 2499, 4.3, 'Red switches with backlight.'),
  item(8, 'Gaming Mouse', 'Accessories', 1299, 4.2, 'Light, with 6 buttons.'),
];

export const rupees = (n) => '₹' + n.toLocaleString('en-IN');
