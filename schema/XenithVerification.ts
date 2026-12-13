import mongoose, { Schema, Document, Types } from "mongoose";

export interface IXenithVerification extends Document {
  teamId: Types.ObjectId;
  routeId: Types.ObjectId;
  memberEmail: string;
  scannedRoute: string;
  level: number;
  event: "xenith";
  isValid: boolean;
  verifiedAt: Date;
}

const XenithVerificationSchema = new Schema<IXenithVerification>(
  {
    teamId: {
      type: Schema.Types.ObjectId,
      ref: "XenithTeam",
      required: true,
      index: true,
    },
    routeId: {
      type: Schema.Types.ObjectId,
      ref: "XenithRoute",
      required: true,
    },
    memberEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    scannedRoute: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    level: {
      type: Number,
      required: true,
      min: 1,
      index: true,
    },
    event: {
      type: String,
      enum: ["xenith"],
      default: "xenith",
    },
    isValid: {
      type: Boolean,
      default: true,
    },
    verifiedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
    collection: "xenith_verifications",
  },
);

XenithVerificationSchema.index(
  {
    teamId: 1,
    memberEmail: 1,
    level: 1,
  },
  {
    unique: true,
  },
);

XenithVerificationSchema.index({ teamId: 1, level: 1, verifiedAt: 1 });

export default mongoose.models.XenithVerification ||
  mongoose.model<IXenithVerification>(
    "XenithVerification",
    XenithVerificationSchema,
  );
