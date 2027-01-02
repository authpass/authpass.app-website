# AuthPass 2.0.0 publication plan

All five posts start as drafts. **Day 0** is the start of the public
2.0.0 rollout. The January dates in the files only set the order in the
[protected preview](https://authpass-new.codeux.design/articles/).
They do not schedule publication. Aim for four days between posts. If a
store is late, move that post and the following ones back together.

## Reading order and release checks

The links below open the protected preview. Use the same paths on
authpass.app when sharing a published article.

| Target | Post and purpose | Check before publishing |
| --- | --- | --- |
| Day 0 | [01 · What’s new in AuthPass 2.0.0](https://authpass-new.codeux.design/articles/authpass-2-0-0/) helps existing users open the same vault and find History. | Compare the final changelog with the post. Refresh downloads, store versions, release history and the tour’s beta wording. Confirm the Google Drive prompt. Check the Windows installer and Chrome requirements. |
| Day 4 | [02 · Move your passwords to AuthPass](https://authpass-new.codeux.design/articles/import-passwords/) walks through conflicting passwords. | Try a CSV with a duplicate and a changed password. Check the video and the export in Bitwarden and a browser. Use synthetic data and delete the CSV. |
| Day 8 | [03 · Two accounts, one Android sign-in screen](https://authpass-new.codeux.design/articles/android-autofill/) shows when to share once or remember a choice. | Wait for Google Play 2.0.0. Try saving a login, updating it and revoking an app’s permission. Update the linked Android help page’s older confirmation and save instructions before launch. |
| Day 12 | [04 · Choose which logins appear on your iPhone or iPad](https://authpass-new.codeux.design/articles/ios-autofill/) sets up a personal vault while leaving a work vault out. | Wait for the iOS App Store rollout. Check the settings paths on iOS 17 and later, vault exclusion and reopening, and a real Safari fill. |
| Day 16 | [05 · Keep your passkeys in your own vault](https://authpass-new.codeux.design/articles/passkeys-in-your-vault/) takes a passkey from phone to Mac. | Wait for both Apple stores. Create a passkey, reopen and sync the vault, then sign in on a Mac with the released builds. Check the Android screenshot against current branding. Only describe Chrome passkeys as available after verifying extension 0.8.0 or later in the store. |

The launch article works with its entry screenshot. Add the launch video
only once the phone scenes are complete and reviewed. Keep the import
video with post 02. Use synthetic accounts and check all media for
notifications, secrets and personal details.

## After the five posts

These wait behind the posts above. Keep the four days between posts here, too.

The help and features pages already mention several servers and **Settings →
Storage accounts** “from 2.0.1”, and they aren’t drafts. Don’t deploy the site
before AuthPass 2.0.1 is in the stores.

| Target | Post and purpose | Check before publishing |
| --- | --- | --- |
| Day 20 | [Two servers, one AuthPass](https://authpass-new.codeux.design/articles/several-servers/) shows how to add a second WebDAV or Nextcloud server and what to do if one moves. | Wait until the version with **Settings → Storage accounts** is in all stores, and compare its number with the post and the help pages. If Google Drive, OneDrive or Dropbox take several accounts by then, say so. |

## Publish one article

1. Review the [blog index](https://authpass-new.codeux.design/articles/)
   and the article on desktop and phone. Refresh the protected site with
   `_tools/deploy_preview.sh --drafts` if needed.
2. Match the article by `slug` in [the blog](web/content/100.articles.blog/).
   The folder numbers reflect when drafts were created. Set `date` to the
   actual publication day and remove `draft: true` only from that article’s
   `_index.yml`. Keep the slug. Link to earlier posts only once they are live.
3. Run `npm test`. Check the article, its cover and links, the blog index,
   `public/articles/feed-rss.xml` and `public/sitemap.xml`. Confirm that
   the remaining drafts are absent. Review the diff in a publication PR.
4. After approval and merge, follow the [production deployment instructions](README.md#deploying-to-httpsauthpassapp).
   Verify the public article and RSS entry before announcing it. A merge
   runs verification only. The site has no timed publication job.
5. Use the launch post for the newsletter and forum announcement. Share
   the specific guide when answering import, AutoFill or passkey questions.
   For links from those channels use `?mtm_campaign=newsletter` or
   `?mtm_campaign=forum`. Review article visits and download clicks separately.
   A download click does not establish that someone installed the app.

Once review is finished, run `_tools/deploy_preview.sh` without the flag
to return the protected site to the production view.
