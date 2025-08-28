import Joi from 'joi';

// User registration validation
export const registerSchema = Joi.object({
  email: Joi.string().email().required().max(255),
  password: Joi.string().min(8).max(128).required()
    .pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]'))
    .message('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'),
  first_name: Joi.string().required().max(100).trim(),
  last_name: Joi.string().required().max(100).trim(),
  phone: Joi.string().optional().max(20).pattern(/^[\+]?[1-9][\d]{0,15}$/).allow(''),
});

// User login validation
export const loginSchema = Joi.object({
  email: Joi.string().email().required().max(255),
  password: Joi.string().required().max(128),
});

// Product validation
export const productSchema = Joi.object({
  name: Joi.string().required().max(255).trim(),
  description: Joi.string().optional().max(5000).trim(),
  short_description: Joi.string().optional().max(500).trim(),
  price: Joi.number().positive().precision(2).required(),
  compare_price: Joi.number().positive().precision(2).optional().allow(null),
  sku: Joi.string().optional().max(100).trim(),
  quantity: Joi.number().integer().min(0).required(),
  category_id: Joi.number().integer().positive().required(),
  image_url: Joi.string().uri().optional().max(500),
  is_active: Joi.boolean().optional(),
  is_featured: Joi.boolean().optional(),
});

// Order validation
export const orderSchema = Joi.object({
  items: Joi.array().items(
    Joi.object({
      product_id: Joi.number().integer().positive().required(),
      quantity: Joi.number().integer().positive().max(100).required(),
    })
  ).min(1).required(),
  billing_address: Joi.object({
    first_name: Joi.string().required().max(100).trim(),
    last_name: Joi.string().required().max(100).trim(),
    email: Joi.string().email().required().max(255),
    phone: Joi.string().optional().max(20).pattern(/^[\+]?[1-9][\d]{0,15}$/).allow(''),
    address_line1: Joi.string().required().max(255).trim(),
    address_line2: Joi.string().optional().max(255).trim().allow(''),
    city: Joi.string().required().max(100).trim(),
    state: Joi.string().required().max(100).trim(),
    postal_code: Joi.string().required().max(20).trim(),
    country: Joi.string().required().max(100).trim(),
  }).required(),
  shipping_address: Joi.object({
    first_name: Joi.string().required().max(100).trim(),
    last_name: Joi.string().required().max(100).trim(),
    address_line1: Joi.string().required().max(255).trim(),
    address_line2: Joi.string().optional().max(255).trim().allow(''),
    city: Joi.string().required().max(100).trim(),
    state: Joi.string().required().max(100).trim(),
    postal_code: Joi.string().required().max(20).trim(),
    country: Joi.string().required().max(100).trim(),
  }).optional(),
});

// Cart item validation
export const cartItemSchema = Joi.object({
  product_id: Joi.number().integer().positive().required(),
  quantity: Joi.number().integer().positive().max(100).required(),
});

// Address validation
export const addressSchema = Joi.object({
  first_name: Joi.string().required().max(100).trim(),
  last_name: Joi.string().required().max(100).trim(),
  address_line1: Joi.string().required().max(255).trim(),
  address_line2: Joi.string().optional().max(255).trim().allow(''),
  city: Joi.string().required().max(100).trim(),
  state: Joi.string().required().max(100).trim(),
  postal_code: Joi.string().required().max(20).trim(),
  country: Joi.string().required().max(100).trim(),
});

// Generic validation function
export function validateData<T>(schema: Joi.ObjectSchema<T>, data: unknown): { 
  isValid: boolean; 
  data?: T; 
  errors?: string[] 
} {
  const { error, value } = schema.validate(data, { 
    abortEarly: false,
    stripUnknown: true 
  });

  if (error) {
    return {
      isValid: false,
      errors: error.details.map(detail => detail.message)
    };
  }

  return {
    isValid: true,
    data: value
  };
}

// Sanitize HTML to prevent XSS
export function sanitizeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

// Rate limiting helper
export function createRateLimiter(windowMs: number, maxRequests: number) {
  const requests = new Map();

  return (identifier: string): boolean => {
    const now = Date.now();
    const windowStart = now - windowMs;

    // Clean old entries
    for (const [key, timestamps] of requests.entries()) {
      const filtered = timestamps.filter((time: number) => time > windowStart);
      if (filtered.length === 0) {
        requests.delete(key);
      } else {
        requests.set(key, filtered);
      }
    }

    // Check current identifier
    const userRequests = requests.get(identifier) || [];
    const recentRequests = userRequests.filter((time: number) => time > windowStart);

    if (recentRequests.length >= maxRequests) {
      return false; // Rate limit exceeded
    }

    recentRequests.push(now);
    requests.set(identifier, recentRequests);
    return true; // Request allowed
  };
}
