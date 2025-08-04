import RepoCard from "./RepoCard";
import InfiniteScroll from "react-infinite-scroll-component";
import "./css/RepoList.css";

function RepoList({ repos, isLoading, loadMore }) {
  const onNext = () => {
    loadMore?.();
  };

  return isLoading ? (
    <p>Loading..</p>
  ) : (
    <div>
      <InfiniteScroll
        dataLength={repos?.items.length}
        next={onNext}
        hasMore={repos?.incomplete_results}
        loader={<p>Loading..</p>}
      >
        <h1>Trending Repos</h1>
        <ul className="list-group">
          {repos?.items?.map((item) => (
            <RepoCard repo={item} key={item.id} />
          ))}
        </ul>
      </InfiniteScroll>
    </div>
  );
}

export default RepoList;
