import { z } from "zod";
export const COMP_NAME = "QuizlixTrailer";

export const CompositionProps = z.object({
  brandName: z.string(),
  tagline: z.string(),
  featureLines: z.array(z.string()),
  cta: z.string(),
  url: z.string(),
});

export const defaultMyCompProps: z.infer<typeof CompositionProps> = {
  brandName: "Quizlix",
  tagline: "Lightning-fast trivia battles.",
  featureLines: [
    "Spin up quizzes in seconds",
    "Challenge friends live",
    "Rise on the global leaderboard",
  ],
  cta: "Play now on quizlix.app",
  url: "quizlix.app",
};

export const DURATION_IN_FRAMES = 200;
export const VIDEO_WIDTH = 1280;
export const VIDEO_HEIGHT = 720;
export const VIDEO_FPS = 30;
