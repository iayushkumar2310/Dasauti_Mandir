// Utility functions for the application

// Success response formatter
export const successResponse = (res, statusCode, data, message = 'Success') => {
  res.status(statusCode).json({
    success: true,
    message,
    data
  })
}

// Error response formatter
export const errorResponse = (res, statusCode, error) => {
  res.status(statusCode).json({
    success: false,
    error: error.message || error
  })
}

// Validation helper
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePhoneNumber = (phone) => {
  const phoneRegex = /^[0-9]{10}$/
  return phoneRegex.test(phone)
}
