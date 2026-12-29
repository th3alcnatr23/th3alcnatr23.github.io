# My portfolio

**Live site:** https://th3alcnatr23.github.io

## What each file does

| File | Purpose |
|---|---|
| `info.js` | My name, bio, links, highlights, projects, certifications |
| `blog.html` | Blog posts and the Blog page name (`MY_NAME`) |
| `style.css` | Colors and fonts |
| `site.js` | Puts the info from `info.js` onto the pages |
| `index.html` | Home page |
| `about.html`, `highlights.html`, `projects.html`, `certifications.html` | Full pages |

## How to edit

1. Open the file on GitHub and click the pencil icon.
2. Make the change and click **Commit changes**.
3. Wait a few minutes, then press Ctrl + F5 on the site.

## Add a highlight, project or certification

In `info.js`, paste inside the matching list. The first three show on the home page.

```js
{ title: "Title", date: "2026", text: "One short line.", url: "" },
```

The lists are `achievements` (shown as Highlights), `projects` and `certifications`.

## Add a blog post

In `blog.html`, paste right after `const POSTS = [`:

```js
{
  date: "2027-01-10",
  title: "Post title",
  url: "posts/post-title.html",
  text: `Write the post here.`
},
```

Create the linked page in `posts/` as well. Copy one of the existing post pages and update its title, date and content.

Shortcut: https://th3alcnatr23.github.io/blog.html?edit, then **+ Add a post**.

## Add a photo

Upload the image with **Add file > Upload files**, then set `photo: "me.jpg",` in `info.js`. Capital letters must match.

## If something breaks

- Blank or half-empty page: look for a missing quote, comma, bracket or backtick.
- Press F12 and open **Console** to see the file and line with the error.
- To undo, open the file, click **History**, copy the last good version and paste it back.

## If I change my username or add a domain

- New username: rename this repository to `newusername.github.io` and update the links here.
- Custom domain: in `site.js` (if it has the edit button) and `blog.html`, replace `location.hostname.split(".")[0]` with `"my-github-username"`.
