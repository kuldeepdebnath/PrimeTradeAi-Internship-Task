import { convertDecimal } from "../../../utils";
import { UnitDTO } from "../../unit/unit.dto";

/**
 * ========== OPTION DEFINITION DTO ==========
 */
export class OptionDefinitionDTO {
  id: string;
  name: string;
  display_name: string;

  constructor(data: any) {
    this.id = data.id;
    this.name = data.name;
    this.display_name = data.display_name;
  }
}

/**
 * ========== OPTION VALUE DTO ==========
 */
export class OptionValueDTO {
  id: string;
  value: string;
  code: string;
  metadata: any;
  optionDefinition: OptionDefinitionDTO | null;

  constructor(data: any) {
    this.id = data.id;
    this.value = data.value;
    this.code = data.code;
    this.metadata = data.metadata ?? null;
    this.optionDefinition = data.optionDefinition
      ? new OptionDefinitionDTO(data.optionDefinition)
      : null;
  }
}

/**
 * ========== VARIANT OPTION DTO ==========
 */
export class VariantOptionDTO {
  id: string;
  optionValue: OptionValueDTO | null;

  constructor(data: any) {
    this.id = data.id;
    this.optionValue = data.optionValue
      ? new OptionValueDTO(data.optionValue)
      : null;
  }
}

/**
 * ========== VARIANT DTO ==========
 */
export class VariantDTO {
  id: string;
  sku: string;
  price: number | null;
  compare_at_price: number | null;
  stock_quantity: number;
  is_default: boolean;
  barcode: string | null;
  weight: number | null;
  weightUnit: UnitDTO | null;
  length: number | null;
  width: number | null;
  height: number | null;
  lengthUnit: UnitDTO | null;
  widthUnit: UnitDTO | null;
  heightUnit: UnitDTO | null;
  variantOptions: VariantOptionDTO[];

  constructor(variant: any) {
    this.id = variant.id;
    this.sku = variant.sku;
    this.price = convertDecimal(variant.price);
    this.compare_at_price = convertDecimal(variant.compare_at_price);
    this.stock_quantity = variant.stock_quantity ?? 0;
    this.is_default = variant.is_default ?? false;
    this.barcode = variant.barcode ?? null;
    this.weight = convertDecimal(variant.weight_value);
    this.weightUnit = variant.weightUnit
      ? new UnitDTO(variant.weightUnit)
      : null;
    this.length = convertDecimal(variant.length_value);
    this.width = convertDecimal(variant.width_value);
    this.height = convertDecimal(variant.height_value);
    this.lengthUnit = variant.lengthUnit
      ? new UnitDTO(variant.lengthUnit)
      : null;
    this.widthUnit = variant.widthUnit ? new UnitDTO(variant.widthUnit) : null;
    this.heightUnit = variant.heightUnit
      ? new UnitDTO(variant.heightUnit)
      : null;
    this.variantOptions = (variant.variantOptions || []).map(
      (opt: any) => new VariantOptionDTO(opt)
    );
  }
}

/**
 * ========== CATEGORY DTO ==========
 */
export class CategoryDTO {
  id: string;
  name: string;
  slug: string;
  description: string | null;

  constructor(category: any) {
    this.id = category.category?.id;
    this.name = category.category?.name;
    this.slug = category.category?.slug;
    this.description = category.category?.description ?? null;
  }
}

/**
 * ========== PRODUCT DTO ==========
 */
export class ProductDTO {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  is_active: boolean;
  createdAt: Date;
  updatedAt: Date;
  categories: CategoryDTO[];
  variants: VariantDTO[];
  brands: any[];
  tags: any[];
  media: any[];

  constructor(product: any) {
    this.id = product.id;
    this.title = product.title;
    this.slug = product.slug;
    this.description = product.description ?? null;
    this.is_active = product.is_active;
    this.createdAt = product.createdAt;
    this.updatedAt = product.updatedAt;
    this.categories = (product.categories || []).map(
      (c: any) => new CategoryDTO(c)
    );
    this.variants = (product.variants || []).map((v: any) => new VariantDTO(v));
    this.brands = product.brands || [];
    this.tags = product.tags || [];
    this.media = product.media || [];
  }
}

/**
 * ========== RESPONSE DTO ==========
 */
export class ProductResponseDTO {
  success: boolean;
  message: string;
  products: ProductDTO[];

  constructor(data: any) {
    this.success = data.success ?? true;
    this.message = data.message ?? "Products fetched successfully.";
    this.products = (data.data?.products || []).map(
      (p: any) => new ProductDTO(p)
    );
  }
}
