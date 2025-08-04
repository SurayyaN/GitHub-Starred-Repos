import { useState, useEffect } from "react";
import RepoList from "./components/RepoList";
import { getRepos } from "./services/GitHubRepoService";
import { GetBackdatedDate } from "./tools/dateTools";

function App() {
  const [repos, setRepos] = useState({
    total_count: 0,
    items: [],
    incomplete_results: false,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const handleFetchedRepos = () => {
    try {
      const fetchItems = async () => {
        setError(false);
        setLoading(true);

        const createdDate = GetBackdatedDate(new Date(), 10);
        const data = await getRepos(createdDate, currentPage);

        setRepos((prev) => ({
          ...prev,
          ...data,
        }));
        setLoading(false);
      };
      fetchItems();
    } catch (error) {
      setError(true);
      console.log(error.message);
    }
  };

  useEffect(() => {
    handleFetchedRepos();
  }, [currentPage]);

  const loadMore = () => {
    repos.incomplete_results && setCurrentPage((prev) => (prev += 1));
  };

  return (
    !error && <RepoList repos={repos} isLoading={loading} loadMore={loadMore} />
  );
}

export default App;
