import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  username: string;
  title?: string;
  bio?: string;
  avatar?: string;
  skills: string[];
  projects: {
    title: string;
    description: string;
    techStack: string[];
    liveUrl?: string;
    githubUrl?: string;
  }[];
  experience: {
    company: string;
    role: string;
    startDate: Date;
    endDate?: Date;
    description?: string;
  }[];
  education: {
    institution: string;
    degree: string;
    startYear: number;
    endYear?: number;
  }[];
  socialLinks: {
    linkedin?: string;
    github?: string;
    twitter?: string;
    portfolio?: string;
  };
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    title: String,
    avatar: String,
    bio: String,
    skills: [String],

    projects: [
      {
        title: String,
        description: String,
        techStack: [String],
        liveUrl: String,
        githubUrl: String
      }
    ],

    experience: [
      {
        company: String,
        role: String,
        startDate: Date,
        endDate: Date,
        description: String
      }
    ],

    education: [
      {
        institution: String,
        degree: String,
        startYear: Number,
        endYear: Number
      }
    ],

    socialLinks: {
      linkedin: String,
      github: String,
      twitter: String,
      portfolio: String
    }
  },
  { timestamps: true }
);

export default mongoose.model<IUser>("User", UserSchema);
