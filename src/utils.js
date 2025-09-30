export const parseReadmeForImage = (readmeContent, repo) => {
  const imageRegex = /!\[.*?\]\((.*?)\)/;
  const match = readmeContent.match(imageRegex);

  if (match && match[1]) {
    let imageUrl = match[1];
    if (!imageUrl.startsWith('http')) {
      if (imageUrl.startsWith('./')) {
        imageUrl = imageUrl.substring(2);
      }
      imageUrl = `https://raw.githubusercontent.com/${repo.owner.login}/${repo.name}/${repo.default_branch}/${imageUrl}`;
    }
    return imageUrl;
  }
  return null;
};