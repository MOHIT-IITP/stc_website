import mongoose, { Schema, Document } from "mongoose";

export interface IXenithEventSettings extends Document {
  techHuntActive: boolean;
  cooldownDuration: number;
  maxAttemptsPerMinute: number;
  event: "xenith";
  eventStartedAt?: Date | null;
}

const XenithEventSettingsSchema = new Schema<IXenithEventSettings>(
  {
    techHuntActive: {
      type: Boolean,
      default: false,
    },
    cooldownDuration: {
      type: Number,
      default: 60,
    },
    maxAttemptsPerMinute: {
      type: Number,
      default: 10,
    },
    event: {
      type: String,
      enum: ["xenith"],
      default: "xenith",
    },
    eventStartedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    collection: "xenith_event_settings",
  },
);

export default mongoose.models.XenithEventSettings ||
  mongoose.model<IXenithEventSettings>(
    "XenithEventSettings",
    XenithEventSettingsSchema,
  );
