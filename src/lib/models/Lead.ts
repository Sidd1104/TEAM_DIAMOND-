import mongoose, { Schema, Document } from 'mongoose';

export interface ILead extends Document {
  fullName: string;
  email: string;
  mobile: string;
  city: string;
  course: 'BCA' | 'MCA' | 'BBA' | 'MBA' | 'Other';
  mode: 'Online' | 'Offline';
  queryType: 'Admission' | 'Fees' | 'Eligibility' | 'Scholarship' | 'Hostel' | 'Other';
  message?: string;
  status: 'New' | 'Contacted' | 'Converted' | 'Closed';
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema: Schema = new Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    mobile: { type: String, required: true },
    city: { type: String, required: true },
    course: {
      type: String,
      enum: ['BCA', 'MCA', 'BBA', 'MBA', 'Other'],
      required: true,
    },
    mode: {
      type: String,
      enum: ['Online', 'Offline'],
      required: true,
    },
    queryType: {
      type: String,
      enum: ['Admission', 'Fees', 'Eligibility', 'Scholarship', 'Hostel', 'Other'],
      required: true,
    },
    message: { type: String },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Converted', 'Closed'],
      default: 'New',
    },
  },
  { timestamps: true }
);

export default mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema);
