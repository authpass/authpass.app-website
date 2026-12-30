package app.authpass.website

import com.fasterxml.jackson.dataformat.yaml.YAMLMapper
import com.dc2f.common.contentdef.ResizeConfig
import com.dc2f.loader.ContentDefPropertyReflectionPrimitive
import com.dc2f.loader.ContentDefReflection
import com.dc2f.loader.PrimitiveType
import org.jsoup.Jsoup
import org.jsoup.nodes.Document
import org.jsoup.parser.Parser
import java.io.File
import java.net.URI
import java.security.MessageDigest
import java.time.ZonedDateTime
import java.time.format.DateTimeFormatter
import java.util.Base64
import kotlin.test.*

class WebsiteTest {
    private val output = File("public")
    private val origin = "https://authpass.app"

    @Test
    fun editableSchema() {
        val website = ContentDefReflection(AuthPassWebsite::class).property
        assertTrue("storeUrls" in website)
        assertFalse("surveySparrow" in website)
        val resize = ContentDefReflection(ResizeConfig::class).property
        for (name in listOf("width", "height")) {
            val field = assertIs<ContentDefPropertyReflectionPrimitive>(resize[name])
            assertEquals(PrimitiveType.Integer, field.type)
        }
    }

    private fun localFile(path: String): File {
        val file = output.resolve(path.removePrefix("/")).normalize()
        require(file.startsWith(output)) { "Path outside public directory: $path" }
        return if (file.isDirectory) file.resolve("index.html") else file
    }

    @Test
    fun publishedNewsAndHistory() {
        val blog = Jsoup.parse(localFile("/articles/"), "UTF-8")
        val stories = blog.select(".post-title a").eachAttr("href")
        assertTrue("/articles/authpass-1-9-13/" in stories)
        assertTrue("/articles/google-authenticator/" in stories)

        val history = Jsoup.parse(localFile("/docs/release-history/"), "UTF-8")
        val versions = history.select(".txt h2").eachText()
        assertEquals(versions.distinct(), versions)
        assertTrue("AuthPass 1.9.13" in versions)
        assertTrue("AuthPass 1.10.0" in versions)
        val android = history.getElementById("authpass-1913")!!
        val release = android.nextElementSibling()!!
        assertTrue(release.text().contains("2026-12-20"))
        assertEquals("play.google.com", URI(release.selectFirst("a")!!.attr("href")).host)
        val notes = release.nextElementSibling()!!.text()
        assertTrue("Quick Unlock" in notes)
        assertFalse("Safari" in notes)
    }

    @Test
    fun draftArticlesStayOutOfProduction() {
        val yaml = YAMLMapper()
        val indexes = listOf("/articles/", "/articles/feed-rss.xml", "/sitemap.xml", "/")
            .associateWith { localFile(it).readText() }
        val blog = File("web/content/100.articles.blog")
        for (dir in requireNotNull(blog.listFiles()).filter { it.name.endsWith(".article") }) {
            val article = yaml.readTree(dir.resolve("_index.yml"))
            if (!article.path("draft").asBoolean()) continue
            val slug = article.required("slug").asText()
            val path = "/articles/$slug/"
            assertFalse(localFile(path).exists(), "Draft rendered at $path")
            for ((file, content) in indexes) {
                assertFalse(path in content, "Draft $path linked from $file")
            }
        }
    }

    @Test
    fun blogFeed() {
        val path = "/articles/feed-rss.xml"
        val feed = Jsoup.parse(localFile(path).readText(), origin, Parser.xmlParser())
        val items = feed.select("rss > channel > item")
        val links = items.map { it.selectFirst("link")!!.text() }
        val blog = Jsoup.parse(localFile("/articles/"), "UTF-8", "$origin/articles/")
        assertEquals(blog.select(".post-title a").map { it.absUrl("href") }.toSet(), links.toSet())
        val dates = items.map {
            ZonedDateTime.parse(it.selectFirst("pubDate")!!.text(), DateTimeFormatter.RFC_1123_DATE_TIME).toInstant()
        }
        assertEquals(dates.sortedDescending(), dates)
        assertTrue(items.all { it.selectFirst("description")!!.text().isNotBlank() })

        val home = Jsoup.parse(localFile("/"), "UTF-8")
        assertEquals(path, home.select("head link[rel=alternate][type=application/rss+xml]").single().attr("href"))
    }

    @Test
    fun newsletterForm() {
        val page = Jsoup.parse(localFile("/docs/newsletter/"), "UTF-8")
        val form = page.select("form.newsletter-form").single()
        assertTrue(URI(form.attr("action")).host.endsWith(".sibforms.com"))
        assertEquals("post", form.attr("method"))
        assertEquals("EMAIL", form.select("input[type=email][required]").single().attr("name"))
        assertEquals(1, form.select("[role=status]").size)
        // Autofill must not reach the bot trap, or Brevo drops the signup.
        val trap = form.select("input[name=email_address_check]").single()
        assertEquals("", trap.attr("value"))
        assertTrue(trap.parent()!!.attr("style").contains("display: none"))
        assertFalse(page.html().contains("list-manage.com"))
    }

    @Test
    fun productionPagesAndAssets() {
        val sitemap = Jsoup.parse(output.resolve("sitemap.xml").readText(), origin, Parser.xmlParser())
        val urls = sitemap.select("url > loc").eachText()
        assertTrue(urls.containsAll(listOf("$origin/", "$origin/features/", "$origin/download/", "$origin/docs/", "$origin/docs/security/", "$origin/articles/")))
        assertEquals(urls.distinct(), urls)
        for (guide in listOf("whats-new-2", "iphone-autofill", "mac-autofill")) {
            assertTrue("$origin/docs/$guide/" in urls, guide)
        }
        assertTrue(sitemap.select("lastmod").isEmpty())
        assertTrue(output.resolve("robots.txt").readText().contains("Sitemap: $origin/sitemap.xml"))

        for (url in urls + "$origin/404.html") {
            assertTrue(url.startsWith("$origin/"), url)
            val page = Jsoup.parse(localFile(URI(url).path), "UTF-8", url)
            assertFalse(page.html().contains("googletagmanager.com"), url)
            assertFalse(page.html().contains("gtag("), url)
            assertTrue(page.title().isNotBlank(), url)
            assertEquals(url, page.select("link[rel=canonical]").single().attr("href"))
            assertTrue(page.select("img:not([alt])").isEmpty(), "Image without alt on $url")
            assertEquals(1, page.select("h1").size, "Headings of $url")
            val ids = page.select("[id]").eachAttr("id")
            assertEquals(ids.distinct(), ids, "Repeated id on $url")
            assertTrue(page.select("meta[name=description]").attr("content").isNotBlank(), url)
            // Nobody rated AuthPass on this website, so it must not claim a rating.
            assertFalse(page.html().contains("aggregateRating"), url)
            // Fonts and styles come from this website only.
            assertTrue(page.select("link[rel=stylesheet]").all { it.attr("href").startsWith("/") }, url)

            checkLinks(page)
            checkIntegrity(page, "link[rel=stylesheet][href^=/styles/]", "href")
            checkIntegrity(page, "script[src^=/script/]", "src")
        }
    }

    /** Released apps, the extension, store pages and the forum link to these. */
    @Test
    fun oldAddresses() {
        for (path in File("src/test/resources/addresses.txt").readLines().filter { it.isNotBlank() }) {
            assertTrue(localFile(path).isFile, path)
        }
        val help = Jsoup.parse(localFile("/docs/chrome-autofill/"), "UTF-8")
        assertNotNull(help.getElementById("download"))
        val firefox = Jsoup.parse(localFile("/docs/firefox-autofill/"), "UTF-8")
        assertTrue(firefox.text().contains("Compare codes"))
        assertTrue(firefox.select("a[href='/docs/passkeys-desktop/']").isNotEmpty())
        val screenshots = firefox.select("article figure svg[role=img][aria-label] image")
        assertEquals(
            listOf("compare", "connected", "login").map { "/images/firefox/$it.png" },
            screenshots.eachAttr("href")
        )
        val windows = Jsoup.parse(localFile("/docs/chrome-extension-windows/"), "UTF-8")
        assertNotNull(windows.getElementById("if-something-doesnt-work"))
    }

    @Test
    fun macAutofillGuideMedia() {
        val guide = Jsoup.parse(localFile("/docs/mac-autofill/"), "UTF-8")
        val screenshots = guide.select("article figure img[alt][width][height]")
        assertEquals(
            listOf("turn-on", "system-settings", "choose-login").map { "/images/mac-autofill/$it.png" },
            screenshots.eachAttr("src")
        )
        assertTrue(screenshots.all { it.attr("alt").isNotBlank() })
        val video = guide.select("article video[controls][playsinline][aria-label][preload=none]").single()
        assertFalse(video.hasAttr("autoplay"))
        assertEquals("/video/mac-autofill.mp4", video.select("source[type=video/mp4]").single().attr("src"))
        assertEquals("/video/mac-autofill.jpg", video.attr("poster"))
        assertTrue(localFile(video.attr("poster")).isFile)
    }

    @Test
    fun downloadPageShowsReleases() {
        val page = Jsoup.parse(localFile("/download/"), "UTF-8")
        assertTrue(page.select(".ver b").isNotEmpty())
        val installer = page.select("a[href$=.exe]").single().parent()!!
        assertTrue(installer.text().contains("beta", ignoreCase = true))
        assertTrue(installer.text().contains("unsigned", ignoreCase = true))
        assertTrue(page.select("#dl-linux a[href*=releases/tag/]").isNotEmpty())
        assertFalse(page.text().contains("Run anyway"))
        for (version in page.select(".ver b, .ver span").eachText()) assertTrue(version.isNotBlank())
        assertFalse(page.html().contains("{{"))
    }

    /** The words, marks and conditions all come from web/content/@features.features. */
    @Test
    fun featuresOfEveryPlatform() {
        val platforms = listOf("android", "iphone", "mac", "windows", "linux", "web")
        val page = Jsoup.parse(localFile("/features/"), "UTF-8")
        assertFalse(page.html().contains("{{"))
        assertEquals(platforms, page.select("#ph option, #co option").eachAttr("value").filter { it.isNotEmpty() })

        val words = mapOf("yes" to "Yes", "partly" to "Partly", "no" to "No")
        val rows = page.select(".ft-row")
        assertTrue(rows.size >= 15)
        for (row in rows) {
            val name = row.select("th").text()
            val cells = row.select("td")
            assertEquals(platforms, cells.map { cell -> cell.classNames().first().removePrefix("d-") }, name)
            for (cell in cells) {
                val works = cell.classNames().last()
                assertEquals(words[works], cell.select(".w").text(), name)
                assertTrue(cell.select("small").text().split(" ").size <= 4, "$name: ${cell.text()}")
            }
            // Every row opens, and says what to do instead where something is missing.
            val more = assertNotNull(page.getElementById(row.select("button").attr("aria-controls")), name)
            assertTrue(more.text().isNotBlank(), name)
            assertFalse(more.text().contains("Not available"), name)
        }

        // The download page has a small table of the same facts.
        val download = Jsoup.parse(localFile("/download/"), "UTF-8")
        val storages = download.select(".st tbody tr")
        assertEquals(5, storages.size)
        for (storage in storages) {
            val name = storage.select("th").text()
            val row = rows.single { it.select("th").text() == name }
            val expected = row.select("td").map { if (it.hasClass("no")) "No" else "Yes" }
            assertEquals(expected, storage.select("td").eachText(), name)
        }
    }

    @Test
    fun linuxPasskeyLimitations() {
        val page = Jsoup.parse(localFile("/features/"), "UTF-8")
        val issue = "https://bugzilla.mozilla.org/show_bug.cgi?id=1983767"
        val help = Jsoup.parse(localFile("/docs/"), "UTF-8")
        val faq = help.select("#topics a[href='/docs/passkeys-desktop/#firefox-passkeys-on-linux']").single()
        assertTrue(faq.text().contains("Firefox"))
        val guide = Jsoup.parse(localFile("/docs/passkeys-desktop/"), "UTF-8")
        assertNotNull(guide.getElementById("firefox-passkeys-on-linux"))
        assertEquals(issue, guide.select("a[href*='1983767']").single().attr("href"))
        for (id in listOf("passkeys", "new-passkey")) {
            val row = page.select("button[aria-controls=more-$id]").single().closest("tr")!!
            val linux = row.select("td.d-linux").single()
            val explanation = linux.attr("title")
            assertTrue(explanation.contains("Firefox"))
            assertTrue(linux.select("small").text().contains("Chrome"))
            for (selector in listOf("#more-$id .d-linux dd", "#c-$id .d-linux .c")) {
                val detail = page.select(selector).single()
                assertTrue(detail.text().contains(explanation), selector)
                val link = detail.select("a").single()
                assertEquals(issue, link.attr("href"))
                assertTrue(link.text().contains("Linux passkey portal"))
            }
        }
    }

    private fun checkLinks(page: Document) {
        val base = URI(page.baseUri())
        val links = page.select("[href]").eachAttr("href") + page.select("[src]").eachAttr("src")
        val sources = page.select("[srcset]").eachAttr("srcset").flatMap { set ->
            set.split(",").map { it.trim().substringBefore(" ") }
        }
        for (link in links + sources) {
            val target = base.resolve(link)
            if (target.host == base.host) {
                val file = localFile(target.path)
                assertTrue(file.isFile, "Broken link on $base to $link")
                if (target.fragment != null && file.extension == "html") {
                    val ids = Jsoup.parse(file, "UTF-8").select("[id]").eachAttr("id")
                    assertTrue(target.fragment in ids, "Missing target on $base for $link")
                }
            }
        }
    }

    private fun checkIntegrity(page: Document, selector: String, attr: String) {
        val assets = page.select(selector)
        assertTrue(assets.isNotEmpty(), "Missing $selector on ${page.baseUri()}")
        for (asset in assets) {
            val bytes = localFile(asset.attr(attr)).readBytes()
            assertTrue(bytes.isNotEmpty(), asset.attr(attr))
            val hash = MessageDigest.getInstance("SHA-256").digest(bytes)
            assertEquals("sha256-" + Base64.getEncoder().encodeToString(hash), asset.attr("integrity"), asset.attr(attr))
        }
    }
}
