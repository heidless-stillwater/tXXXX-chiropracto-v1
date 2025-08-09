"use server";

import { generateChiropracticTips } from "@/ai/flows/generate-chiropractic-tips";
import { z } from "zod";

const schema = z.object({
  topic: z.string().min(3, "Topic must be at least 3 characters long.").max(50, "Topic must be 50 characters or less."),
});

export type FormState = {
  message: string;
  tips?: string[];
  fields?: Record<string, string>;
  issues?: string[];
};

export async function getAITipsAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = schema.safeParse({
    topic: formData.get("topic"),
  });

  if (!validatedFields.success) {
    const issues = validatedFields.error.issues.map((issue) => issue.message);
    return {
      message: "Validation failed. Please check the fields.",
      fields: {
        topic: formData.get("topic")?.toString() ?? "",
      },
      issues,
    };
  }

  try {
    const result = await generateChiropracticTips({ topic: validatedFields.data.topic });
    if (result.tips && result.tips.length > 0) {
      return {
        message: "success",
        tips: result.tips,
      };
    } else {
      return {
        message: "No tips were generated for this topic. Please try a different one.",
      };
    }
  } catch (error) {
    console.error(error);
    return {
      message: "An unexpected error occurred on the server. Please try again later.",
    };
  }
}
