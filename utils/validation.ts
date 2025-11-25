//для значений формы
export interface ProductFormValues {
  title: string;
  description: string;
  price: string;
  thumbnail: string;
}

// для ошибок
export interface FormErrors {
  title?: string;
  description?: string;
  price?: string;
  thumbnail?: string;
}

// --- Функции валидации ---
export const isValidUrl = (str: string): boolean => {
  if (!str) return true;  
  try {
    new URL(str);
    return true;
  } catch (_) {
    return false;
  }
};

export const isValidPriceFormat = (str: string): boolean => {
  const priceRegex = /^\d+(\.\d{1,2})?$/;
  return priceRegex.test(str);
};

export const validateField = (
  fieldName: keyof ProductFormValues,
  value: string
): string | undefined => {
  switch (fieldName) {
    case 'title':
      if (!value.trim()) {
        return 'Title is required';
      }
      if (value.length > 100) {
        return 'Title must be less than 100 characters';
      }
      break;
    case 'description':
      if (!value.trim()) {
        return 'Description is required';
      }
      if (value.length > 500) {
        return 'Description must be less than 500 characters';
      }
      break;
    case 'price':
      if (!value) {
        return 'Price is required';
      }
      if (!isValidPriceFormat(value)) {
        return 'Invalid price format';
      }
      break;
    case 'thumbnail':
      if (value && !isValidUrl(value)) {
        return 'Must be a valid URL';
      }
      break;
    default:
      break;
  }
   return undefined;
};

export const validateForm = (data: ProductFormValues): FormErrors => {
  const errors: FormErrors = {};

  // проверяем каждое поле
  (Object.keys(data) as (keyof ProductFormValues)[]).forEach(key => {
    const error = validateField(key, data[key]);
    if (error) {
      errors[key] = error;
    }
  });

  return errors;
};