import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchTopHeadlines } from "../../api/newsApi";
import NewsCard from "./NewsCard";
import { Grid, Typography } from "@mui/material";

const TopHeadlines = () => {
  const { data, isLoading, error } = useQuery(["topHeadlines"], () =>
    fetchTopHeadlines({ country: "us" })
  );

  if (isLoading) return <Typography>Loading...</Typography>;
  if (error) return <Typography>Error fetching data</Typography>;

  return (
    <Grid container spacing={2}>
      {data.articles.map((article) => (
        <Grid item xs={12} sm={6} md={4} key={article.url}>
          <NewsCard article={article} />
        </Grid>
      ))}
    </Grid>
  );
};

export default TopHeadlines;
