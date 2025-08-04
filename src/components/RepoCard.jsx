import "./css/RepoCard.css";
import starLogo from "./css/star-silhouette.png";

function RepoCard({ repo }) {
  return (
    <li className="list-group-item list-group-item-dark">
      <div className="repo">
        <a href={repo.html_url} className="repo-name link-opacity-50-hover">
          {repo.name}
        </a>
        <p className="repo-description">{repo.description}</p>
        <div className="repo-details-container">
          <div className="float-details">
            <img className="repo-avatar" src={repo.owner.avatar_url}></img>
            <a href={repo.owner.html_url}>{repo.owner.login}</a>
          </div>
          <div className="float-details">
            <img className="repo-avatar" src={starLogo}></img>
            <a href={repo.stargazers_url}>{repo.stargazers_count}</a>
          </div>
        </div>
      </div>
    </li>
  );
}

export default RepoCard;
