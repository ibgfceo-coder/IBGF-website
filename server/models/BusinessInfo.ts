import mongoose, { Schema, type Document, type Model } from "mongoose";
import { INTEREST_OPTIONS, type InterestOption } from "@/data/content";
import { ENQUIRY_FIELD_LIMITS } from "@/server/config/constants";

export interface IBusinessInfo extends Document {
  userId: mongoose.Types.ObjectId;
  organisation?: string;
  country: string;
  interest: InterestOption;
  message: string;
  consent: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BusinessInfoSchema = new Schema<IBusinessInfo>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "User",
      index: true,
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
    interest: {
      type: String,
      required: true,
      enum: INTEREST_OPTIONS,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: ENQUIRY_FIELD_LIMITS.messageMin,
      maxlength: ENQUIRY_FIELD_LIMITS.messageMax,
    },
    consent: {
      type: Boolean,
      required: true,
    },
  },
  {
    timestamps: true,
    autoIndex: process.env.NODE_ENV !== "production",
  },
);

BusinessInfoSchema.index({ createdAt: -1 });
BusinessInfoSchema.index({ userId: 1, createdAt: -1 });
BusinessInfoSchema.index({ interest: 1, createdAt: -1 });

const BusinessInfo: Model<IBusinessInfo> =
  mongoose.models.BusinessInfo ||
  mongoose.model<IBusinessInfo>(
    "BusinessInfo",
    BusinessInfoSchema,
    "business_infos",
  );

export default BusinessInfo;
