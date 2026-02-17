export const Messages = {
  AUTH: {
    LOGIN_SUCCESS: "Login successful",
    LOGIN_FAILED: "Invalid email or password",
    REGISTER_SUCCESS: "User registered successfully",
    UNAUTHORIZED: "You are not authorized",
    REGISTER_FAILED: "Registration failed please try again",
  },
  USER: {
    NOT_FOUND: (id: string) => `User with ID ${id} not found`,
    EMAIL_EXISTS: (email: string) => `Email ${email} is already taken`,
  },
  ROLE: {
    NOT_FOUND: (role: string) => `Role ${role} not found`,
    ASSIGN_SUCCESS: "Role assigned successfully",
    REVOKE_SUCCESS: "Role revoked successfully",
  },
  GENERAL: {
    SERVER_ERROR: "Something went wrong. Please try again later.",
    VALIDATION_ERROR: "Validation error occurred",
    DATA_NOT_FOUND: "Data not found",
    FETCH_SUCCESS: "Data fetched successfully",
  },
  BRAND: {
    NOT_FOUND: "Brand not found",
    CREATE_SUCCESS: "Brand created successfully.",
    CREATE_FAILED: "Failed to create brand.",
    FETCH_SUCCESS: "Brand fetched successfully.",
    FETCH_ALL_SUCCESS: "Brands fetched successfully.",
    UPDATE_SUCCESS: "Brand updated successfully.",
    UPDATE_FAILED: "Failed to update brand.",
    DELETE_SUCCESS: "Brand deleted successfully.",
    DELETE_FAILED: "Failed to delete brand.",
    CREATE_ADDRESS_SUCCESS: "Brand address created successfully.",
    CREATE_ADDRESS_FAILED: "Failed to create brand address.",
  },
  CATEGORY: {
    CREATE_SUCCESS: "Category created successfully.",
    CREATE_FAILED: "Failed to create category.",
    FETCH_SUCCESS: "Category fetched successfully.",
    FETCH_FAILED: "Failed to fetch categories.",
    UPDATE_SUCCESS: "Category updated successfully.",
    UPDATE_FAILED: "Failed to update category.",
    DELETE_SUCCESS: "Category deleted successfully.",
    DELETE_FAILED: "Failed to delete category.",
    NOT_FOUND: "Category not found.",
    NO_PERMISSION: "You do not have permission to perform this action.",
  },
  OPTION: {
    CREATE_SUCCESS: "Option definition created successfully",
    UPDATE_SUCCESS: "Option definition updated successfully",
    DELETE_SUCCESS: "Option definition deleted successfully",
    FETCH_SUCCESS: "Option definitions fetched successfully",
    NOT_FOUND: "Option definition not found",
    ALREADY_EXISTS: "Option definition with this name already exists",
    NO_PERMISSION: "You do not have permission to perform this action",
  },
  OPTION_VALUE: {
    CREATE_SUCCESS: "Option value created successfully",
    FETCH_SUCCESS: "Option value fetched successfully",
    UPDATE_SUCCESS: "Option value updated successfully",
    DELETE_SUCCESS: "Option value deleted successfully",
    ALREADY_EXISTS: "Option value with same code/value already exists",
    NOT_FOUND: "Option value not found",
    NO_PERMISSION: "You do not have permission to manage option values",
  },
  PRODUCT: {
    CREATE_SUCCESS: "Product created successfully.",
    UPDATE_SUCCESS: "Product updated successfully.",
    DELETE_SUCCESS: "Product deleted successfully.",
    FETCH_SUCCESS: "Product fetched successfully.",
    FETCH_ALL_SUCCESS: "Products fetched successfully.",
    NOT_FOUND: "Product not found.",
    OUT_OF_STOCK: "Product is out of stock.",
    STOCK_QUANTITY_LEFT: (quantity: number) =>
      `Only ${quantity} item(s) left in stock.`,
  },
  VARIANT: {
    CREATE_SUCCESS: "Product variant created successfully.",
    UPDATE_SUCCESS: "Product variant updated successfully.",
    DELETE_SUCCESS: "Product variant deleted successfully.",
    NOT_FOUND: "Product variant not found.",
  },
  UNIT: {
    FETCH_SUCCESS: "Units fetched successfully",
    NOT_FOUND: "Unit not found",
  },
  MEDIA: {
    UPLOAD_SUCCESS: "Media uploaded successfully.",
    UPLOAD_FAILED: "Failed to upload media.",
    MULTIPLE_UPLOAD_SUCCESS: "Multiple media files uploaded successfully.",
    MULTIPLE_UPLOAD_FAILED: "Failed to upload multiple media files.",
    FETCH_SUCCESS: "Media fetched successfully.",
    FETCH_FAILED: "Failed to fetch media.",
    DELETE_SUCCESS: "Media deleted successfully.",
    DELETE_FAILED: "Failed to delete media.",
    NOT_FOUND: "Media not found.",
    NO_PERMISSION: "You do not have permission to perform this action.",
  },
  TAG: {
    CREATE_SUCCESS: "Tag created successfully",
    UPDATE_SUCCESS: "Tag updated successfully",
    DELETE_SUCCESS: "Tag deleted successfully",
    FETCH_SUCCESS: "Tags fetched successfully",
    NOT_FOUND: "Tag not found",
    NO_PERMISSION: "You do not have permission to perform this action on tags",
  },
  STATUS: {
    CREATE_SUCCESS: "Status created successfully",
    UPDATE_SUCCESS: "Status updated successfully",
    DELETE_SUCCESS: "Status deleted successfully",
    FETCH_SUCCESS: "Statuses fetched successfully",
    NOT_FOUND: "Status not found",
    NO_PERMISSION:
      "You do not have permission to perform this action on statuses",
  },
  CART: {
    CREATE_SUCCESS: "Cart created successfully",
    UPDATE_SUCCESS: "Cart updated successfully",
    DELETE_SUCCESS: "Cart deleted successfully",
    FETCH_SUCCESS: "Cart fetched successfully",
    ADD_ITEM_SUCCESS: "Item added to cart successfully",
    UPDATE_ITEM_SUCCESS: "Cart item updated successfully",
    REMOVE_ITEM_SUCCESS: "Cart item removed successfully",
    EMPTY_SUCCESS: "Cart emptied successfully",
    NOT_FOUND: "Cart not found",
    ITEM_NOT_FOUND: "Cart item not found",
    NO_PERMISSION:
      "You do not have permission to perform this action on the cart",
    PREFLIGHT_CHECK_SUCCESS: "Preflight check completed successfully",
  },
  RAZORPAY: {
    ORDER: {
      CREATE_SUCCESS: "Razorpay order created successfully",
      CREATE_FAILED: "Failed to create Razorpay order",
    },
    PAYMENT: {
      SUCCESS: "Payment is successfull",
      FAILED: "Payment is failed",
    },
  },
  ADDRESS: {
    CREATE_SUCCESS: "Address added successfully.",
    CREATE_FAILED: "Failed to add address.",

    UPDATE_SUCCESS: "Address updated successfully.",
    UPDATE_FAILED: "Failed to update address.",

    DELETE_SUCCESS: "Address deleted successfully.",
    DELETE_FAILED: "Failed to delete address.",

    FETCH_SUCCESS: "Address fetched successfully.",
    FETCH_ALL_SUCCESS: "Addresses fetched successfully.",
    FETCH_FAILED: "Failed to fetch address.",

    NOT_FOUND: "Address not found.",
    NO_PERMISSION: "You do not have permission to manage this address.",

    SET_DEFAULT_SUCCESS: "Default address set successfully.",
    SET_DEFAULT_FAILED: "Failed to set default address.",

    INVALID_TYPE: "Invalid address type provided.",
  },
  ORDER: {
    FETCH_SUCCESS: "Order fetched successfully.",
    FETCH_ALL_SUCCESS: "Orders fetched successfully.",
    FETCH_FAILED: "Failed to fetch order.",
  },
  OTP: {
    SEND: {
      TOO_MANY_REQUESTS_MINUTE:
        "Too many OTP requests. Try again after 1 minute.",
      TOO_MANY_REQUESTS_HOUR:
        "Too many OTP requests this hour. Try again after 1 hour.",
      TOO_MANY_REQUESTS_DAY: "Daily OTP limit exceeded. Try again tomorrow.",
      SENT_SUCCESS: "OTP sent successfully.",
      RESENT_SUCCESS: "OTP resent successfully.",
    },

    VERIFY: {
      INVALID_OTP: "The OTP you entered is incorrect.",
      EXPIRED_OTP: "The OTP has expired. Please request a new one.",
      TOO_MANY_ATTEMPTS: "Maximum OTP verification attempts exceeded.",
      VERIFIED_SUCCESS: "OTP verified successfully.",
    },

    GENERAL: {
      NO_RECORD: "No OTP record found.",
      INTERNAL_ERROR: "An unexpected error occurred during OTP processing.",
      USE_OTP: "Please use otp method",
      OTP_REQUIRED: "Otp required for this step"
    },
  },
};
