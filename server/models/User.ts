import mongoose, { Schema, type Document, type Model } from 'mongoose';
import { INTEREST_OPTIONS, type InterestOption } from '@/data/content';
import {
  DEFAULT_TIMEZONE,
  ENQUIRY_FIELD_LIMITS,
  USER_STATUSES,
  type UserStatus,
} from '@/server/config/constants';

export interface IUser extends Document {
  name: string;
  email: string;
  organisation?: string;
  country: string;
  latestInterest?: InterestOption;
  timezone: string;
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: ENQUIRY_FIELD_LIMITS.nameMin,
      maxlength: ENQUIRY_FIELD_LIMITS.nameMax,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: ENQUIRY_FIELD_LIMITS.emailMax,
    },
    organisation: {
      type: String,
      required: false,
      trim: true,
      maxlength: ENQUIRY_FIELD_LIMITS.organisationMax,
    },
    country: {
      type: String,
      required: true,
      trim: true,
      minlength: ENQUIRY_FIELD_LIMITS.countryMin,
      maxlength: ENQUIRY_FIELD_LIMITS.countryMax,
    },
    latestInterest: {
      type: String,
      required: false,
      enum: INTEREST_OPTIONS,
    },
    timezone: {
      type: String,
      required: true,
      trim: true,
      default: DEFAULT_TIMEZONE,
    },
    status: {
      type: String,
      enum: USER_STATUSES,
      default: 'ACTIVE',
    },
  },
  {
    timestamps: true,
    autoIndex: process.env.NODE_ENV !== 'production',
  },
);

UserSchema.index({ createdAt: -1 });
UserSchema.index({ country: 1 });
UserSchema.index({ latestInterest: 1 }, { sparse: true });

const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
