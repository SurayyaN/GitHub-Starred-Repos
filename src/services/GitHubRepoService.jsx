const Base_URL = "https://api.github.com/search/repositories";

export const getRepos = async (createdDate, currentPage) => {
  const response = await fetch(
    `${Base_URL}?q=created:>${createdDate}&sort=stars&order=desc&page=${currentPage}`
  );
  const data = response.json();
  return data;
};
