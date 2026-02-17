import prisma from "../../../config/database";
import { handlePrismaError } from "../../../exceptions";
import { CreateProductDto, UpdateProductDto } from "./product.validation";
import { FIND_PRODUCT_IDS_MATCHING_ALL_CATEGORIES_SQL } from "./product.repository.raw";
import { runTransaction } from "../../../utils";

export async function createProduct(data: CreateProductDto) {
  try {
    return await runTransaction(async (tx) => {
      const product = await tx.product.create({
        data: {
          title: data.title,
          slug: data.slug,
          description: data.description,
          is_active: data.is_active,
        },
      });

      // Create variants if provided
      if (data.variants && data.variants.length > 0) {
        for (const variant of data.variants) {
          const createdVariant = await tx.productVariant.create({
            data: {
              product_id: product.id,
              sku: variant.sku,
              price: variant.price,
              compare_at_price: variant.compare_at_price,
              stock_quantity: variant.stock_quantity,
              is_default: variant.is_default,
              barcode: variant.barcode,
              weight_value: variant.weight_value,
              weight_unit_id: variant.weight_unit_id,
              length_value: variant.length_value,
              length_unit_id: variant.length_unit_id,
              width_value: variant.width_value,
              width_unit_id: variant.width_unit_id,
              height_value: variant.height_value,
              height_unit_id: variant.height_unit_id,
              package_dimensions: variant.package_dimensions,
              is_active: variant.is_active,
              is_returnable: variant.is_returnable,
              return_in_days: variant.return_in_days,
            },
          });

          // Create variant option values
          if (variant.option_value_ids && variant.option_value_ids.length > 0) {
            await tx.variantOptionValue.createMany({
              data: variant.option_value_ids.map((id) => ({
                product_variant_id: createdVariant.id,
                option_value_id: id,
              })),
            });
          }

          // Attach media
          if (variant.media_ids && variant.media_ids.length > 0) {
            await tx.mediaAttachment.createMany({
              data: variant.media_ids.map((id) => ({
                product_variant_id: createdVariant.id,
                media_id: id,
              })),
            });
          }
        }
      }

      if (data.categories) {
        await tx.productCategory.createMany({
          data: data.categories.map((cid) => ({
            product_id: product.id,
            category_id: cid,
          })),
        });
      }

      if (data.brands) {
        await tx.productBrand.createMany({
          data: data.brands.map((bid) => ({
            product_id: product.id,
            brand_id: bid,
          })),
        });
      }

      if (data.tags) {
        await tx.productTag.createMany({
          data: data.tags.map((tid) => ({
            product_id: product.id,
            tag_id: tid,
          })),
        });
      }

      if (data.media_ids && data.media_ids.length > 0) {
        await tx.mediaAttachment.createMany({
          data: data.media_ids.map((id, index) => ({
            product_id: product.id,
            media_id: id,
            display_order: index,
            is_primary: index === 0,
          })),
        });
      }

      // return full product with relations
      return await tx.product.findUnique({
        where: { id: product.id },
        include: {
          variants: {
            include: {
              variantOptions: true,
              media: {
                include: {
                  media: {
                    include: {
                      variants: true,
                    },
                  },
                },
              },
            },
          },
          brands: true,
          categories: true,
          tags: {
            include: {
              tag: {
                include: {
                  config: true,
                },
              },
            },
          },
          media: {
            include: {
              media: {
                include: {
                  variants: true,
                },
              },
            },
          },
        },
      });
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function updateProduct(id: string, data: UpdateProductDto) {
  try {
    return await runTransaction(async (tx) => {
      const product = await tx.product.update({
        where: { id },
        data: {
          title: data.title,
          slug: data.slug,
          description: data.description,
          is_active: data.is_active,
        },
      });

      // Optionally update variants (simple reinsert for now)
      if (data.variants && data.variants.length > 0) {
        // delete old variants
        await tx.productVariant.deleteMany({ where: { product_id: id } });

        // reinsert new ones
        for (const variant of data.variants) {
          const createdVariant = await tx.productVariant.create({
            data: {
              product_id: id,
              sku: variant.sku,
              price: variant.price,
              compare_at_price: variant.compare_at_price,
              stock_quantity: variant.stock_quantity,
              is_default: variant.is_default,
              barcode: variant.barcode,
              weight_value: variant.weight_value,
              weight_unit_id: variant.weight_unit_id,
              length_value: variant.length_value,
              length_unit_id: variant.length_unit_id,
              width_value: variant.width_value,
              width_unit_id: variant.width_unit_id,
              height_value: variant.height_value,
              height_unit_id: variant.height_unit_id,
              package_dimensions: variant.package_dimensions,
              is_active: variant.is_active,
              is_returnable: variant.is_returnable,
              return_in_days: variant.return_in_days,
            },
          });

          if (variant.option_value_ids && variant.option_value_ids.length > 0) {
            await tx.variantOptionValue.createMany({
              data: variant.option_value_ids.map((oid) => ({
                product_variant_id: createdVariant.id,
                option_value_id: oid,
              })),
            });
          }
        }
      }

      if (data.categories) {
        await tx.productCategory.deleteMany({
          where: { product_id: product.id },
        });
        await tx.productCategory.createMany({
          data: data.categories.map((cid) => ({
            product_id: product.id,
            category_id: cid,
          })),
        });
      }

      if (data.brands) {
        await tx.productBrand.deleteMany({ where: { product_id: product.id } });
        await tx.productBrand.createMany({
          data: data.brands.map((bid) => ({
            product_id: product.id,
            brand_id: bid,
          })),
        });
      }

      if (data.tags) {
        await tx.productTag.deleteMany({ where: { product_id: product.id } });
        await tx.productTag.createMany({
          data: data.tags.map((tid) => ({
            product_id: product.id,
            tag_id: tid,
          })),
        });
      }

      if (data.media_ids && data.media_ids.length > 0) {
        await tx.mediaAttachment.deleteMany({
          where: { product_id: product.id, variant_id: null },
        });

        await tx.mediaAttachment.createMany({
          data: data.media_ids.map((mid, index) => ({
            product_id: product.id,
            media_id: mid,
            display_order: index,
            is_primary: index === 0,
          })),
        });
      }

      return await tx.product.findUnique({
        where: { id: product.id },
        include: {
          variants: {
            include: {
              variantOptions: true,
              media: {
                include: {
                  media: {
                    include: {
                      variants: true,
                    },
                  },
                },
              },
            },
          },
          brands: true,
          categories: true,
          tags: {
            include: {
              tag: {
                include: {
                  config: true,
                },
              },
            },
          },
          media: {
            include: {
              media: {
                include: {
                  variants: true,
                },
              },
            },
          },
        },
      });
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function findAllProducts() {
  try {
    return await prisma.product.findMany({
      include: {
        categories: {
          include: {
            category: true,
          },
        },
        brands: true,
        tags: {
          include: {
            tag: {
              include: {
                config: true,
              },
            },
          },
        },
        variants: {
          include: {
            variantOptions: {
              include: {
                optionValue: {
                  include: {
                    optionDefinition: true,
                  },
                },
              },
            },
            media: {
              include: {
                media: {
                  include: {
                    variants: true,
                  },
                },
              },
            },
            weightUnit: true,
            lengthUnit: true,
            widthUnit: true,
            heightUnit: true,
          },
        },
        media: {
          include: {
            media: {
              include: {
                variants: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function findProductById(id: string) {
  try {
    return await prisma.product.findUnique({
      where: { id },
      include: {
        categories: {
          include: {
            category: true,
          },
        },
        brands: true,
        tags: {
          include: {
            tag: {
              include: {
                config: true,
              },
            },
          },
        },
        variants: {
          include: {
            variantOptions: {
              include: {
                optionValue: {
                  include: {
                    optionDefinition: true,
                  },
                },
              },
            },
            media: {
              include: {
                media: {
                  include: {
                    variants: true,
                  },
                },
              },
            },
            weightUnit: true,
            lengthUnit: true,
            widthUnit: true,
            heightUnit: true,
          },
        },
        media: {
          include: {
            media: {
              include: {
                variants: true,
              },
            },
          },
        },
      },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function findProductWithVariant(
  productId: string,
  variantId: string
) {
  try {
    return await prisma.product.findUnique({
      where: { id: productId, is_active: true },
      include: {
        categories: {
          include: {
            category: true,
          },
        },
        brands: true,
        tags: {
          include: {
            tag: {
              include: {
                config: true,
              },
            },
          },
        },
        variants: {
          where: { id: variantId, is_active: true },
          include: {
            variantOptions: {
              include: {
                optionValue: {
                  include: {
                    optionDefinition: true,
                  },
                },
              },
            },
            media: {
              include: {
                media: {
                  include: {
                    variants: true,
                  },
                },
              },
            },
            weightUnit: true,
            lengthUnit: true,
            widthUnit: true,
            heightUnit: true,
          },
        },
        media: {
          include: {
            media: {
              include: {
                variants: true,
              },
            },
          },
        },
      },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function deleteProduct(id: string) {
  try {
    return await prisma.product.delete({ where: { id } });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function findProductsByCategories(
  categoryIds: string[],
  match: "all" | "any" = "any"
) {
  try {
    let productIds: { product_id: string }[] = [];

    if (match === "all") {
      // ✅ Use predefined raw SQL constant
      productIds = await prisma.$queryRawUnsafe<{ product_id: string }[]>(
        FIND_PRODUCT_IDS_MATCHING_ALL_CATEGORIES_SQL,
        categoryIds,
        categoryIds.length
      );
    } else {
      // ⚡ ANY match — Prisma ORM query
      const rows = await prisma.productCategory.findMany({
        where: { category_id: { in: categoryIds } },
        distinct: ["product_id"],
        select: { product_id: true },
      });
      productIds = rows;
    }

    const ids = productIds.map((p) => p.product_id);
    if (ids.length === 0) return [];

    // Fetch full product details
    return prisma.product.findMany({
      where: { id: { in: ids } },
      include: {
        categories: { include: { category: true } },
        brands: true,
        tags: {
          include: {
            tag: {
              include: {
                config: true,
              },
            },
          },
        },
        variants: {
          include: {
            variantOptions: {
              include: {
                optionValue: {
                  include: { optionDefinition: true },
                },
              },
            },
            media: {
              include: {
                media: {
                  include: {
                    variants: true,
                  },
                },
              },
            },
            weightUnit: true,
            lengthUnit: true,
            widthUnit: true,
            heightUnit: true,
          },
        },
        media: {
          include: {
            media: {
              include: {
                variants: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function findProductVariantsDetails(varientIds: string[]) {
  try {
    const variantsDetails = await prisma.productVariant.findMany({
      where: { id: { in: varientIds }, is_active: true },
      include: {
        media: {
          include: {
            media: {
              include: {
                variants: true,
              },
            },
          },
        },
        weightUnit: true,
        lengthUnit: true,
        widthUnit: true,
        heightUnit: true,
        variantOptions: {
          include: {
            optionValue: {
              include: {
                optionDefinition: true,
              },
            },
          },
        },
        product: {
          include: {
            media: {
              include: {
                media: {
                  include: {
                    variants: true,
                  },
                },
              },
            },
          },
        },
      },
    });
    return variantsDetails;
  } catch (error) {
    handlePrismaError(error);
  }
}
