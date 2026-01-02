const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const SubscriptionSchema = new mongoose.Schema({
  isActive: {
    type: Boolean,
    default: false
  },
  plan: {
    type: String,
    enum: ["monthly", "yearly", "trial"],
    default: null
  },
  startDate: {
    type: Date,
    default: null
  },
  expiresAt: {
    type: Date,
    default: null
  },
  paymentProvider: {
    type: String,
    enum: ["razorpay", "stripe", "none"],
    default: "none"
  },
  transactionId: {
    type: String,
    default: null
  }
});

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: {
      type: String,
      unique: true
    },
    password: String,
    role: {
      type: String,
      enum: ["student", "instructor", "admin"],
      required: true
    },
    signupDate: {
      type: Date,
      default: Date.now
    },
    lastLogin: {
      type: Date,
      default: Date.now
    },
    loginCount: {
      type: Number,
      default: 0
    },
    instructorProfile: {
      experience: String,
      specialization: String,
      documents: [String],
      isApproved: {
        type: Boolean,
        default: false
      },
      approvedAt: Date
    },
    subscription: {
      type: SubscriptionSchema,
      default: () => ({})
    }
  },
  { timestamps: true }
);

// Hash password before saving
UserSchema.pre('save', async function() {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12);
});

// Compare password method
UserSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);