import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardMedia,
  Typography,
} from "@mui/material";

const NewsCard = ({ article }) => {
  return (
    <Card sx={{ maxWidth: 345 }}>
      {article.urlToImage && (
        <CardMedia
          component="img"
          height="140"
          image={article.urlToImage}
          alt={article.title}
        />
      )}
      <CardHeader title={article.title} subheader={article.source.name} />
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          {article.description || "No description available."}
        </Typography>
        <Typography variant="caption" display="block" gutterBottom>
          {new Date(article.publishedAt).toLocaleDateString()}
        </Typography>
        <a href={article.url} target="_blank" rel="noopener noreferrer">
          Read more
        </a>
      </CardContent>
    </Card>
  );
};

export default NewsCard;
