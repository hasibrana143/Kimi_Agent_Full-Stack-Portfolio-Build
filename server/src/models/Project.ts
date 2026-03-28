import { Schema, model } from "mongoose";

const projectSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  tech: [{ type: String }],
  liveUrl: { type: String },
  githubUrl: { type: String },
  order: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export const Project = model("Project", projectSchema);
