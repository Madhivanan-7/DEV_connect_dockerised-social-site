import mongoose, { Document, Schema } from 'mongoose';

interface IExperience {
  title: string;
  company: string;
  from: Date;
  to?: Date;
}

interface IEducation {
  school: string;
  degree: string;
  fieldOfStudy: string;
  from: Date;
  to?: Date;
}

export interface IProfile extends Document {
  userId: string;
  bio?: string;
  skills: string[];
  location?: string;
  github?: string;
  website?: string;
  experience: IExperience[];
  education: IEducation[];
  createdAt: Date;
}

const profileSchema = new Schema<IProfile>(
  {
    userId: { type: String, required: true, unique: true },
    bio: String,
    skills: { type: [String], default: [] },
    location: String,
    github: String,
    website: String,
    experience: [
      {
        title: String,
        company: String,
        from: Date,
        to: Date
      }
    ],
    education: [
      {
        school: String,
        degree: String,
        fieldOfStudy: String,
        from: Date,
        to: Date
      }
    ]
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

export default mongoose.model<IProfile>('Profile', profileSchema);
