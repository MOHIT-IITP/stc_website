import mongoose, { Schema, Document } from "mongoose";

export interface IXenithLevel {
  level: number;
  route: string;
  clue: string;
  question: string;
  answer: string[];
  imageUrl?: string | null;
}

export interface IXenithRoute extends Document {
  routeCode: string;
  levels: IXenithLevel[];
  totalLevels: number;
  event: "xenith";
}

const XenithLevelSchema = new Schema<IXenithLevel>(
  {
    level: {
      type: Number,
      required: true,
      min: 1,
    },
    route: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    clue: {
      type: String,
      required: true,
      trim: true,
    },
    question: {
      type: String,
      required: true,
      trim: true,
    },
    answer: {
      type: [String],
      required: true,
    },
    imageUrl: {
      type: String,
      required: false,
      trim: true,
      default: null,
    },
  },
  { _id: false },
);

const XenithRouteSchema = new Schema<IXenithRoute>(
  {
    routeCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    levels: {
      type: [XenithLevelSchema],
      validate: {
        validator: function (levels: IXenithLevel[]) {
          return levels.length > 0;
        },
        message: "Route must contain at least one level",
      },
    },
    totalLevels: {
      type: Number,
      required: true,
      default: 0,
    },
    event: {
      type: String,
      enum: ["xenith"],
      default: "xenith",
    },
  },
  {
    timestamps: true,
    collection: "xenith_routes",
  },
);

XenithRouteSchema.pre("save", function () {
  this.totalLevels = this.levels.length;
});

export default mongoose.models.XenithRoute ||
  mongoose.model<IXenithRoute>("XenithRoute", XenithRouteSchema);
