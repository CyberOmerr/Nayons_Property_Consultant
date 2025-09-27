const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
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
    }
  },
  agent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  property: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property'
  },
  type: {
    type: String,
    required: true,
    enum: ['property-viewing', 'consultation', 'meeting', 'call', 'video-call'],
    default: 'property-viewing'
  },
  status: {
    type: String,
    enum: ['scheduled', 'confirmed', 'in-progress', 'completed', 'cancelled', 'rescheduled', 'no-show'],
    default: 'scheduled'
  },
  scheduledDate: {
    type: Date,
    required: true
  },
  duration: {
    type: Number,
    default: 60, // in minutes
    min: 15,
    max: 480
  },
  location: {
    type: {
      type: String,
      enum: ['office', 'property', 'virtual', 'client-location'],
      default: 'office'
    },
    address: String,
    coordinates: {
      lat: Number,
      lng: Number
    },
    meetingLink: String, // For virtual meetings
    notes: String
  },
  purpose: {
    type: String,
    required: true,
    trim: true
  },
  agenda: [String],
  notes: {
    type: String,
    trim: true
  },
  outcome: {
    type: String,
    enum: ['interested', 'not-interested', 'follow-up-required', 'deal-closed', 'no-decision'],
    default: null
  },
  followUpRequired: {
    type: Boolean,
    default: false
  },
  followUpDate: Date,
  followUpNotes: String,
  reminders: [{
    type: {
      type: String,
      enum: ['email', 'sms', 'whatsapp', 'call']
    },
    sentAt: Date,
    status: {
      type: String,
      enum: ['pending', 'sent', 'delivered', 'failed']
    }
  }],
  googleCalendarEventId: String,
  source: {
    type: String,
    enum: ['website', 'phone', 'whatsapp', 'email', 'walk-in', 'referral'],
    default: 'website'
  },
  cancellation: {
    reason: String,
    cancelledBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    cancelledAt: Date,
    refundRequired: {
      type: Boolean,
      default: false
    }
  },
  rescheduleHistory: [{
    from: Date,
    to: Date,
    reason: String,
    rescheduledBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    rescheduledAt: {
      type: Date,
      default: Date.now
    }
  }],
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
  isRecurring: {
    type: Boolean,
    default: false
  },
  recurringPattern: {
    frequency: {
      type: String,
      enum: ['daily', 'weekly', 'monthly']
    },
    interval: Number,
    endDate: Date,
    occurrences: Number
  }
}, {
  timestamps: true
});

// Indexes
appointmentSchema.index({ agent: 1 });
appointmentSchema.index({ property: 1 });
appointmentSchema.index({ 'client.email': 1 });
appointmentSchema.index({ 'client.phone': 1 });
appointmentSchema.index({ scheduledDate: 1 });
appointmentSchema.index({ status: 1 });
appointmentSchema.index({ type: 1 });
appointmentSchema.index({ googleCalendarEventId: 1 });

// Virtual for time until appointment
appointmentSchema.virtual('timeUntilAppointment').get(function() {
  const now = new Date();
  const appointmentTime = new Date(this.scheduledDate);
  return Math.floor((appointmentTime - now) / (1000 * 60 * 60 * 24)); // days
});

// Virtual for appointment duration in hours
appointmentSchema.virtual('durationInHours').get(function() {
  return this.duration / 60;
});

// Method to confirm appointment
appointmentSchema.methods.confirm = function() {
  this.status = 'confirmed';
  return this.save();
};

// Method to cancel appointment
appointmentSchema.methods.cancel = function(reason, cancelledBy) {
  this.status = 'cancelled';
  this.cancellation = {
    reason,
    cancelledBy,
    cancelledAt: new Date()
  };
  return this.save();
};

// Method to reschedule appointment
appointmentSchema.methods.reschedule = function(newDate, reason, rescheduledBy) {
  this.rescheduleHistory.push({
    from: this.scheduledDate,
    to: newDate,
    reason,
    rescheduledBy,
    rescheduledAt: new Date()
  });
  
  this.scheduledDate = newDate;
  this.status = 'rescheduled';
  return this.save();
};

// Method to mark as completed
appointmentSchema.methods.complete = function(outcome, notes) {
  this.status = 'completed';
  this.outcome = outcome;
  if (notes) {
    this.notes = notes;
  }
  return this.save();
};

// Method to add reminder
appointmentSchema.methods.addReminder = function(type) {
  this.reminders.push({
    type,
    status: 'pending'
  });
  return this.save();
};

// Method to mark reminder as sent
appointmentSchema.methods.markReminderSent = function(type) {
  const reminder = this.reminders.find(r => r.type === type && r.status === 'pending');
  if (reminder) {
    reminder.status = 'sent';
    reminder.sentAt = new Date();
  }
  return this.save();
};

// Pre-save middleware
appointmentSchema.pre('save', function(next) {
  // Auto-generate agenda based on appointment type
  if (this.isNew && !this.agenda.length) {
    switch (this.type) {
      case 'property-viewing':
        this.agenda = [
          'Property tour',
          'Discuss features and amenities',
          'Answer questions',
          'Discuss pricing and terms',
          'Next steps'
        ];
        break;
      case 'consultation':
        this.agenda = [
          'Understand requirements',
          'Market analysis',
          'Property recommendations',
          'Investment advice',
          'Action plan'
        ];
        break;
      case 'meeting':
        this.agenda = [
          'Review requirements',
          'Discuss options',
          'Address concerns',
          'Plan next steps'
        ];
        break;
    }
  }
  
  // Set default location based on type
  if (this.isNew && !this.location.type) {
    if (this.type === 'video-call') {
      this.location.type = 'virtual';
    } else if (this.property) {
      this.location.type = 'property';
    }
  }
  
  next();
});

// Static method to get appointments for date range
appointmentSchema.statics.getAppointmentsForDateRange = function(agentId, startDate, endDate) {
  return this.find({
    agent: agentId,
    scheduledDate: {
      $gte: startDate,
      $lte: endDate
    },
    status: { $nin: ['cancelled'] }
  }).populate('property', 'title location price images').sort({ scheduledDate: 1 });
};

// Static method to check for conflicts
appointmentSchema.statics.checkConflicts = function(agentId, startTime, duration) {
  const endTime = new Date(startTime.getTime() + duration * 60000);
  
  return this.find({
    agent: agentId,
    status: { $nin: ['cancelled', 'completed'] },
    $or: [
      {
        scheduledDate: { $lt: endTime },
        $expr: {
          $gte: [
            { $add: ['$scheduledDate', { $multiply: ['$duration', 60000] }] },
            startTime
          ]
        }
      }
    ]
  });
};

module.exports = mongoose.model('Appointment', appointmentSchema);
