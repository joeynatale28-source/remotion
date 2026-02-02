import { z } from "zod";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont, fontFamily } from "@remotion/google-fonts/Inter";
import React, { useMemo } from "react";
import { CompositionProps } from "../../types/constants";

loadFont("normal", {
  subsets: ["latin"],
  weights: ["400", "700"],
});

const container: React.CSSProperties = {
  backgroundColor: "#0a071a",
  color: "white",
  fontFamily,
};

const center: React.CSSProperties = {
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
};

const glow: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  backgroundImage:
    "radial-gradient(circle at 20% 20%, rgba(108, 92, 246, 0.5), transparent 45%), radial-gradient(circle at 80% 25%, rgba(0, 212, 255, 0.35), transparent 40%), radial-gradient(circle at 50% 80%, rgba(255, 90, 203, 0.25), transparent 40%)",
  opacity: 0.9,
};

const badge: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  padding: "8px 20px",
  borderRadius: 999,
  border: "1px solid rgba(255, 255, 255, 0.2)",
  background: "rgba(255, 255, 255, 0.08)",
  fontSize: 18,
  letterSpacing: 2,
  textTransform: "uppercase",
  marginBottom: 24,
};

export const Main = ({
  brandName,
  tagline,
  featureLines,
  cta,
  url,
}: z.infer<typeof CompositionProps>) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const introDuration = 70;
  const featuresDuration = 70;
  const ctaDuration = 60;
  const featuresStart = introDuration;
  const ctaStart = featuresStart + featuresDuration;

  const introProgress = spring({
    fps,
    frame,
    config: {
      damping: 200,
    },
    durationInFrames: introDuration,
  });

  const introOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });
  const introScale = interpolate(introProgress, [0, 1], [0.92, 1]);

  const headingStyle: React.CSSProperties = useMemo(() => {
    return {
      fontSize: 100,
      fontWeight: 700,
      letterSpacing: 2,
      textTransform: "uppercase",
      textShadow: "0 10px 40px rgba(108, 92, 246, 0.35)",
    };
  }, []);

  const taglineStyle: React.CSSProperties = useMemo(() => {
    return {
      fontSize: 32,
      fontWeight: 400,
      opacity: 0.9,
      marginTop: 16,
    };
  }, []);

  const featureStyle: React.CSSProperties = useMemo(() => {
    return {
      fontSize: 36,
      fontWeight: 600,
      marginBottom: 16,
    };
  }, []);

  const ctaStyle: React.CSSProperties = useMemo(() => {
    return {
      fontSize: 58,
      fontWeight: 700,
      marginBottom: 16,
    };
  }, []);

  const urlStyle: React.CSSProperties = useMemo(() => {
    return {
      fontSize: 26,
      letterSpacing: 2,
      textTransform: "uppercase",
      color: "rgba(255, 255, 255, 0.72)",
    };
  }, []);

  return (
    <AbsoluteFill style={container}>
      <div style={glow} />
      <Sequence durationInFrames={introDuration}>
        <AbsoluteFill style={center}>
          <div style={{ opacity: introOpacity, transform: `scale(${introScale})` }}>
            <div style={badge}>{url}</div>
            <div style={headingStyle}>{brandName}</div>
            <div style={taglineStyle}>{tagline}</div>
          </div>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={featuresStart} durationInFrames={featuresDuration}>
        <AbsoluteFill style={center}>
          <div>
            {featureLines.map((line, index) => {
              const itemOpacity = interpolate(
                frame,
                [featuresStart + index * 10, featuresStart + 20 + index * 10],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              );
              const translateY = interpolate(
                frame,
                [featuresStart + index * 10, featuresStart + 20 + index * 10],
                [18, 0],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              );
              return (
                <div
                  key={line}
                  style={{
                    ...featureStyle,
                    opacity: itemOpacity,
                    transform: `translateY(${translateY}px)`,
                  }}
                >
                  {line}
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={ctaStart} durationInFrames={ctaDuration}>
        <AbsoluteFill style={center}>
          <div>
            <div
              style={{
                ...ctaStyle,
                transform: `scale(${interpolate(
                  frame,
                  [ctaStart, ctaStart + 20],
                  [0.95, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  },
                )})`,
              }}
            >
              {cta}
            </div>
            <div style={urlStyle}>{url}</div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
