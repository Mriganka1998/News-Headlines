import React, { useState, useEffect } from "react";
import { Container, Grid, Typography, Pagination, Stack } from "@mui/material";
import TopicFilter from "./components/ui/TopicFilter";
import NewsCard from "./components/news/NewsCard";
import { useSelector } from "react-redux";
import { fetchEverythingNews } from "./api/functions/newsApi";
import useDebounce from "./hooks/useDebounce";

const App = () => {
  const topic = useSelector((state) => state.topic);
  const [articles, setArticles] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const debouncedTopic = useDebounce(topic, 500);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchEverythingNews(debouncedTopic, page, pageSize);
        if (data?.articles && Array.isArray(data.articles)) {
          setArticles(data.articles);
          setTotalResults(data.totalResults);
        } else {
          setArticles([]);
          setTotalResults(0);
        }
      } catch (error) {
        console.error("Failed to fetch news:", error);
        setArticles([]);
        setTotalResults(0);
      }
    };
    fetchData();
  }, [debouncedTopic, page]);

  const totalPages = Math.ceil(Math.min(totalResults, 100) / pageSize);

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        News Headlines
      </Typography>
      <TopicFilter />
      <Grid container spacing={2}>
        {articles.map((article, index) => (
          <Grid item xs={12} sm={6} md={4} key={article.url || index}>
            <NewsCard article={article} />
          </Grid>
        ))}
      </Grid>
      <Stack spacing={2} sx={{ mt: 3, mb: 5 }} alignItems="center">
        <Pagination
          count={totalPages}
          page={page}
          onChange={(event, value) => setPage(value)}
          variant="outlined"
          shape="rounded"
        />
      </Stack>
    </Container>
  );
};

export default App;
