import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

function ResultCard({ result }) {
  if (!result) return null;

  const cancer = result.class === "malignant";

  return (
    <Card style={{ marginTop: "20px", background: "#222", color: "white" }}>
      <CardContent>
        <Typography variant="h5">
          Prediction: {result.class.toUpperCase()}
        </Typography>

        <Typography>
          Confidence: {(result.confidence * 100).toFixed(2)}%
        </Typography>

        <Typography
          style={{ color: cancer ? "red" : "lightgreen", marginTop: "10px" }}
        >
          Cancer Risk: {cancer ? "YES ❌" : "NO ✅"}
        </Typography>

        {result.probabilities && (
          <>
            <Typography variant="h6" style={{ marginTop: "10px" }}>
              Probabilities:
            </Typography>
            {result.probabilities.map((p, i) => (
              <Typography key={i}>
                {["benign", "malignant", "normal"][i]}: {(p * 100).toFixed(2)}%
              </Typography>
            ))}
          </>
        )}
      </CardContent>
    </Card>
  );
}

export default ResultCard;