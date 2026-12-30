async function getUser() {
  try {
    const res = await fetch("https://api.github.com/users/octocat");
    console.log(await res.json());
  } catch (e) { console.error(e); }
}
getUser();
