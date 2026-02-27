import { Request, Response } from "express";
import { Product } from "../models/product.model";
import { productCreateSchema, productUpdateSchema } from "../schemas/product.schema";

export const createProduct = async (req: Request, res: Response) => {
  try {
    const data = productCreateSchema.parse(req.body);
    const created = await Product.create(data);
    return res.status(201).json(created);
  } catch (error: any) {
    return res.status(400).json({ message: "Error creando producto", error: error.message });
  }
};

export const getProducts = async (req: Request, res: Response) => {
  try {
    const { q, category, minPrice, maxPrice, inStock, active } = req.query as Record<string, string>;

    const filter: any = {};

    if (q) filter.name = { $regex: q, $options: "i" };
    if (category) filter.category = category;

    if (active === "true") filter.active = true;
    if (active === "false") filter.active = false;

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (inStock === "true") {
      filter.stock = { $gt: 0 };
    }

    const items = await Product.find(filter).sort({ createdAt: -1 });
    return res.json(items);
  } catch (error: any) {
    return res.status(500).json({ message: "Error obteniendo productos", error: error.message });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const item = await Product.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Producto no encontrado" });
    return res.json(item);
  } catch (error: any) {
    return res.status(400).json({ message: "ID inválido", error: error.message });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const data = productUpdateSchema.parse(req.body);
    const updated = await Product.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!updated) return res.status(404).json({ message: "Producto no encontrado" });
    return res.json(updated);
  } catch (error: any) {
    return res.status(400).json({ message: "Error actualizando", error: error.message });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Producto no encontrado" });
    return res.json({ message: "Producto eliminado" });
  } catch (error: any) {
    return res.status(400).json({ message: "Error eliminando", error: error.message });
  }
};