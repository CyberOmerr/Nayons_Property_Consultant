const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
  property: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: true
  },
  client: {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    country: {
      type: String,
      default: 'Pakistan'
    },
    isOverseas: {
      type: Boolean,
      default: false
    }
  },
  agent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['general', 'viewing', 'price', 'financing', 'investment', 'rental'],
    default: 'general'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['new', 'contacted', 'viewing-scheduled', 'negotiating', 'closed-won', 'closed-lost', 'follow-up'],
    default: 'new'
  },
  message: {
    type: String,
    required: true,
    trim: true
  },
  budget: {
    min: Number,
    max: Number,
    currency: {
      type: String,
      default: 'PKR'
    }
  },
  timeline: {
    type: String,
    enum: ['immediate', '1-month', '3-months', '6-months', '1-year', 'flexible']
  },
  source: {
    type: String,
    enum: ['website', 'whatsapp', 'phone', 'email', 'referral', 'social-media', 'walk-in'],
    default: 'website'
  },
  notes: [{
    text: String,
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  followUp: {
    scheduledDate: Date,
    completedDate: Date,
    notes: String,
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  attachments: [{
    name: String,
    url: String,
    type: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  tags: [String],
  isRead: {
    type: Boolean,
    default: false
  },
  readAt: Date,
  respondedAt: Date,
  closedAt: Date
}, {
  timestamps: true
});

// Indexes
inquirySchema.index({ property: 1 });
inquirySchema.index({ agent: 1 });
inquirySchema.index({ 'client.email': 1 });
inquirySchema.index({ 'client.phone': 1 });
inquirySchema.index({ status: 1 });
inquirySchema.index({ priority: 1 });
inquirySchema.index({ type: 1 });
inquirySchema.index({ source: 1 });
inquirySchema.index({ createdAt: -1 });

// Virtual for days since inquiry
inquirySchema.virtual('daysSinceInquiry').get(function() {
  return Math.floor((Date.now() - this.createdAt) / (1000 * 60 * 60 * 24));
});

// Virtual for response time
inquirySchema.virtual('responseTime').get(function() {
  if (this.respondedAt) {
    return Math.floor((this.respondedAt - this.createdAt) / (1000 * 60 * 60));
  }
  return null;
});

// Method to mark as read
inquirySchema.methods.markAsRead = function(userId) {
  this.isRead = true;
  this.readAt = new Date();
  return this.save();
};

// Method to add note
inquirySchema.methods.addNote = function(text, userId) {
  this.notes.push({
    text,
    addedBy: userId,
    addedAt: new Date()
  });
  return this.save();
};

// Method to update status
inquirySchema.methods.updateStatus = function(newStatus, userId) {
  this.status = newStatus;
  
  if (newStatus === 'contacted' && !this.respondedAt) {
    this.respondedAt = new Date();
  }
  
  if (['closed-won', 'closed-lost'].includes(newStatus)) {
    this.closedAt = new Date();
  }
  
  return this.save();
};

// Method to schedule follow-up
inquirySchema.methods.scheduleFollowUp = function(date, notes, assignedTo) {
  this.followUp = {
    scheduledDate: date,
    notes,
    assignedTo,
    completedDate: null
  };
  return this.save();
};

// Method to complete follow-up
inquirySchema.methods.completeFollowUp = function() {
  this.followUp.completedDate = new Date();
  return this.save();
};

// Pre-save middleware
inquirySchema.pre('save', function(next) {
  // Auto-assign priority based on type and source
  if (this.isNew) {
    if (this.type === 'investment' || this.source === 'phone') {
      this.priority = 'high';
    } else if (this.type === 'viewing' || this.client.isOverseas) {
      this.priority = 'medium';
    } else {
      this.priority = 'low';
    }
  }
  next();
});

// Static method to get inquiry statistics
inquirySchema.statics.getStats = function(agentId, dateRange) {
  const match = { agent: agentId };
  
  if (dateRange) {
    match.createdAt = {
      $gte: dateRange.start,
      $lte: dateRange.end
    };
  }
  
  return this.aggregate([
    { $match: match },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 }
      }
    }
  ]);
};

module.exports = mongoose.model('Inquiry', inquirySchema);
