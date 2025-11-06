const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// username,email, password, role
const userSchema =  new mongoose.Schema({
    username:{
        type: String,
        required: true,
        unique: true
    },

    email:{
        type: String,
        required: true,
        unique: true
    },
    
    password:{
        type: String,
        required: true
    },

    role:{
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },

    date_created:{
        type: Date,
        default: Date.now
    }
});

// Middleware para hash da senha antes de salvar
userSchema.pre('save', async function(next) {
    if(!this.isModified('password')) return next()
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Método para comparar a senha
userSchema.methods.comparePassword = async function (possiblePassword){
    return await bcrypt.compare(possiblePassword, this.password);
};

// Gerar o token JWT
userSchema.methods.generateAuthToken = function() {
    return jwt.sign({
        userId: this._id,
        email: this.email,
        role: this.role
    }, process.env.JWT_SECRET, { expiresIn: '1h'
    })
}

module.exports = mongoose.model('User', userSchema);