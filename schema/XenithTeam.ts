import mongoose, { Schema, Document, Types } from "mongoose";

export interface IXenithMember {
  name: string;
  email: string;
}

export interface IXenithTeam extends Document {
  teamName: string;
  leaderName: string;
  leaderEmail: string;
  members: IXenithMember[];
  routeId: Types.ObjectId;
  routeCode: string;
  event: "xenith";
  currentLevel: number;
  status: "pending" | "active" | "completed" | "disqualified";
  questionLevel?: number | null;
  questionUnlockedFor?: string | null;
  questionUnlockedAt?: Date | null;
  cooldownUntil?: Date | null;
  startedAt: Date;
  completed: boolean;
  completedAt?: Date | null;
  rank?: number;
}

const XenithMemberSchema = new Schema<IXenithMember>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
  },
  { _id: false },
);

const XenithTeamSchema = new Schema<IXenithTeam>(
  {
    teamName: {
      type: String,
      required: true,
      trim: true,
    },
    leaderName: {
      type: String,
      required: true,
      trim: true,
    },
    leaderEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    members: {
      type: [XenithMemberSchema],
      validate: [
        {
          validator: function (members: IXenithMember[]) {
            return members.length >= 1 && members.length <= 4;
          },
          message: "Team must contain between 1 and 4 members",
        },
        {
          validator: function (members: IXenithMember[]) {
            const emails = members.map((m) => m.email);
            return emails.length === new Set(emails).size;
          },
          message: "Duplicate member emails are not allowed",
        },
      ],
    },
    routeId: {
      type: Schema.Types.ObjectId,
      ref: "XenithRoute",
      required: true,
    },
    routeCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    event: {
      type: String,
      enum: ["xenith"],
      default: "xenith",
    },
    currentLevel: {
      type: Number,
      default: 1,
      min: 1,
    },
    status: {
      type: String,
      enum: ["pending", "active", "completed", "disqualified"],
      default: "pending",
    },
    questionLevel: {
      type: Number,
      default: null,
    },
    questionUnlockedFor: {
      type: String,
      default: null,
      lowercase: true,
      trim: true,
    },
    questionUnlockedAt: {
      type: Date,
      default: null,
    },
    cooldownUntil: {
      type: Date,
      default: null,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    completedAt: {
      type: Date,
      default: null,
    },
    rank: {
      type: Number,
      default: null,
    },
  },
  {
    timestamps: true,
    collection: "xenith_teams",
  },
);

XenithTeamSchema.index({ "members.email": 1 });
XenithTeamSchema.index({ status: 1, currentLevel: -1, completedAt: 1 });

export default mongoose.models.XenithTeam ||
  mongoose.model<IXenithTeam>("XenithTeam", XenithTeamSchema);
