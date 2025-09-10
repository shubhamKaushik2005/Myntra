import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import UserRoutes from './routes/UserRoutes.js';
// import Myntra from './models/Myntra.js';
import ProductRoutes from './routes/ProductRoutes.js';
import Cartroutes from './routes/cart.routes.js';
import orderRoutes from './routes/order.js'
import addressRoutes from "./routes/addressRoutes.js";
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Serve static files (images)
app.use('/images', express.static('s1/public/images'));

// Routes
app.use('/api', UserRoutes);
app.use('/api/products',ProductRoutes);
app.use('/api/cart',Cartroutes);
app.use("/api/orders", orderRoutes);
app.use("/api/address", addressRoutes);

// Example direct routes using the Myntra model (instead of Blog)
// app.get('/', async (req, res) => {
//     try {
//         const blogs = await Myntra.find();
//         res.json(blogs);
//     } catch (err) {
//         res.status(500).send(err.message);
//     }
// });

// app.get('/data/:id', async (req, res) => {
//     try {
//         const blog = await Myntra.findById(req.params.id);
//         blog ? res.json(blog) : res.status(404).send('Blog not found');
//     } catch (err) {
//         res.status(500).send(err.message);
//     }
// });

// app.post('/', async (req, res) => {
//     try {
//         await Myntra.create(req.body);
//         res.send('Record successfully added!');
//     } catch (err) {
//         res.status(400).send(err.message);
//     }
// });

// app.put('/data/:id', async (req, res) => {
//     try {
//         const blog = await Myntra.findByIdAndUpdate(req.params.id, req.body, { new: true });
//         res.json(blog);
//     } catch (err) {
//         res.status(400).send(err.message);
//     }
// });

// app.delete('/data/:id', async (req, res) => {
//     try {
//         await Myntra.findByIdAndDelete(req.params.id);
//         res.send('Record deleted successfully');
//     } catch (err) {
//         res.status(500).send(err.message);
//     }
// });

// DB Connection
mongoose.connect('mongodb://127.0.0.1:27017/Myntra', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch((err) => console.log(err));

// Server Start
app.listen(port, () => console.log(`Server running on port ${port}`));
