import Product from "../models/Product.js";

export const get= async (req, res) => {
    try {
        const blogs = await Product.find();
        res.json(blogs);
    } catch (err) {
        res.status(500).send(err.message);
    }
};

export const getData= async (req, res) => {
    try {
        const blog = await Product.findById(req.params.id);
        blog ? res.json(blog) : res.status(404).send('Blog not found');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

export const post =async (req, res) => {
    try {
        await Product.create(req.body);
        res.send('Record successfully added!');
    } catch (err) {
        res.status(400).send(err.message);
    }
};

export const put= async (req, res) => {
    try {
        const blog = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(blog);
    } catch (err) {
        res.status(400).send(err.message);
    }
};

export const del =  async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.send('Record deleted successfully');
    } catch (err) {
        res.status(500).send(err.message);
    }
};