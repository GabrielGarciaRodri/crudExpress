const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nombre: { 
    type: String, 
    required: [true, 'El nombre es requerido'] 
  },
  email: { 
    type: String, 
    required: [true, 'El email es requerido'],
    unique: true,
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Email inválido']
  },
  edad: { 
    type: Number, 
    required: [true, 'La edad es requerida'],
    min: [0, 'La edad no puede ser negativa'],
    max: [150, 'La edad no es válida']
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);