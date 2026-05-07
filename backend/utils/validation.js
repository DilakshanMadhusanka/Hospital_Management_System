import Joi from 'joi';

export const validateRegister = (data) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    phone: Joi.string().required(),
    role: Joi.string().valid('admin', 'doctor', 'patient').required()
  });

  return schema.validate(data);
};

export const validateLogin = (data) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
  });

  return schema.validate(data);
};

export const validateDoctor = (data) => {
  const schema = Joi.object({
    specialization: Joi.string().required(),
    licenseNumber: Joi.string().allow('').optional(),
    experience: Joi.number().min(0).required(),
    bio: Joi.string().max(500),
    consultationFee: Joi.number().min(0).required()
  });

  return schema.validate(data);
};

export const validatePatient = (data) => {
  const schema = Joi.object({
    dateOfBirth: Joi.date().required(),
    gender: Joi.string().valid('Male', 'Female', 'Other').required(),
    address: Joi.string().required(),
    city: Joi.string().required(),
    state: Joi.string().required(),
    postalCode: Joi.string().required(),
    bloodGroup: Joi.string().valid('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-').required(),
    medicalHistory: Joi.string().allow('')
  });

  return schema.validate(data);
};

export const validateAppointment = (data) => {
  const schema = Joi.object({
    patientId: Joi.string().required(),
    doctorId: Joi.string().required(),
    appointmentDate: Joi.date().required(),
    timeSlot: Joi.string().required(),
    reason: Joi.string().max(500).required()
  });

  return schema.validate(data);
};
