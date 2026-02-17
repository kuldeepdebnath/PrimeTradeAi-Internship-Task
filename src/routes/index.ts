import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import productRoutes from "../modules/products/product/product.route";
import tagRoutes from "../modules/products/tag/tag.routes";
import categoryRoutes from "../modules/products/category/category.routes";
import optionDefinationRoutes from "../modules/products/option/optionDefinition.routes";
import metaSchemaRoutes from "../modules/products/metaschema/metaschema.routes";
import optionValueRoutes from "../modules/products/optionvalue/optionValue.route";
import unitRoutes from "../modules/unit/unit.route";




const router = Router();

router.use("/auth", authRoutes);
router.use("/product/tag", tagRoutes);
router.use("/product/category", categoryRoutes);
router.use("/product/option-defination", optionDefinationRoutes);
router.use("/product/metaschema", metaSchemaRoutes);
router.use("/product/option-value", optionValueRoutes);
router.use("/product", productRoutes);
router.use("/mesurement/unit", unitRoutes);


export default router;
